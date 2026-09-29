# Android Release Notes

Use a unique production `applicationId` in `android/app/build.gradle` or `build.gradle.kts`.

Create and protect a release keystore outside the repository. Never commit the keystore, passwords, or signing credentials.

Configure release signing through `key.properties`/environment secrets according to your Flutter Android project setup.

For Google Play, prefer:

```bash
flutter build appbundle --release
```

Test the release build on a physical Android device before uploading it.
