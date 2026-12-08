# KANORA Deployment Guide

KANORA's active applications are the Express API in `apps/backend/` and the Expo mobile app in `apps/mobile/`. The repository root uses npm workspaces.

## Backend API

Install from the repository root and build the backend workspace:

```sh
npm ci
npm run backend:build
npm run backend:start
```

Configure the backend environment through the hosting provider's secret manager. Required settings are `NODE_ENV`, `MONGODB_URI`, and `JWT_ACCESS_SECRET`; `PORT` is optional and defaults to 4000. Set `CORS_ORIGINS` to the browser origins that should call the API. Native Expo requests do not send a browser Origin header.

To publish the starter lessons, configure MongoDB and run `npm run backend:seed:lessons` from the repository root. Confirm the deployed `/health` endpoint reports ready after the database connects.

Sakura uses the OpenAI Responses API. Configure `OPENAI_API_KEY` only on the backend if enabling the tutor; `OPENAI_MODEL` is optional. See [Sakura setup](SAKURA_SENSEI_SETUP.md) for request behavior and provider details. Never put server credentials in the mobile app or an `EXPO_PUBLIC_` variable.

## Expo mobile app

Set `EXPO_PUBLIC_API_URL` in `apps/mobile/.env` to the HTTPS API origin. The app adds `/api` to that origin. This variable is public configuration; do not put secrets in the mobile environment. `EXPO_PUBLIC_APP_ENV` can identify the public app environment.

Build and distribute Android and iOS apps through the Expo release process used by the project. Configure production app identifiers, signing credentials, icons, privacy details, permissions, and store listings in the appropriate Expo and store settings. Do not commit signing credentials or private environment files.

The mobile app also has an Expo web target. Configure its production API origin and ensure that origin is allowed by backend CORS when the browser calls the API directly.

## Release checks

Run these workspace checks from the repository root before release:

```sh
npm run mobile:typecheck
npm run mobile:lint
npm run backend:typecheck
npm run backend:build
```

Also verify authentication, lesson loading, Sakura configuration if enabled, and the health endpoint against the deployment environment.
