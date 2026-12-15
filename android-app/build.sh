#!/bin/bash
# Builds KidsTutorial.apk from ../learning-app. Needs: aapt, dalvik-exchange, zipalign, apksigner, android-sdk-platform-23, JDK.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT=/tmp/kt-build
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
rm -rf "$OUT"; mkdir -p "$OUT/assets/www/fonts" "$OUT/gen" "$OUT/classes" "$OUT/dex"
cp -r "$HERE/../learning-app/." "$OUT/assets/www/"
cp "$HERE/fonts/"* "$OUT/assets/www/fonts/"
cp "$HERE/bridge.js" "$OUT/assets/www/bridge.js"
python3 -I - "$OUT/assets/www/index.html" <<'P'
import sys,re
p=sys.argv[1]; s=open(p,encoding='utf8').read()
s=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>','<link rel="stylesheet" href="fonts/fonts.css">',s)
s=s.replace('<script src="app.js">','<script src="bridge.js"></script>\n<script src="app.js">')
s=s.replace("<title>Borno and Arni's learning app</title>","<title>KidsTutorial</title>")
open(p,'w',encoding='utf8').write(s)
P
aapt package -f -m -J "$OUT/gen" -M "$HERE/AndroidManifest.xml" -S "$HERE/res" -I "$JAR"
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -classpath "$JAR" -d "$OUT/classes" $(find "$HERE/src" "$OUT/gen" -name '*.java') 2>&1 | grep -v "warning" || true
dalvik-exchange --dex --output="$OUT/dex/classes.dex" "$OUT/classes"
aapt package -f -M "$HERE/AndroidManifest.xml" -S "$HERE/res" -A "$OUT/assets" -I "$JAR" -F "$OUT/unsigned.apk"
(cd "$OUT/dex" && aapt add "$OUT/unsigned.apk" classes.dex)
zipalign -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"
KS="$HERE/kidstutorial.keystore"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias kidstutorial -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass kidstutorial -keypass kidstutorial -dname "CN=KidsTutorial"
fi
apksigner sign --ks "$KS" --ks-pass pass:kidstutorial --key-pass pass:kidstutorial --out "$HERE/../KidsTutorial.apk" "$OUT/aligned.apk"
apksigner verify --verbose "$HERE/../KidsTutorial.apk" | head -5
ls -la "$HERE/../KidsTutorial.apk"
