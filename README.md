# Octopos Landing

![Astro](https://img.shields.io/badge/Astro-5.0-FF5D01?style=for-the-badge&logo=astro&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

Marketing site for Octopos (octopos.uz) built with Astro 5. The site is fully static and prerendered — there is no server output, no API routes, and no serverless adapter. All interactive features talk to external APIs directly from the browser.

## Features

- **Fully static build:** `output: "static"` with prerendered pages and a generated sitemap.
- **Localized copy:** English, Russian, Korean, and Uzbek via `src/i18n/{en,ru,ko,uz}.ts`.
- **Instant trial wizard (`WizardForm.astro`):** Collects a restaurant name, validates a captcha (`cap-widget`), and provisions a trial tenant by calling `PUBLIC_TRIAL_API_BASE_URL/tenants.create`. On success the response's `apps.dash` URL is stored in `localStorage` and opened in a new tab.
- **Sales/support contact wizard (`ContactWizard.astro`):** Client-side validation and a localized success message only. It does not send anything to a backend.
- **Live pricing:** Fetched client-side from `https://api.octopos.uz/plans.get` with a static fallback; USD prices are converted client-side with `Intl.NumberFormat`.
- **Octopos Agent downloads (`AgentDownload.astro`):** Per-OS (Windows/Linux/macOS) download buttons with an x64/ARM64 toggle, linking to release artifacts on `https://artifacts.octopos.uz/`.

## Getting Started

Prerequisites: Node.js 18+ and `pnpm` (the repo is tracked with `pnpm-lock.yaml`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321).

## Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start the Astro dev server |
| `pnpm build` | Production build (static output in `dist/`) |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |

There is no test suite.

## Environment Variables

| Variable | Used by | Notes |
| :--- | :--- | :--- |
| `PUBLIC_TRIAL_API_BASE_URL` | `WizardForm.astro` | Base URL for the trial bootstrap API. Defaults to `https://api.octopos.uz` when unset. |

The remaining entries in `.env.example` (`RESEND_API_KEY`, `FROM_EMAIL`, `TO_EMAIL`, `PUBLIC_DASH_APP_URL`) are legacy leftovers and are not referenced by the source code. The trial wizard receives the dashboard URL from the `tenants.create` response, not from an env var.

## Architecture Flow

1. The user opens the trial wizard and enters a restaurant name.
2. `cap-widget` issues a captcha token, sent as the `X-Cap-Token` header.
3. The form POSTs `{ "name": <businessName> }` to `${PUBLIC_TRIAL_API_BASE_URL}/tenants.create` (JSON, `credentials: "include"`).
4. On a successful response containing `id`, the returned `apps.dash` URL is persisted to `localStorage` and the button turns into "Proceed"; clicking it opens the dashboard in a new tab.

The contact/sales wizard and the pricing table are the other client-side integrations; both are static-friendly and need no server.

## Localization & Pricing

- Region/language is inferred from the URL segments (and the browser where available) and localized copy is served from `src/i18n/*`.
- Prices are stored as USD base values (e.g. `data-base-usd="30"`) and converted client-side using `Intl.NumberFormat` with an exchange-rate fallback map.
- Add or update UI strings by editing `src/i18n/en.ts` first, then mirroring the change in `ru.ts`, `ko.ts`, and `uz.ts`.

## Branding & Fonts

- Font: the Inter variable font, served from `public/fonts/Inter.var.woff2` and declared in `src/styles/global.css`.
- Logos: `src/assets/logo_light.png` and `src/assets/logo_dark.png`, imported by `Header.astro` and switched by theme.

## Known Gotchas

- The contact/sales wizard shows success without sending a message. To make it real you need a backend endpoint and to POST from the form's submit handler.
- `public/os_images/` holds the per-OS SVG icons used by the agent download section; `public/app_images/` and `public/payments/` hold app and payment images.
- Build artifacts (`dist/`) and the `node_modules`-cached copies of these docs are not tracked in source control.
