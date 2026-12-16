# 🌐 PERMANENT LAW: ONEAPP ATOMIC MULTI-PLATFORM RELEASE & DOWNLOAD SYNC POLICY

This rule is a **MANDATORY SUPREME LAW** across all IDEs, automated agents, planners and developers working on **OneApp / MediaDrop (`ZenVQ-Tools`)**.

Under NO circumstance shall any platform update be released in isolation. Every release must be an atomic, multi-platform synchronization where App, Exe, Web, Cloudflare Edge streaming parts and website download endpoints are updated simultaneously.

---

## 1. THE ZERO-MISMATCH ATOMIC RELEASE DIRECTIVE
Whenever a new feature, bug fix or version is pushed for OneApp:
1. **Never Push Code Without Atomic Multi-Platform Synchronization:**
   - The Android Mobile App (`mediadrop-android`), Windows Desktop Suite (`mediadrop-windows`), Next.js Web App (`mediadrop-website`) and Cloudflare Pages Edge Functions (`functions/downloads/[[path]].js`) MUST be aligned to the exact same release matrix in a single push.
   - Partial or fragmented pushes that update the desktop app without updating website download links, or that update the APK without renewing CDN parts, are strictly prohibited.
2. **Single Push Execution (A-to-Z Update):**
   - In ONE single Git push to `origin main`, all binaries, sliced CDN parts, remote manifests and website download cards must be committed together.
   - This guarantees that when Cloudflare Pages deploys, users downloading from `https://tools.zenvq.com/oneapp` immediately receive the exact latest binary matching the repository code.

---

## 2. THE 6-STAGE ATOMIC RELEASE PIPELINE

Every release must follow this exact sequence via `tools-items/scripts/atomic-release-sync.js`:

### Stage 1: Version Matrix Alignment (Single Source of Truth)
- Increment semantic version (e.g. `v1.0.38`) and Android versionCode (e.g. `39`).
- Update all project manifests simultaneously:
  - `01-MediaDrop-Downloader/mediadrop-android/pubspec.yaml`
  - `01-MediaDrop-Downloader/mediadrop-android/android/local.properties`
  - `01-MediaDrop-Downloader/mediadrop-windows/package.json`
  - `01-MediaDrop-Downloader/mediadrop-windows/src/App.jsx` (`APP_VERSION`)
  - `01-MediaDrop-Downloader/mediadrop-website/package.json`

### Stage 2: Android APK Compilation, Cloudflare CDN Part Slicing & Flutter Web
- Compile or verify the production APK binary (`tools-items/apk-releases/MediaDrop-latest.apk`).
- Slice the APK into exact 20MB chunks (`20971520` bytes) in `mediadrop-website/public/downloads/parts/MediaDrop.apk.*` to respect Cloudflare Pages 25MB file limits.
- Update `mediadrop-website/functions/downloads/[[path]].js` with exact `TOTAL_APK_SIZE` and `PARTS_COUNT`.
- Recompile Flutter Web simulation bundle (`mediadrop-android/build/web`) for mobile simulation parity.
- Compute exact SHA-256 hash and byte size.

### Stage 3: Windows Desktop Suite Compilation & Binary Sync
- Execute production build in `mediadrop-windows` (`npm run build -> dist/`).
- Inspect Windows standalone binaries (`OneApp.exe` and `OneApp-Setup.exe`).
- Compute exact SHA-256 checksums and byte sizes.
- Verify download endpoints in `functions/downloads/[[path]].js`.

### Stage 4: Web Portal & Download Hub Metadata Synchronization
- Update remote config manifests (`mediadrop-website/public/api/config.json`, `public/config.json`, `out/api/config.json` and `out/config.json`) with:
  - Latest version strings, version codes, changelogs, APK sizes, SHA-256 hashes and CDN part URLs.
  - Windows version, download URL, setup URL, file sizes and changelogs.
- Update initial fallback state in `mediadrop-website/app/oneapp/page.tsx` (`liveVersion`, `winLiveVersion` and `sha256Hashes`).
- Run Next.js static edge export (`npm run build -> out/`).

### Stage 5: Pre-Push Zero-Failure Gate (Integrity Check)
- Verify all APK parts exist and sum up to `TOTAL_APK_SIZE`.
- Verify `api/config.json` is valid JSON and matches version numbers.
- Verify `dist/` in `mediadrop-windows` and `out/` in `mediadrop-website` exist.
- Verify **Strict Zero Oxford Comma Law** across all modified files (`A, B and C`).
- Verify **Automatic Previous Version Cleanup** logic is active in client updates.

### Stage 6: Atomic Git Push & Cloudflare Edge Deployment
- Stage all synchronized assets:
  ```bash
  git add -A
  git commit -m "release: vX.Y.Z atomic multi-platform sync [android, windows and web]"
  git push origin main
  ```
- Cloudflare Pages automatically deploys to global edge nodes within 60 seconds.

---

