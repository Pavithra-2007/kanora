# KANORA Deployment Guide

## 1. Backend
Deploy the existing Node.js/Express backend (Phase 4+) to a service such as Render, Railway, or another Node-compatible host.

Required production environment values include:
- `NODE_ENV=production`
- `MONGODB_URI=<MongoDB Atlas URI>`
- `JWT_SECRET=<long random secret>`
- `GEMINI_API_KEY=<Gemini key>`
- `GEMINI_MODEL=gemini-2.5-flash`
- Production CORS origins

Do not place any of these secrets in Flutter.

## 2. Flutter API URL
Replace the development API URL with the HTTPS production API endpoint before release.

For Android emulator development, `10.0.2.2` points to the host machine. It should not be used for the production build.

## 3. Android release
From the Flutter project root:

```bash
flutter pub get
flutter analyze
flutter test
flutter build appbundle --release
```

The Play Store-ready AAB is produced under `build/app/outputs/bundle/release/`.

## 4. Store readiness
Before publishing, configure the application ID, signing key, app icon, splash screen, privacy policy URL, screenshots, description, age/content declarations, and required permissions in the store console.

### Release API URL

Build with the production backend URL without editing source code:

```bash
flutter build appbundle --release --dart-define=KANORA_API_BASE_URL=https://api.example.com/api
```
