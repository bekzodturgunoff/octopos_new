# DevOps Handoff — octopos.uz

## Overview

The site switched from static-only Astro (`output: "static"`) to **server-mode Astro** (`@astrojs/node` standalone adapter) to support a contact form API endpoint. The Node server serves both static pages and the `/api/contact` POST endpoint from a single process.

**Node version required: v20** (used in both build and runtime stages).

---

## Dockerfile MUST Be Rewritten

**Current** `Dockerfile` builds static files and serves them via Nginx. This no longer works because the API route requires a running Node process.

**Replace with:**

```dockerfile
FROM node:20-alpine AS build

WORKDIR /app
RUN corepack enable pnpm
COPY package.json pnpm-lock.yaml ./
RUN pnpm i
COPY . .
RUN pnpm build

FROM node:20-alpine AS runtime

WORKDIR /app
RUN corepack enable pnpm
COPY --from=build /app/dist /app/dist

EXPOSE 4321

ENV HOST=0.0.0.0
ENV PORT=4321

CMD ["node", "dist/server/entry.mjs"]
```

**Changes:**
- Final stage uses `node:20-alpine` instead of `nginx`
- Copies `dist/` (contains both `client/` and `server/` directories)
- Runs `node dist/server/entry.mjs` which serves both static files and the API on port 4321

---

## docker-compose.yml Updates

The `loadbalancer.server.port` must change from `80` to `4321`:

```yaml
- traefik.http.services.octopos-web.loadbalancer.server.port=4321
- traefik.http.services.kdsx-web.loadbalancer.server.port=4321
```

Also needs environment variables passed to the container (see below).

---

## Required Environment Variables

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes | Resend API key for contact form email |
| `FROM_EMAIL` | No | Sender email (defaults to `onboarding@resend.dev`) |
| `TO_EMAIL` | No | Comma-separated recipients (defaults to `bekzodturgunoff@gmail.com`) |
| `PUBLIC_HONEYBADGER_API_KEY` | No | Client-side error reporting key (public by design) |
| `PUBLIC_TRIAL_API_BASE_URL` | No | Used by client-side code |
| `PUBLIC_DASH_APP_URL` | No | Used by client-side code |

Add to `docker-compose.yml` under each service:

```yaml
environment:
  - RESEND_API_KEY=${RESEND_API_KEY}
  - FROM_EMAIL=${FROM_EMAIL}
  - TO_EMAIL=${TO_EMAIL}
  - PUBLIC_HONEYBADGER_API_KEY=${PUBLIC_HONEYBADGER_API_KEY}
  - PUBLIC_TRIAL_API_BASE_URL=${PUBLIC_TRIAL_API_BASE_URL}
  - PUBLIC_DASH_APP_URL=${PUBLIC_DASH_APP_URL}
```

---

## API Key Rotation (CRITICAL)

The old Resend API key `re_B3dDmBodD_LSxqmyc3xPMdU4Q4HKAwdBWC` was exposed in git history (committed in `.env`). The key has been **purged from git history** using `git filter-repo`.

**You MUST:**
1. Generate a new API key at https://resend.com/api-keys
2. Revoke the old key `re_B3dDmBodD_LSxqmyc3xPMdU4Q4HKAwdBWC` 
3. Set the new key in the server's `.env` file

After the git history purge, all commit SHAs changed. Force push is required:
```bash
git push origin --force --all
```

Coordinate with your team before force-pushing.

---

## Mobile Redirect Investigation

No mobile detection or redirect exists in this repo. Here are the raw file contents for DevOps to investigate the external Traefik config:

### Files in this repo

#### `docker-compose.yml` (full contents)
```yaml
services:
  web:
    build:
      context: ./
    restart: always
    labels:
      - traefik.enable=true
      - traefik.http.routers.kdsx-web.entrypoints=web, websecure
      - traefik.http.routers.kdsx-web.rule=Host(`kdsx.uz`) || Host(`www.kdsx.uz`)
      - traefik.http.services.kdsx-web.loadbalancer.server.port=80
      - traefik.http.middlewares.wwwredirect.redirectregex.regex=^https://www\.(.*)
      - traefik.http.middlewares.wwwredirect.redirectregex.replacement=https://$${1}
      - traefik.http.routers.kdsx-web.middlewares=wwwredirect
    networks:
      - app

  octopos-web:
    build:
      context: ./
    restart: always
    labels:
      - traefik.enable=true
      - traefik.http.routers.octopos-web.entrypoints=web, websecure
      - traefik.http.routers.octopos-web.rule=Host(`octopos.uz`) || Host(`www.octopos.uz`)
      - traefik.http.services.octopos-web.loadbalancer.server.port=80
      - traefik.http.middlewares.wwwredirect.redirectregex.regex=^https://www\.(.*)
      - traefik.http.middlewares.wwwredirect.redirectregex.replacement=https://$${1}
      - traefik.http.routers.octopos-web.middlewares=wwwredirect
    networks:
      - app

networks:
  app:
    name: app
    external: true
```

**Key findings:**
- The only Traefik middleware defined is `wwwredirect` — it strips `www.` prefix for ALL devices (no mobile-specific logic)
- No `UserAgent`, `user_agent`, `mobile`, `android`, `iphone`, or `redirect` labels exist
- There is **no `traefik/` directory** in this repo — all Traefik config is external

