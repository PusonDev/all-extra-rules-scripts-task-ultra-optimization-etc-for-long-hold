# 6. Organic Social Media Strategy & App Prioritization

- **Keep on Phone (Cash & Comms):**
  - **YouTube (28/30):** #1 evergreen organic engine for Agency (audits/demos) + Affiliate (tool reviews/tutorials).
  - **LinkedIn Personal Profile (25/30):** Best B2B cash channel for US/UK/AU/UAE buyers. Verify with NID/Passport; never run automation bots.
  - **WhatsApp** & **Telegram** (Client/team comms & Antigravity automation).
  - **Fiverr (Conditional):** Keep app only if active buyer messages arrive; otherwise uninstall and monitor via Gmail.
- **PC-Only (Affiliate & Long-Term Assets):**
  - **Substack / Own Newsletter (25.5/30):** Ban-proof owned email list (CSV export) + Substack Notes reach.
  - **Pinterest (20.5/30):** Visual search engine; batch-schedule affiliate pins weekly from PC.
  - **Reddit (20/30):** High Google search visibility; give genuine solutions only (link in bio, never spam comments).
  - **Instagram (Optional):** Only repost YouTube Shorts via PC Meta Business Suite.
- **Drop Completely:** **Facebook Page (10.5/30)** (100% pay-to-reach + high ban risk), **TikTok**, **Threads**, **X (Free)**, **Snapchat**.

---

# 7. Google Antigravity AI Video Editing Playbook (Vaibhav Sisinty Method)

- **Source Video:** `http://www.youtube.com/watch?v=kgycqNmuw30`
- **Free 41-Page Playbook (exact word-for-word prompts, 5 GitHub skill links, install commands):** `https://stayingahead.com/antigravity-editing-playbook`

## Setup, Skills & CLI Tools
- **Workspace:** Choose **"This computer"**, create a dedicated folder, keep 1 pinned chat per style.
- **5 Free Add-On Skills (paste GitHub link in chat to auto-install):** `Watch` (frame-by-frame analysis), `Ria Video` (Python cut/camera/lighting measurement), `Shot Director` (22 real camera moves), `Three.js (3JS)` (modern 3D lighting/surfaces), `Web App Testing` (automated browser QA).
- **Free Local CLI & Helper Tools:** `yt-dlp`, `ffmpeg`, `ffprobe`, `python`, `node`, `Nano Banana 3` (4K flat textures, clean transparent cutouts, layered backgrounds), `Edge TTS` (free voiceover without accounts), `Hyperframes` (2D/map browser animation to video + checker), `Natural Earth` + `Wikimedia Commons` (real coastlines & archive prints), `Blender (Cycles)` (ray-traced 3D).

## The 7-Step Editing Loop (Zero Timeline / Zero Keyframes)
1. **Reference Study & Style Bible:** Feed 2-4 real reference videos; run `Watch` + `Ria Video` to generate a quantitative Style Bible (with rules on what NOT to copy). Review first.
2. **Storyboard & Plan (`/plan` or `/grill-me`):** Lock script, shot table, visual storyboard grid and Nano Banana asset list before building.
3. **Visual Assets (Nano Banana 3):** Generate 4K flat textures, transparent cutouts and parallax layers; regenerate individual bad items directly.
4. **Parallel Build (`/swarm` + optional Orchestrator):** Orchestrator writes 1 shared rulebook; 4 helpers (Camera/Lighting, Scene/Assets, Audio, QA Tester) build Draft 1 in parallel without file collisions.
5. **Review, Retire Swarm & Polish:** Back up Draft 1, **shut down/retire the 4 swarm helpers** so only Coordinator remains, apply exact timestamped fixes.
6. **Proof Sheet & Final Render:** Approve still frames, render master MP4, verify resolution/FPS/loudness via `ffprobe`/`ffmpeg` or `Hyperframes`.
7. **Save Permanent Skill (`/learn`):** Save full workflow, Style Bible and polish fixes as a reusable skill.

## 5 Slash Commands
- `/plan` — Generate shot table, script and storyboard before building.
- `/grill-me` — Interview user one question at a time to develop raw ideas.
- `/swarm` — Launch 4 parallel specialist helpers (never use during GPU Blender renders or small fixes; watch weekly token limits on Hydrogen).
- `/by the way` — Side chat to check progress, ETA or faster render settings without interrupting the main build.
- `/learn` — Save entire workflow and fixes as a reusable skill.

## 5 Video Style Technical Secrets
1. **Zack D. 3D Explainer (30s 9:16):** Almost zero hard cuts; continuous fast camera snaps every ~2s, cold blue edge light, ~15 words/scene (~76 words total), 0.25s near-silence drop before key reveal.
2. **Vox Editorial Map Documentary (60s):** Zero cheap fades, real Natural Earth coastline data + Wikimedia prints + Nano Banana paper cutouts, rendered on **Hyperframes**.
3. **SaaS Launch Film (60s, 60fps):** Continuous single camera move, Apple liquid-glass textures, **Orchestrator + Swarm**.
4. **Zelva 3D Crime/History Story:** Camera at 24fps + characters animated at 12fps (2-frame hold) for stop-motion feel; flat backgrounds peeled into 3D parallax layers.
5. **Blender Cycles Trailer:** Local GPU ray-traced Python scripts; verify with 16-frame draft first, optimize render settings via `/by the way` (cut 15h render to <26m). On RX 580 8GB, verify GPU detection first; Three.js/Hyperframes render much faster.

## Ready Prompt Templates for Antigravity
- **Setup Check:** `Check which of these CLI tools are already installed on my machine: yt-dlp, ffmpeg, ffprobe, python, node, edge-tts, blender. Install any missing ones cleanly. Then install these GitHub skills into my skills folder: [PASTE_5_GITHUB_SKILL_LINKS]`
- **Style Bible:** `Create a clean project folder for [STYLE_NAME]. Download/analyze these 2-4 reference videos: [URLS_OR_FOLDER]. Use Watch and Ria Video skills to measure cut frequency, camera motion, lighting, pacing and audio dips. Write a quantitative Style Bible (with exact numbers and rules of what NOT to copy), then STOP and wait for my review.`
- **Plan / Grill Me:** `/plan (or /grill-me) Topic: [TOPIC] | Format: [30s 9:16 or 60s 16:9]. Follow our Style Bible strictly. Keep voiceover tight (~15 words/scene), include a brief near-silence drop before the key reveal, use Shot Director for camera moves and list every texture/cutout for Nano Banana 3. Output a shot table + visual storyboard grid and wait for approval.`
- **Assets:** `Generate every texture, transparent cutout and layered background from the approved asset list using Nano Banana 3 at 4K flat quality. Verify clean transparent edges and show a contact sheet for approval.`
- **Swarm Build:** `/swarm Act as Orchestrator first: write one shared rulebook (colors, timing, camera curve, audio sync). Then launch 4 parallel helpers: 1) Camera & Lighting Director, 2) Scene & Asset Builder, 3) Audio Master (Edge TTS + silence dip), 4) QA Tester. Build Draft 1, pass all automated checks and share a preview link or proof sheet.`
- **Polish & Render:** `Retire the 4 swarm helpers now; only the Coordinator continues. Back up Draft 1 first. Fix these exact issues: [TIMESTAMP + FIX]. Show an updated proof sheet, then render the master MP4 and verify with ffprobe/ffmpeg.`
- **Save Skill:** `/learn Save this complete workflow, Style Bible, engine setup and Draft 1 polish fixes as a reusable skill named "[SKILL_NAME]".`
