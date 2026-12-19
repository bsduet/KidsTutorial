# KidsTutorial (Android)

Android app that wraps the learning app in `../learning-app` (Borno class 1, Arni class 4, Borsho first words).
`../learning-app` is kept the same as the website (KidsTutorialWeb `public/`): app.js, content.js, index.html, styles.css, data/, vendor/.

- `AndroidManifest.xml`, `res/`, `src/` — a small WebView app (package `com.kidstutorial.app`).
- `bridge.js` — replaces the website's `webbridge.js`: the phone's own text-to-speech (Google engine preferred, online Google voice
  as fallback) and speech recognition (Bangla bn-BD and English).
- `firebase-config.js` — same Firebase project as the website, so questions, readings and words that parents add in the
  admin panel reach the app when it has internet (it asks to update with one tap).
- `android-patch.py` — small Android-only changes applied at build time (admin panel opens the website in the browser;
  Google sign-in is left out because Google blocks it inside apps).
- `fonts/` — Baloo Da 2 bundled so the app works offline.
- `build.sh` — builds and signs `../KidsTutorial.apk` on Ubuntu 24.04:
  `sudo apt install aapt dalvik-exchange zipalign apksigner android-sdk-platform-23 default-jdk`, then `bash build.sh`.

To sync with the website: copy KidsTutorialWeb/public/{app.js,content.js,index.html,styles.css,data,vendor} into ../learning-app,
bump versionCode in AndroidManifest.xml, rebuild.

The signing key `kidstutorial.keystore` is not in git. Keep a private copy: updates must be signed with the same key to install over the old app.
