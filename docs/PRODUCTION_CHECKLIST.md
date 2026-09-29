# KANORA Production Checklist

## Flutter
- [ ] Set the production API base URL.
- [ ] Confirm Android/iOS app name and package/bundle ID.
- [ ] Add real launcher icon and splash assets.
- [ ] Add microphone/speech permissions for Sakura voice mode.
- [ ] Run `flutter pub get`.
- [ ] Run `flutter analyze`.
- [ ] Run `flutter test`.
- [ ] Test login, lessons, practice, flashcards, matching, listening, writing, daily plan, progress, achievements, Sakura text and voice.
- [ ] Build release APK/AAB.

## Backend
- [ ] Deploy Node/Express backend over HTTPS.
- [ ] Configure MongoDB Atlas connection string.
- [ ] Configure `JWT_SECRET` and refresh-token settings.
- [ ] Configure `GEMINI_API_KEY` only on the backend.
- [ ] Configure CORS for the production clients.
- [ ] Confirm health endpoint and authentication flow.
- [ ] Seed production lesson/content data.

## Security
- [ ] Never commit `.env` files or API secrets.
- [ ] Use HTTPS only in production.
- [ ] Rotate any development secrets before launch.
- [ ] Keep Gemini API access server-side.
- [ ] Review rate limits and logging before public release.
