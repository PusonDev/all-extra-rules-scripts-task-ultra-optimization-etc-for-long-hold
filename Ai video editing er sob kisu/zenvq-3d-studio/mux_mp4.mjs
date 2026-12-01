import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = 'C:\\Users\\BaBaPuson\\Videos\\Ai-Video-Editing-Heavy\\renders-exports';
const FINAL_MP4 = path.join(OUT_DIR, 'ZenVQ_9x16_3D_Commercial.mp4');
const WEBM_FILE = path.join(__dirname, '.tmp_rec', 'page@ea5a4e7a57b0d7fbcc658969897def5b.webm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const match = html.match(/const BEATS = (\[[\s\S]*?\n    \]);/);
const BEATS = new Function(`return ${match[1]};`)();

function getDurationSec(filePath) {
  const res = spawnSync(ffmpegPath, ['-i', filePath], { encoding: 'utf8' });
  const out = (res.stderr || '') + (res.stdout || '');
  const m = out.match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/);
  if (!m) return 0;
  return parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseFloat(m[3]);
}

const videoDur = getDurationSec(WEBM_FILE);
console.log(`Video duration: ${videoDur.toFixed(2)}s`);

let totalAudioSec = 0;
const durations = BEATS.map((b) => {
  const mp3 = path.join(__dirname, 'public', 'voiceover', `${b.id}.mp3`);
  const d = getDurationSec(mp3);
  totalAudioSec += d + (b.pauseMs || 500) / 1000;
  return d;
});
console.log(`Total 24-beat audio + pauses: ${totalAudioSec.toFixed(2)}s`);

// Tail hold after last beat was 1.2s; align start offset to match exact video end
const startOffsetMs = Math.max(0, Math.round((videoDur - 1.2 - totalAudioSec) * 1000));
console.log(`Computed Beat 1 start offset: ${startOffsetMs}ms`);

const args = ['-y', '-i', WEBM_FILE];
const filterParts = [];
const mixLabels = [];
let cursorMs = startOffsetMs;

BEATS.forEach((b, idx) => {
  const mp3 = path.join(__dirname, 'public', 'voiceover', `${b.id}.mp3`);
  args.push('-i', mp3);
  const inputIdx = idx + 1;
  filterParts.push(`[${inputIdx}:a]adelay=${cursorMs}|${cursorMs},volume=1.15[a${idx}]`);
  mixLabels.push(`[a${idx}]`);
  cursorMs += Math.round((durations[idx] + (b.pauseMs || 500) / 1000) * 1000);
});

filterParts.push(`${mixLabels.join('')}amix=inputs=${BEATS.length}:normalize=0:dropout_transition=0[aout]`);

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

console.log('Encoding final 1080x1920 MP4 with H.264 + AAC...');
execFileSync(ffmpegPath, args, { stdio: 'inherit' });
fs.rmSync(path.join(__dirname, '.tmp_rec'), { recursive: true, force: true });

const stats = fs.statSync(FINAL_MP4);
console.log(`\nSUCCESS! Final MP4: ${FINAL_MP4} (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`);
