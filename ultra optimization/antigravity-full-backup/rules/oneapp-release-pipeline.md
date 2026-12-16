# 🚀 ONEAPP (MEDIADROP) MANDATORY RELEASE & UPDATE PIPELINE LAW

This rule is a **MANDATORY LAW** for any update, build or push related to **OneApp / MediaDrop (`ZenVQ-Tools`)**.

---

## 1. AUTOMATIC SITE APK RENEWAL RULE
Whenever an update is prepared or pushed for OneApp:
1. **Never push code without renewing the live APK:**
   - The production APK binary must be compiled or auto-built via `.github/workflows/build-apk.yml`.
   - The APK must be split into 20MB chunks in `mediadrop-website/public/downloads/parts/MediaDrop.apk.*` to respect Cloudflare Pages' 25MB single-file limit.
   - `functions/downloads/[[path]].js` MUST be updated with the exact byte size (`TOTAL_APK_SIZE`) and parts count.
   - Both `onRequestGet` and `onRequestHead` must be exported so `dio.download` and Android package managers get instant 200 responses with exact `Content-Length`.

## 2. 0% DOWNLOAD STUCK ZERO-TOLERANCE LAW
- Cloudflare Pages Functions stream combined parts via `TransformStream`, which strips `Content-Length` into chunked transfer encoding (`total = -1` in Dio).
- `ota_update_service.dart` MUST NEVER assume `total > 0`. It MUST use `effectiveTotal = (total > 0 ? total : defaultApkBytes)` so the download progress bar smoothly advances from 1% to 100% without getting stuck at `0%`.
- APK files must be copied to `getExternalCacheDirectories()` before triggering the installer so Android's `FileProvider` grants read access to the system package installer on Android 11, 12, 13 and 14.
- In `MainActivity.kt`, if `!packageManager.canRequestPackageInstalls()`, the app must store `pendingInstallApkPath`, launch settings, and in `onResume()`, automatically invoke the installation prompt once permission is granted.

## 3. INSTANT SYSTEM PUSH NOTIFICATION ON UPDATE
- Whenever `RemoteConfigService` fetches remote config from `tools.zenvq.com/api/config.json`:
  - If `latest_version_code > _effectiveVersionCode`, the app MUST instantly fire a High-Priority Android system status bar notification with sound and vibration:
    - **Title:** `⚡ OneApp Update Available (${newConfig.latestVersionName})`
    - **Body:** Clean changelog bullet points or update summary
    - **Tap Action:** Directly routes to `update_page` so the user can 1-tap update.
  - Channel `CHANNEL_ID = "oneapp_updates"` must always be configured with `NotificationManager.IMPORTANCE_HIGH`.
