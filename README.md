# KANORA

KANORA is a Japanese learning platform with a native Expo app, an independent Next.js website, and an Express API. It brings beginner lessons, kana practice, learning progress, and Sakura Sensei into one project.

## Explore the project

| Website | Mobile app (Expo web preview) |
| --- | --- |
| ![KANORA website landing page](docs/images/web-landing.png) | ![KANORA mobile welcome screen](docs/images/mobile-welcome.png) |

The mobile screenshot shows the Expo web preview at phone width. Native layouts may differ by device.

## Features

- **Lessons** — Browse published N5 lessons, examples and checks from the API.
- **Characters** — Explore hiragana, katakana and starter kanji, with reading and practice tools where available.
- **Practice** — Work through kana and grammar exercises in the mobile app. Available activities vary between the mobile and web apps.
- **Progress** — Mobile tracks selected learning activity locally. Some progress is device specific and is not synced to the account.
- **Sakura Sensei** — Ask Japanese learning questions through the backend when the AI provider is configured. Availability depends on the provider and network.
- **Web** — A separate responsive website with an interactive public learning preview and signed-in learning pages.

## Technology and structure

| Location | Stack | Purpose |
| --- | --- | --- |
| `apps/mobile` | Expo, React Native, TypeScript, Expo Router | Android, iOS and Expo web preview |
| `apps/web` | Next.js, React, TypeScript, CSS Modules | Independent website |
| `apps/backend` | Node.js, Express, TypeScript, MongoDB | API, lesson data and Sakura integration |
| `packages` | npm workspace directory | Reserved for shared packages |
| `docs` | Markdown | Architecture, deployment and content notes |

See the [architecture guide](docs/ARCHITECTURE.md) for how the applications communicate.

## Getting started

Install Node.js 24 and npm, and have a MongoDB instance available for the API. Run the following from the repository root:

```sh
npm ci
```

Use the existing application configuration examples in `apps/backend`, `apps/mobile` and `apps/web` to set up your local environments. The [web guide](apps/web/README.md) and [mobile guide](apps/mobile/README.md) describe their respective settings. The backend needs a working database connection before it starts.

Start each service in a separate terminal:

```sh
npm run backend:dev
```

```sh
npm run mobile:start
```

```sh
npm run web:dev
```

Open the website at `http://localhost:3000`. Use the Expo terminal to open a supported device, emulator or web preview. A physical phone needs an API address reachable from that phone.

To populate the database with the included lessons, review the target database first, then run `npm run backend:seed:lessons`. This writes lesson records to the configured database.

## Checks

```sh
npm run mobile:lint
npm run mobile:typecheck
npm run backend:typecheck
npm run backend:build
npm run test --workspace=kanora-api
npm run web:lint
npm run web:typecheck
npm run test --workspace=kanora-web
npm run web:build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch and pull request workflow. Additional references include [deployment](docs/DEPLOYMENT.md), [Sakura setup](docs/SAKURA_SENSEI_SETUP.md) and [learning content sources](docs/CONTENT_REFERENCES.md).