## 3. ZERO-TOLERANCE 0% DOWNLOAD STUCK LAW
- Cloudflare Pages Functions stream combined parts via `TransformStream`, which strips `Content-Length` into chunked transfer encoding (`total = -1` in Dio).
- `ota_update_service.dart` MUST NEVER assume `total > 0`. It MUST use `effectiveTotal = (total > 0 ? total : defaultApkBytes)` so the download progress bar smoothly advances from 1% to 100% without freezing at `0%`.
- APK files must be copied to `getExternalCacheDirectories()` before triggering the installer so Android's `FileProvider` grants read access to the system package installer.

---

## 4. INSTANT HIGH-PRIORITY OTA NOTIFICATION LAW
- Whenever `RemoteConfigService` fetches remote config from `tools.zenvq.com/api/config.json`:
  - If `latest_version_code > _effectiveVersionCode`, the app MUST fire a High-Priority Android system notification:
    - **Title:** `⚡ OneApp Update Available (${newConfig.latestVersionName})`
    - **Body:** Clean changelog bullet points or update summary
    - **Tap Action:** Directly routes to `update_page` for 1-tap update.
  - Notification channel `CHANNEL_ID = "oneapp_updates"` must always be configured with `NotificationManager.IMPORTANCE_HIGH`.

---

## 5. 1-CLICK EXECUTION ENFORCEMENT
To guarantee that this pipeline is never bypassed:
1. **CLI Execution:** Developers and agents must use `oneapp-release-sync.bat` (or `node tools-items/scripts/atomic-release-sync.js`).
2. **Desktop UI Execution:** The "Push Live Update" button in OneApp Admin Studio must invoke `atomic-release-sync.js` through `electron/main.js`.

---

## 6. AUTOMATIC PREVIOUS VERSION & JUNK CLEANUP LAW (PHONE & PC)
To ensure zero user storage bloat across phone and PC without endangering user data:
1. **Strict User Data White-List Protection (100% Unbreakable):**
   - User downloaded media (pictures, videos and audio in `Download/OneApp` or PC `Downloads`), OnePass encrypted password vault (`oneapp_vault.enc`, `onepass_*`), app lock passcodes, download history and browser session data MUST NEVER be deleted or modified.
2. **Android Phone Cleanup:**
   - On every version update, `CacheCleanerService.autoCleanOnUpdate()` automatically purges obsolete `.apk` installer packages and temporary download slices while explicitly skipping any user media, passwords, vault or history files.
3. **Windows PC Cleanup:**
   - On application startup or update completion, the desktop client automatically scans and deletes legacy installers (`OneApp-Setup.exe`, `MediaDrop-*.exe`) and temporary installer slices from `%TEMP%`, while strictly safeguarding user `Downloads`, vault databases and browser sessions.

---

## 7. 100% IDENTICAL CROSS-PLATFORM UI & DUAL-VIEW DESKTOP BROWSER LAW
1. **100% UI & Feature Parity Across All Platforms:**
   - Android APK, Windows EXE, iOS and Web must present an identical interface, identical color palette, identical drawers and identical core flows.
   - All 3 primary navigation items (`Instant`, `Browser` and `Library`) are strictly housed inside the unified top header menu. Zero cluttered bottom footers.
2. **Dual-View Desktop Window & Full Primary Browser Mode:**
   - Windows desktop client defaults to a sleek mobile phone-sized replica aspect ratio (`440x900px`, centered) for quick mobile-native utility.
   - Provides 1-click **[📱 Phone / 🖥️ Desktop Browser]** toggle in the header and window controls:
     - In Desktop view, window expands to full screen / maximize (`1366x860px` or full monitor resolution).
     - Browser tab takes 100% edge-to-edge canvas with zero wasted padding, persistent partition (`persist:oneapp_browser`), Chrome User-Agent and automatic frame-busting bypass so users can utilize OneApp as their primary full-time desktop browser for `x.com`, YouTube, Facebook, Netflix and any web application.
   - Admin Control Console (`--admin`) retains expansive multi-device studio monitoring capabilities (`1140x850px`).

---

## 8. PERMANENT PUBLIC STORAGE & REINSTALL AUTO-RECONNECT LAW
Under NO circumstance shall OneApp save user downloaded media (pictures and videos) to ephemeral or app-private storage directories that the OS wipes on uninstallation.
1. **Public Persistent Storage Path:**
   - **Android:** All videos and audio MUST strictly be saved to `/storage/emulated/0/Download/OneApp/OneApp Vids` (or system public `Environment.DIRECTORY_DOWNLOADS/OneApp`). All pictures MUST strictly be saved to `/storage/emulated/0/Pictures/OneApp/OneApp Pics`.
   - **Windows:** All media MUST strictly be saved to `%USERPROFILE%\Downloads\OneApp\`.
2. **Reinstallation Auto-Reconnect & Auto-Indexing:**
   - When OneApp is uninstalled and reinstalled, `DownloadService` (Android) and Windows Electron runtime MUST automatically detect and reconnect to the existing public `OneApp` folders.
   - The app automatically scans and indexes all previously downloaded pictures, videos and audio files into the Library on initial launch, with zero data loss.
   - All future downloads automatically continue to target this same public folder.
