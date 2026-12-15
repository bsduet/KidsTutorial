# KidsTutorial (Android)

Android app that wraps the learning app in `../learning-app` (Borno class 1, Arni class 4, Borsho first words).

- `AndroidManifest.xml`, `res/`, `src/` — a small WebView app (package `com.kidstutorial.app`).
- `bridge.js` — gives the web app the phone's own text-to-speech and speech recognition (Bangla bn-BD and English).
- `fonts/` — Baloo Da 2 bundled so the app works offline.
- `build.sh` — builds and signs `../KidsTutorial.apk` on Ubuntu 24.04:
  `sudo apt install aapt dalvik-exchange zipalign apksigner android-sdk-platform-23 default-jdk`, then `bash build.sh`.

Progress is saved on the phone (localStorage). Voice needs Google speech services; for Bangla voice, install the Bangla
voice in Settings → Text-to-speech (Google), and Bangla in Google voice typing.

The signing key `kidstutorial.keystore` is not in git. Keep a private copy: updates must be signed with the same key to install over the old app.
