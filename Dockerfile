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
