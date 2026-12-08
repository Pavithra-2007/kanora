# KANORA

KANORA is a Japanese learning project. The active applications are organized as npm workspaces:

- `apps/web/` — Independent Next.js, React, and TypeScript website.
- `apps/mobile/` — Expo, React Native, and TypeScript app for Android and iOS.
- `apps/backend/` — Express and TypeScript API backed by MongoDB.

The website has its own desktop-first navigation and responsive landing page. It is separate from the Expo mobile app.

## Getting started

Install dependencies from the repository root:

```sh
npm install
```

Configure local environment files from their examples without committing private values:

- Backend: copy `apps/backend/.env.example` to `apps/backend/.env` and configure MongoDB and the JWT secret.
- Mobile: copy `apps/mobile/.env.example` to `apps/mobile/.env` and set `EXPO_PUBLIC_API_URL` to the reachable backend origin.

Start the API and mobile app in separate terminals from the repository root:

```sh
npm run backend:dev
npm run mobile:start
```

Start the website from the repository root with:

```sh
npm run web:dev
```

Other workspace commands include `npm run web:build`, `npm run web:lint`, `npm run web:typecheck`, `npm run mobile:android`, `npm run mobile:ios`, `npm run mobile:lint`, `npm run backend:build`, and `npm run backend:typecheck`.

See [website setup](apps/web/README.md), [mobile setup](apps/mobile/README.md), [deployment notes](docs/DEPLOYMENT.md), [Sakura setup](docs/SAKURA_SENSEI_SETUP.md), and [content references](docs/CONTENT_REFERENCES.md).
