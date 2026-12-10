# KANORA Web

Independent desktop-first website built with Next.js App Router, React, and TypeScript. It has its own navigation, responsive layout, and CSS Modules styling; it does not use Expo Web or React Native Web.

## Run locally

From the repository root:

```sh
npm install
Copy-Item apps/web/.env.example apps/web/.env.local
npm run web:dev
```

Set `KANORA_API_URL` to the server-side Express API base URL (for local development, `http://localhost:4000/api`) and `KANORA_WEB_ORIGIN` to `http://localhost:3000` in `apps/web/.env.local`. These settings are read only by the Next.js server. The browser uses same-origin `/api` routes.

Open `http://localhost:3000`. Login and registration use the Express auth endpoints through same-origin Next.js route handlers. The refresh token is stored in an HttpOnly cookie; the access token stays in browser memory.

## Checks

```sh
npm run web:typecheck
npm run web:lint
npm run web:build
```
