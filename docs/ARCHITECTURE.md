# KANORA architecture

KANORA is an npm workspace monorepo. The Expo app and Next.js website are independent clients of the Express API. MongoDB stores backend records, including published lessons and accounts. Sakura requests go through the backend to the configured AI provider.

```mermaid
flowchart LR
  Mobile[Expo mobile app] --> API[Express API]
  Web[Next.js website] --> WebRoutes[Next.js server routes]
  WebRoutes --> API
  API --> DB[(MongoDB)]
  API --> AI[AI provider]
```

## Applications

- `apps/mobile` uses Expo Router for screens, React Native for UI and local stores for selected learning activity. Feature code lives under `src/features`, with reusable UI in `src/components` and API clients in `src/services`.
- `apps/web` uses the Next.js App Router and CSS Modules. Public landing pages and signed-in workspace pages share the website's layout. Its server routes forward requests to the API.
- `apps/backend` starts the Express app after connecting to MongoDB. Controllers handle lesson, account and Sakura requests. Models define stored records, and the Sakura service calls the configured provider.
- `packages` is reserved for shared workspace packages. The current applications maintain their own code and configuration.

## Data flow

1. A learner opens a lesson list. The client requests published lessons from the API, which queries MongoDB and returns them in lesson order.
2. Mobile learning activities also use local state. Some progress is stored on the device and does not automatically sync with the account.
3. Sakura receives a learner's question and recent conversation through the API. The backend requests a reply from the configured provider and returns it to the client. The feature needs provider configuration to work.

## Where to start

| Area | Entry points |
| --- | --- |
| Mobile routes | `apps/mobile/src/app` |
| Mobile features | `apps/mobile/src/features` |
| Website routes | `apps/web/src/app` |
| Website features | `apps/web/src/features` |
| API startup | `apps/backend/src/index.ts` and `apps/backend/src/app.ts` |
| API controllers | `apps/backend/src/controllers` |
| Database models | `apps/backend/src/models` |
| Lesson source | `apps/backend/src/content/n5-lessons.ts` |

See the [README](../README.md) for local commands and [Sakura setup](SAKURA_SENSEI_SETUP.md) for provider details.
