# KidsTutorial

A fun learning app for Borno (class 1), Arni (class 4) and Borsho (first words), with questions from the NCTB textbooks.

- `learning-app/` — the app itself (HTML, CSS, JavaScript, question banks in `data/`).
- `android-app/` — the Android wrapper that turns it into `KidsTutorial.apk`, with phone voice (read aloud) and mic (speech to text). See `android-app/README.md`.

The APK and the signing key are not pushed to GitHub (see `.gitignore`). Keep `android-app/kidstutorial.keystore` safe: new versions must be signed with it to install over the old app.
