# KANORA

KANORA is an Android-first Japanese learning app planned for learners from JLPT N5 through N1. The mobile app uses Expo, React Native, TypeScript, and Expo Router. Its visual direction is a friendly, light cherry-blossom theme.

## Get started

From this directory, install dependencies and start Expo:

```powershell
npm install
npx expo start
```

Press `a` in the Expo terminal to open an available Android emulator. Expo Go supports most early UI work; native speech recognition may need an Expo development build later.

## Current foundation

- Expo Router routes live in `src/app/`; the root route opens Welcome.
- Home and Lessons are grouped in `src/app/(tabs)/` with native and web tab navigation.
- Reusable UI primitives live in `src/components/common/`.
- Sakura-inspired colors and layout tokens live in `src/theme/` and `src/constants/theme.ts`.
- The initial Zustand auth store is in `src/store/auth-store.ts`; login and registration are placeholders and do not submit data.
- Home and Lessons retain their initial KANORA screens. Auth, profile, and navigation placeholders are ready for later implementation.

## Planned stack

- Client state: Zustand
- API requests and server-state caching: Axios and TanStack Query
- Backend: Node.js and Express
- Database: MongoDB
- AI tutor: Sakura, accessed through the backend so provider secrets stay off the device

The backend and learning features are not implemented yet. Build them in small stages as the app foundation is confirmed.
