# Chidiya Udd — Google Play Store Submission Guide

## What's already done in this repo

| File | Purpose |
|------|---------|
| `public/manifest.json` | Web App Manifest (required for TWA) |
| `public/sw.js` | Service Worker (required for PWA) |
| `public/offline.html` | Offline fallback page |
| `public/privacy.html` | Privacy policy (required by Play Store) |
| `public/.well-known/assetlinks.json` | Digital Asset Links (needs updating after step 4) |
| `public/icons/icon-*.png` | App icons in all required sizes |
| `android/` | Android TWA project (open in Android Studio) |

---

## Step 1 — Deploy the updated web app

```bash
git add -A
git commit -m "Add PWA support and Android TWA project"
git push origin main
```

Render.com auto-deploys on push. Wait ~1 minute for the deploy to finish.  
Your app URL: **https://chidiya-udd.onrender.com**

---

## Step 2 — Install Android Studio

Download from: https://developer.android.com/studio  
Install and open it. It includes the JDK — no separate Java install needed.

---

## Step 3 — Open the Android project in Android Studio

1. In Android Studio → **File → Open**
2. Navigate to the `android/` folder inside this repository
3. Click **OK** — Android Studio will sync Gradle automatically
4. Wait for indexing to complete

---

## Step 4 — Create a signing keystore

This is your permanent signing identity. **Back it up — you can never change it once published.**

In Android Studio Terminal (or any terminal):

```bash
keytool -genkey -v \
  -keystore release.keystore \
  -alias chidiyaudd \
  -keyalg RSA \
  -keysize 2048 \
  -validity 25000
```

You'll be asked for passwords and your name/organisation. Remember the passwords.

Then get the **SHA-256 fingerprint** (needed for Digital Asset Links):

```bash
keytool -list -v \
  -keystore release.keystore \
  -alias chidiyaudd
```

Copy the `SHA256:` value. Example:  
`AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78`

---

## Step 5 — Update Digital Asset Links

Edit `public/.well-known/assetlinks.json` and replace `REPLACE_WITH_YOUR_SHA256_FINGERPRINT`  
with the actual SHA-256 fingerprint from step 4 (colons included, uppercase).

Then push the change:

```bash
git add public/.well-known/assetlinks.json
git commit -m "Add SHA-256 fingerprint to assetlinks.json"
git push origin main
```

Verify it's live: https://chidiya-udd.onrender.com/.well-known/assetlinks.json

---

## Step 6 — Configure signing in Android Studio

1. Copy `android/key.properties.example` to `android/key.properties`
2. Fill in your passwords and alias from step 4
3. Set `storeFile=../release.keystore` (adjust path if keystore is elsewhere)

`key.properties` is in `.gitignore` — it will never be committed.

---

## Step 7 — Build the Android App Bundle (AAB)

In Android Studio:  
**Build → Generate Signed Bundle / APK → Android App Bundle → Next**

Or via command line (from the `android/` directory):

```bash
./gradlew bundleRelease
```

The AAB is at: `android/app/build/outputs/bundle/release/app-release.aab`

---

## Step 8 — Create a Play Console account

1. Go to https://play.google.com/console
2. Sign in with your Google account
3. Pay the **one-time $25 registration fee**
4. Accept the Developer Distribution Agreement

---

## Step 9 — Create a new app in Play Console

1. Click **Create app**
2. Fill in:
   - **App name**: Chidiya Udd
   - **Default language**: English
   - **App or game**: Game
   - **Free or paid**: Free
3. Accept the declarations and click **Create app**

---

## Step 10 — Fill in the Play Store listing

Go to **Store Presence → Main Store Listing**:

- **App name**: Chidiya Udd
- **Short description** (80 chars): 5-stage swipe challenge — fly, run, swim or stay still!
- **Full description** (4000 chars): (describe the game, the 5 stages, multiplayer, etc.)
- **App icon**: Upload `public/icons/icon-512.png`
- **Feature graphic** (1024×500 PNG): Create one in Canva or any design tool — use the orange theme
- **Phone screenshots**: Take at least 2 screenshots on a phone or emulator

---

## Step 11 — Privacy policy

Your privacy policy is already hosted at:  
**https://chidiya-udd.onrender.com/privacy.html**

Enter this URL in Play Console → **Policy → App content → Privacy policy**.

---

## Step 12 — Content rating

Play Console → **Policy → App content → Ratings**  
Complete the questionnaire. For this game: select **Everyone**, no violence/adult content.

---

## Step 13 — Upload the AAB

**Release → Production → Create new release**  
- Upload the `.aab` file from step 7
- Write release notes (e.g. "Initial release")
- Click **Review release**

---

## Step 14 — Submit for review

Click **Start rollout to production**.  
Google typically reviews new apps in 1–7 days.

---

## Troubleshooting

### "App not verified" / TWA shows browser bar
This means Digital Asset Links aren't working. Check:
1. `https://chidiya-udd.onrender.com/.well-known/assetlinks.json` returns JSON
2. The SHA-256 in `assetlinks.json` exactly matches your keystore fingerprint
3. Use the [Statement List Generator](https://developers.google.com/digital-asset-links/tools/generator) to verify

### After uploading to Play Store, use the Play Store signing key
When you upload to Play Store, Google re-signs your app with a **Play App Signing** key.  
You need the Play Store's SHA-256, not just your upload key's SHA-256.  
Add BOTH fingerprints to `assetlinks.json`:
- Your upload keystore fingerprint (from step 4)
- The Play Store signing fingerprint (found in Play Console → Setup → App signing)

### Faster alternative — pwabuilder.com
If you don't want to set up Android Studio:
1. Visit https://www.pwabuilder.com
2. Enter `https://chidiya-udd.onrender.com`
3. Click **Package for Stores → Google Play**
4. Download the generated Android project
5. Build it and upload to Play Console

---

## Useful links

- [TWA Quick Start](https://developer.chrome.com/docs/android/trusted-web-activity/quick-start)
- [Digital Asset Links](https://developers.google.com/digital-asset-links/v1/getting-started)
- [Play Console Help](https://support.google.com/googleplay/android-developer)
- [PWA Builder](https://www.pwabuilder.com)
