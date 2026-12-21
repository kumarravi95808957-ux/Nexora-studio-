# NEXORA STUDIO — Android App (GitHub Actions Build)

Ye repository **NEXORA STUDIO** (HTML5 + WebGL 3D + Web Audio + Microsecond Timeline Engine) ko **Ionic Capacitor + GitHub Actions** ke through ek proper installable Android `.apk` app me automatically build karta hai — bina Android Studio install kiye!

## Folder Structure

```text
nexora-studio-android/
├── .github/
│   └── workflows/
│       └── build-android.yml   # GitHub Actions APK auto-build workflow
├── scripts/
│   └── configure-android.js    # Auto-adds mic/media permissions & hardware acceleration
├── www/
│   ├── index.html              # Complete audited NEXORA STUDIO app
│   └── manifest.json           # App metadata
├── capacitor.config.json       # App ID, Name & WebView config
├── package.json                # Capacitor dependencies
└── .gitignore
```

## GitHub Se APK Kaise Banayein (Step-by-Step)

1. **GitHub par Naya Repository Banayein:**
   - GitHub.com open karein → **New Repository** (e.g. `nexora-studio-android`).
2. **Saari Files Upload / Push Karein:**
   - Is ZIP ko extract karein aur andar ki saari files (including `.github/workflows/build-android.yml`) repo ke root me push/upload kar dein.
   - Ya terminal se:
     ```bash
     git init
     git add .
     git commit -m "Initial NEXORA STUDIO Android build setup"
     git branch -M main
     git remote add origin https://github.com/<your-username>/nexora-studio-android.git
     git push -u origin main
     ```
3. **GitHub Actions Build Run Karein:**
   - Repo ke **Actions** tab me jayein.
   - **"Build NEXORA STUDIO Android App"** workflow automatically start ho jayega (ya **Run workflow** button dabakar manually chalayein).
   - 2–4 minute me build complete ho jayega.
4. **APK Download & Install Karein:**
   - Completed workflow run par click karein → neeche **Artifacts** section me **`NEXORA-STUDIO-Android-APK`** download karein.
   - ZIP extract karke `NEXORA-STUDIO-debug.apk` apne Android phone me install karein!

## Play Store Release Build (Optional)

Agar aapko signed Release `.apk` aur `.aab` (Google Play Store ke liye) chahiye, to GitHub Repo → **Settings → Secrets and variables → Actions** me ye 4 secrets add karein:
- `ANDROID_KEYSTORE_BASE64` (aapki `.jks` keystore file base64 encoded)
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`
