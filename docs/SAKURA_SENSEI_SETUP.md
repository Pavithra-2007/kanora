# Sakura Sensei setup

KANORA sends authenticated chat requests from the mobile app to `POST /api/sensei/chat`. The Express server validates the JLPT level and a bounded message history, then calls the OpenAI Responses API. The provider key stays on the server.

## Configure the provider

Add these values to the private `apps/backend/.env` file or to the backend host's secret manager:

```dotenv
OPENAI_API_KEY=your-server-side-api-key
OPENAI_MODEL=gpt-4o-mini
```

`OPENAI_MODEL` is optional; the server defaults to `gpt-4o-mini`. Keep `OPENAI_API_KEY` out of the mobile app, Expo public variables, source control, and screenshots. API use may incur charges for the OpenAI project; configure limits there before enabling the service for users.

Restart the backend after configuring the key. If it is missing, the endpoint returns `503 AI_NOT_CONFIGURED`; it does not return a sample answer.

## Request and privacy behavior

- The route requires the existing KANORA access token.
- The backend allows up to 20 chat requests per signed-in user per 15 minutes.
- A request contains a JLPT level (`N5` to `N1`) and at most 12 recent messages.
- Messages are held in screen memory for the active app session. KANORA does not write chat history to MongoDB or device storage.
- Provider requests set `store: false`. Chat text is still sent to OpenAI to generate the answer; users should not enter private personal details.

## Voice support

On web browsers that implement the Web Speech Recognition API, the microphone control offers English and Japanese dictation and requires browser microphone permission. Native Expo builds currently use typed chat because this app has no native speech-to-text module. Japanese reply examples can be replayed with the device's installed Japanese text-to-speech voice.
