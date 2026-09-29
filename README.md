# KANORA Flutter — Phase 5.5

This build adds the real interactive practice experience on top of Phase 5.4.

## Added
- Start a practice session for a selected lesson with `POST /api/practice/start`
- Practice lesson picker when no lesson is supplied
- MCQ option selection with immediate answer submission
- Fill-in-the-blank support for compatible exercises
- Correct/incorrect feedback with points, correct answer and explanation
- One-answer-per-question UI protection
- Session completion with `POST /api/practice/:sessionId/complete`
- Completion summary showing accuracy, questions, XP earned, total XP and streak
- Retry the same lesson practice
- Friendly network/backend error states
- Practice route supports `/practice?lessonId=<id>`

## Run
1. Install Flutter 3.24+.
2. Run `flutter pub get`.
3. Start the KANORA backend on port 5000.
4. Seed backend lessons and exercises if you have not already.
5. For Android emulator, the API base URL is `http://10.0.2.2:5000/api`.
6. Run `flutter run`.

The backend remains the source of truth for exercises, scoring, XP and streak updates.

## Phase 5.9 — Vocabulary Flashcards
- Added a dedicated Flashcards experience for N5 lesson content.
- Tap cards to reveal meanings and examples.
- Previous/Next navigation with deck progress.
- Shuffle support.
- Flashcards can be opened from Practice or directly from a lesson.
- Uses existing lesson content APIs; no new backend endpoint or AI key is required.

## Phase 5.11
Added Japanese writing practice with lesson-based prompts, Japanese input, hints, answer reveal, scoring, retry, and Practice Hub navigation. This phase uses existing lesson content APIs and does not require a backend change.

## Phase 5.13 — Sakura Voice Sensei

Added voice interaction to Sakura:
- Japanese speech-to-text using `speech_to_text`
- `ja-JP` listening locale
- Voice conversation toggle: speak → auto-send → Sakura reply → Japanese TTS
- Microphone button in the Sakura composer
- Speaker button on Sakura messages
- Existing `flutter_tts` pronunciation support retained
- No backend/API changes; Gemini remains server-side

### Platform permissions

For Android, add this permission to `android/app/src/main/AndroidManifest.xml` inside `<manifest>`:

```xml
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

For iOS, add this to `ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>KANORA uses the microphone so you can practise Japanese with Sakura.</string>
<key>NSSpeechRecognitionUsageDescription</key>
<string>KANORA uses speech recognition to understand your Japanese practice.</string>
```

If platform folders are regenerated with `flutter create`, re-apply these permission entries before running the app.

### Notes

- Phase 5.13 uses typed/voice conversation, not handwriting recognition.
- Speech recognition availability depends on the device OS and installed speech services.
- Flutter/Dart SDK was not available in the build environment, so `flutter analyze` and a device run could not be performed here.

## Phase 5.14 — UI/UX Polish
- Added reusable fade/slide entrance motion for content pages.
- Added animated progress bar and reusable empty-state component.
- Added smoother shell navigation transitions.
- Refined Material 3 theme with chips, dividers, and floating snackbars.
- Kept the light Japanese-inspired KANORA visual language and avoided heavy animations.

## Phase 5.17 — Production Release

This project now includes production deployment documentation and safe configuration templates.

Important: real API keys, MongoDB credentials, signing keys, and production secrets must be supplied locally or through the deployment platform. They are intentionally not included in this repository.

See:
- `docs/PRODUCTION_CHECKLIST.md`
- `docs/DEPLOYMENT.md`
- `android_release/README.md`
- `.env.example`
