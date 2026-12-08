# KANORA Production Checklist

## Backend API

- [ ] Deploy the Express API over HTTPS.
- [ ] Configure `MONGODB_URI` and verify database connectivity.
- [ ] Configure a strong `JWT_ACCESS_SECRET` in the hosting secret manager.
- [ ] Set production `CORS_ORIGINS` for browser clients.
- [ ] Configure `OPENAI_API_KEY` on the server only if Sakura is enabled; choose `OPENAI_MODEL` if needed.
- [ ] Verify `/health`, registration, login, refresh, logout, and lesson endpoints.
- [ ] Seed and review the published lesson content.
- [ ] Review rate limits, logs, backups, and database access.

## Expo mobile app

- [ ] Configure the production `EXPO_PUBLIC_API_URL` and confirm it points to the HTTPS API origin.
- [ ] Confirm no private API keys or server credentials are included in public Expo variables.
- [ ] Set production Android/iOS app identifiers, signing, icons, and splash artwork.
- [ ] Test login, lessons, kana practice, profile, and Sakura on supported devices.
- [ ] Verify privacy policy, permissions, age/content declarations, screenshots, and store listing details.
- [ ] Confirm any speech features behave as supported by the target platform and build.

## Repository checks

- [ ] Run `npm run mobile:typecheck` and `npm run mobile:lint` from the repository root.
- [ ] Run `npm run backend:typecheck` and `npm run backend:build`.
- [ ] Keep `.env` files, signing credentials, and provider keys out of source control.
- [ ] Use HTTPS in production and rotate any development credentials before launch.
