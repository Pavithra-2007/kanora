# KANORA Web

Independent desktop-first website built with Next.js App Router, React, and TypeScript. It has its own navigation, responsive layout, and CSS Modules styling; it does not use Expo Web or React Native Web.

## Run locally

From the repository root:

```sh
npm install
Copy-Item apps/web/.env.example apps/web/.env.local
npm run web:dev
```

Open `http://localhost:3000`. `NEXT_PUBLIC_API_URL` is a public API origin, not a secret. The landing page is static and does not call the backend. The centralized API client is prepared for future integration but is not connected to website features in this phase.

## Checks

```sh
npm run web:typecheck
npm run web:lint
npm run web:build
```
