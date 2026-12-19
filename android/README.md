# Kofferforscher Android App

Offline Android wrapper project tailored for:
- **Samsung Galaxy S8** (Android 8/9, `minSdk 26`, 360px portrait)
- **Samsung Galaxy S23 Ultra** (Android 14+, edge-to-edge display cutout & gesture bar, portrait + landscape)
- **Lenovo 10" Android Tablet** (portrait multi-column tablet layout + scaled landscape layout)

## Bundle the latest web app
From the project root:
```bash
npm run sync:android
```
This rebuilds `index.html` and copies the offline web bundle and app icon into `android/app/src/main/assets/www/` and `res/drawable-nodpi/ic_launcher.png`.

## Build the APK
1. Open the `android/` folder in **Android Studio** (JDK 17, Android SDK 35).
2. Let Gradle sync, then choose **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
3. Copy `android/app/build/outputs/apk/debug/app-debug.apk` to your S8, S23 Ultra, or Lenovo tablet and install.

## What's wired up
- **100% offline** via `WebViewAssetLoader` (`https://appassets.androidplatform.net/index.html`) so `localStorage`, `IndexedDB`, and `crypto.subtle` work cleanly.
- **GPS** (`ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION`) for *kalt / warm / heiß* friend hunting.
- **Microphone** (`RECORD_AUDIO`) for postcard voice notes.
- **Exports & backups** (Valencia PNG postcard, postcard JPG, parent JSON backup) saved to `Downloads/Kofferforscher/` via `MediaStore` on Android 10+ (and app Downloads dir on S8 Android 8/9).
- **Backup import** via system file chooser.
- **External map links** open safely in Chrome / Google Maps.
