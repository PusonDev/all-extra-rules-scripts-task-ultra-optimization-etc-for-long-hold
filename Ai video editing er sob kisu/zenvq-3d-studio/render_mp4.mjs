import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import ffmpegPath from 'ffmpeg-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = 'C:\\Users\\BaBaPuson\\Videos\\Ai-Video-Editing-Heavy\\renders-exports';
const FINAL_MP4 = path.join(OUT_DIR, 'ZenVQ_9x16_3D_Commercial_FINAL.mp4');
const TEMP_VIDEO_DIR = path.join(__dirname, '.tmp_rec');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.rmSync(TEMP_VIDEO_DIR, { recursive: true, force: true });
fs.mkdirSync(TEMP_VIDEO_DIR, { recursive: true });

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

console.log('1. Launching GPU-accelerated Chrome (1080x1920 9:16 D3D11 WebGL)...');
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: [
    '--use-gl=angle',
    '--use-angle=d3d11',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--autoplay-policy=no-user-gesture-required',
  ],
});

const context = await browser.newContext({
  viewport: { width: 1080, height: 1920 },
  recordVideo: {
    dir: TEMP_VIDEO_DIR,
    size: { width: 1080, height: 1920 },
  },
});

const page = await context.newPage();

// Track exact beat start timestamps relative to video recording start
const videoStartEpoch = Date.now();
const beatEvents = [];

await page.exposeFunction('__recordBeatStart', (beatId) => {
  const offsetMs = Math.max(0, Date.now() - videoStartEpoch);
  beatEvents.push({ beatId, offsetMs });
  console.log(`   [REC] ${beatId} @ ${(offsetMs / 1000).toFixed(2)}s`);
});

await page.goto('http://localhost:8769/index.html', { waitUntil: 'networkidle' });

// Make 9:16 stage fill 100% of 1080x1920 viewport cleanly (no desktop bezel/inspector)
await page.addStyleTag({
  content: `
    body { margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: #060c1a !important; }
    main > *:not(#stageOuter) { display: none !important; }
    #stageOuter { position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100vh !important; margin: 0 !important; padding: 0 !important; }
    #phoneBezel { width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; padding: 0 !important; border: none !important; border-radius: 0 !important; box-shadow: none !important; }
    #viewportContainer { width: 100% !important; height: 100% !important; border-radius: 0 !important; }
  `,
});

// Trigger resize so Three.js & HUD canvases match 1080x1920
await page.evaluate(() => {
  window.dispatchEvent(new Event('resize'));
});

// Wait for Beat 1 pre-load
await page.waitForFunction(() => {
  const t = document.getElementById('bigPlayText')?.textContent || '';
  return t.includes('INSTANT SOUND READY') || t.includes('PLAY 3D COMMERCIAL');
}, { timeout: 30000 });

// Observe pauseStateLabel ("Speaking (...)") + inspectorMeta ("BEAT 01 / 24") for exact audio start timestamps
await page.evaluate(() => {
  let lastBeat = '';
  const check = () => {
    const lbl = document.getElementById('pauseStateLabel')?.textContent || '';
    if (!lbl.startsWith('Speaking (')) return;
    const meta = document.getElementById('inspectorMeta')?.textContent || '';
    const m = meta.match(/(\d+)\s*\/\s*24/);
    if (m) {
      const id = 'b' + m[1].padStart(2, '0');
      if (id !== lastBeat) {
        lastBeat = id;
        window.__recordBeatStart(id);
      }
    }
  };
  const obs = new MutationObserver(check);
  const lblEl = document.getElementById('pauseStateLabel');
  if (lblEl) obs.observe(lblEl, { childList: true, characterData: true, subtree: true });
});

console.log('2. Starting playback and recording all 24 beats...');
await page.evaluate(() => {
  const btn = document.getElementById('bigPlayBtn');
  if (btn) btn.click();
});

// Wait until all 24 beats finish ("Complete • Replay anytime")
await page.waitForFunction(() => {
  const lbl = document.getElementById('pauseStateLabel')?.textContent || '';
  return lbl.includes('Complete');
}, null, { timeout: 300000 });

// Hold final frame for 1.2s
await page.waitForTimeout(1200);

const videoPath = await page.video().path();
await context.close();
await browser.close();

console.log(`3. Raw video recorded: ${videoPath}`);
console.log(`   Captured ${beatEvents.length} beat timestamps. Muxing with FFmpeg...`);

// Build FFmpeg command to mix all recorded beat MP3s at their exact adelay timestamps
const args = ['-y', '-i', videoPath];
for (const ev of beatEvents) {
  args.push('-i', path.join(__dirname, 'public', 'voiceover', `${ev.beatId}.mp3`));
}

const filterParts = [];
const mixLabels = [];
beatEvents.forEach((ev, idx) => {
  const inputIdx = idx + 1;
  const delay = Math.round(ev.offsetMs);
  filterParts.push(`[${inputIdx}:a]adelay=${delay}|${delay},volume=1.15[a${idx}]`);
  mixLabels.push(`[a${idx}]`);
});
filterParts.push(`${mixLabels.join('')}amix=inputs=${beatEvents.length}:normalize=0:dropout_transition=0[aout]`);

args.push(
  '-filter_complex', filterParts.join(';'),
  '-map', '0:v:0',
  '-map', '[aout]',
  '-c:v', 'libx264',
  '-pix_fmt', 'yuv420p',
  '-crf', '18',
  '-preset', 'medium',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-movflags', '+faststart',
  '-shortest',
  FINAL_MP4
);

execFileSync(ffmpegPath, args, { stdio: 'inherit' });
fs.rmSync(TEMP_VIDEO_DIR, { recursive: true, force: true });

console.log(`\nSUCCESS! Final MP4 exported to:\n${FINAL_MP4}`);