#### `nginx/default.conf`
```nginx
server {
    listen 80;
    listen [::]:80;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

No redirect logic, no UserAgent checks, no `map` blocks.

#### `nginx/nginx.conf`
```nginx
user  nginx;
worker_processes  auto;

error_log  /var/log/nginx/error.log notice;
pid        /var/run/nginx.pid;

events {
    worker_connections  1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    log_format  main  '$remote_addr - $remote_user [$time_local] "$request" '
                      '$status $body_bytes_sent "$http_referer" '
                      '"$http_user_agent" "$http_x_forwarded_for"'
                      'request_time $request_time '
                      'upstream_response_time $upstream_response_time '
                      'upstream_connect_time $upstream_connect_time '
                      'upstream_header_time $upstream_header_time';

    access_log  /var/log/nginx/access.log  main;

    sendfile        on;

    keepalive_timeout  65;
    gzip  on;
    gzip_types text/plain text/css application/x-javascript application/javascript text/javascript image/svg+xml;

    include /etc/nginx/conf.d/*.conf;
    client_max_body_size 5M;
}
```

**Key findings:**
- `$http_user_agent` appears ONLY in the `log_format` string (line 19) — NOT used in any `if`, `map`, or conditional block
- No `map` blocks exist
- No mobile detection logic exists

### What to search for externally (Traefik config)
Ask the infrastructure team to check:
1. **Traefik dynamic config files** (`traefik.yml`, `traefik.toml`, or files in `/etc/traefik/`) for:
   - Middlewares with `UserAgent` regex matchers
   - Middlewares of type `redirectregex` (other than the `wwwredirect`)
   - Any `headers` middleware that checks User-Agent
   - Any `HostRegexp` rules that might redirect mobile User-Agents
2. **External reverse proxy** (if Traefik is not the entry point — e.g., Cloudflare, Nginx, HAProxy)
3. **Cloudflare Page Rules or Workers** — check for any redirect rules scoped by User-Agent

---

## Nginx Caching Headers (Optional — if Nginx is used as reverse proxy)

If you add an Nginx layer in front of the Node process for caching, use this config:

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp|woff2?)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## Nginx Security Headers (Optional — if Nginx is used as reverse proxy)

If you add an Nginx layer in front of the Node process:

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

Note: These headers are NOT currently set anywhere. The CSP is handled via a `<meta>` tag in the HTML (see below). If you set these via Nginx/Traefik headers, they take precedence over the meta tag CSP.

---

## Content Security Policy

A CSP meta tag was added to `Layout.astro`. It allows:

| Directive | Sources |
|---|---|
| `default-src` | `'self'` |
| `script-src` | `'self'` `https://js.honeybadger.io` `'unsafe-inline'` |
| `style-src` | `'self'` `'unsafe-inline'` |
| `font-src` | `'self'` `https://fonts.gstatic.com` |
| `img-src` | `'self'` |
| `connect-src` | `'self'` `https://api.honeybadger.io` `https://api.octopos.uz` `https://api.exchangerate.host` |
| `frame-ancestors` | `'none'` |
| `base-uri` | `'self'` |
| `form-action` | `'self'` |

This is a `<meta>` tag (not an HTTP header) because we don't control the server response headers. If you later move CSP to an HTTP header (e.g., via Traefik), you can remove the meta tag.

> **Note:** The pricing table fetches live plans from `https://api.octopos.uz/plans.get` and converts currency via `https://api.exchangerate.host`. Both must be present in `connect-src` or the browser will block the requests (the page still works — it falls back to the built-in plan snapshot). `api.octopos.uz` must also return `Access-Control-Allow-Origin: https://octopos.uz` (it already does).

---

## Build & Deploy Checklist

- [ ] Dockerfile updated to run `node dist/server/entry.mjs`
- [ ] `docker-compose.yml` port changed to `4321`
- [ ] Environment variables added to `docker-compose.yml`
- [ ] `.env` file present on server with real secrets (including rotated Resend key)
- [ ] `pnpm build` passes (31 pages + server entry, 0 errors, 0 warnings)
- [ ] Node version is v20

### Deployment Steps

```bash
# Build the Docker image
docker compose build

# Start the service
docker compose up -d

# Verify
curl -s -o /dev/null -w "%{http_code}" https://octopos.uz/          # should return 200
curl -s -o /dev/null -w "%{http_code}" https://octopos.uz/en/features # should return 200
curl -s -o /dev/null -w "%{http_code}" -X POST -d '{}' https://octopos.uz/api/contact  # should return 400 (expected without valid body)
```

### Verify Accessibility
- `https://octopos.uz/` → 200
- `https://octopos.uz/en/features` → 200
- `POST https://octopos.uz/api/contact` → 200 (with valid JSON body `{"name":"Test","email":"test@test.com","message":"Hello"}`) or 400 (with invalid body)

---

## Build Output Structure

```
dist/
├── client/          # Static prerendered pages + assets
│   ├── index.html
│   ├── en/
│   ├── ru/
│   ├── ko/
│   ├── uz/
│   └── ...
├── server/          # Node server entry
│   └── entry.mjs
└── ...
```

---

## Git History Notes

- `.env` was purged from git history using `git filter-repo --path .env --invert-paths`
- All 55 commits were rewritten — every commit SHA changed
- Remote `origin` was restored after purge
- Force push (`git push origin --force --all`) is required to update the remote
