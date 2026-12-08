# KANORA

KANORA is an Android-first Japanese learning app planned for learners from JLPT N5 through N1. The mobile app uses Expo, React Native, TypeScript, and Expo Router. Its visual direction is a friendly, light cherry-blossom theme.

## Get started

From the repository root, install workspace dependencies and start Expo:

```powershell
npm install
npm run mobile:start
```

Press `a` in the Expo terminal to open an available Android emulator. Expo Go supports most early UI work; native speech recognition may need an Expo development build later.

## Current foundation

- Expo Router routes live in `src/app/`; the root route opens Welcome.
- Home, Lessons, and Profile are grouped in `src/app/(tabs)/` with native and web tab navigation.
- Reusable UI primitives live in `src/components/common/`.
- Sakura-inspired colors and layout tokens live in `src/theme/` and `src/constants/theme.ts`.
- Semantic light and dark palettes, spacing, typography and radius tokens are centralized in `src/theme/colors.ts`; `useAppTheme()` selects the device palette.
- Shared primitives include buttons, text, cards, inputs, headers, dividers, icons, screen containers, loading, empty, and error states.
- `BrandPlaceholder` is a temporary typeset wordmark only. The approved logo was not included; asset handoff instructions are in `assets/branding/README.md`.
- Japanese characters use native system glyph fallback; no font asset is assumed or bundled.
- Native splash currently uses a Sakura background only. Platform icon artwork is unconfigured until approved files are supplied, instead of showing Expo starter branding.
- Public environment settings are documented in `.env.example` and read through `src/constants/environment.ts`. Never add secrets to `EXPO_PUBLIC_` variables.
- Authentication screens use Axios and TanStack Query. The Zustand auth store tracks the active user, while native refresh/access tokens are stored with Expo SecureStore.
- The Welcome, Home, Learning Path, Login, Register, and Profile screens share the design system. Login and registration submit to the Express API.
- Native and web app navigation expose Home, Learn, and Profile; all navigation controls lead to implemented screens.

## Planned stack

- Client state: Zustand
- API requests and server-state caching: Axios and TanStack Query
- Backend: Node.js and Express
- Database: MongoDB
- AI tutor: Sakura, accessed through the backend so provider secrets stay off the device

## Authentication development

The Express authentication API is in `../backend`. It implements registration, login, refresh-token rotation, logout, and the current-user endpoint. Passwords are hashed with bcrypt; the app never stores or sends credentials except to the configured API.

1. Start MongoDB, then copy `apps/backend/.env.example` to `apps/backend/.env`.
2. Set `MONGODB_URI` and generate a private JWT secret (for example with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"`). Keep this secret only in the backend `.env`.
3. From the repository root, run `npm run backend:dev`.
4. Copy this app's `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to the backend origin reachable from the phone. Use the computer's LAN IP on the same Wi-Fi or an HTTPS tunnel; `localhost` on the phone points to the phone itself. Restart Expo after changing environment variables.
5. Run Expo as usual and try account creation or login.

Registration and login are real API operations and will show a connection error until the backend, MongoDB, and reachable API URL are configured. No demo credentials are prefilled.

## N5 starter content

The backend stores the original lesson set from `../backend/src/content/n5-lessons.ts`. Run `npm run backend:seed:lessons` from the repository root after configuring MongoDB. The Expo Learn tab reads the published N5 lesson list from `/api/lessons`; each lesson has examples, a quick check, and linked references. See `../../docs/CONTENT_REFERENCES.md` for the sourcing and content policy.

## Kana learning map

The Learn tab starts with separate Hiragana and Katakana chart stops. Each chart includes the basic gojūon, voiced sounds, yōon combinations, and example words with romaji and meanings. Each script has a separate 10-question quiz; an 80% score unlocks the next map stop. Chart completion and quiz results are stored on the device with SecureStore on iOS/Android and local storage on web; progress is not synced to the account yet.

## Phase 1 verification

- `npx tsc --noEmit` — passed.
- `npm run lint` — passed.
- `npx expo config --type public` — passed.
- `npx expo export --platform android` — passed; Metro produced an Android JavaScript bundle.
- `npx expo export --platform web` — passed; Metro produced the web bundles and server render.
- Device/emulator launch and on-device visual checks remain pending because Android SDK tools (`adb` and `emulator`) are unavailable in the current environment.
