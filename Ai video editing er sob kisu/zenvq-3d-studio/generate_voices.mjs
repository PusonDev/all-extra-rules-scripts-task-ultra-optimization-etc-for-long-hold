import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

// Extract BEATS array from index.html
const match = html.match(/const BEATS = (\[[\s\S]*?\n    \]);/);
if (!match) {
  throw new Error('Could not find BEATS array in index.html');
}
const BEATS = new Function(`return ${match[1]};`)();

const VOICES = {
  alex:   'en-US-AndrewMultilingualNeural',
  oliver: 'en-GB-RyanNeural',
  tariq:  'en-US-GuyNeural',
  sam:    'en-US-SteffanNeural',
  leo:    'en-AU-WilliamNeural',
  zain:   'en-US-BrianMultilingualNeural',
};

function formatLineForNaturalSpeech(dialogue) {
  return dialogue
    .replace(/natures-intimacy\.zenvq\.com/gi, 'natures intimacy dot ZenVQ dot com')
    .replace(/agency\.zenvq\.com/gi, 'agency dot ZenVQ dot com')
    .replace(/suggests\.zenvq\.com/gi, 'suggests dot ZenVQ dot com')
    .replace(/tools\.zenvq\.com/gi, 'tools dot ZenVQ dot com')
    .replace(/templates\.zenvq\.com/gi, 'templates dot ZenVQ dot com')
    .replace(/ruqyah\.zenvq\.com/gi, 'ruqyah dot ZenVQ dot com')
    .replace(/puson\.zenvq\.com/gi, 'puson dot ZenVQ dot com')
    .replace(/zenvq\.com\/contact/gi, 'ZenVQ dot com slash contact')
    .replace(/zenvq\.com/gi, 'ZenVQ dot com')
    .replace(/Md\./g, 'Mohammad');
}

const outDir = path.join(__dirname, 'public', 'voiceover');
fs.mkdirSync(outDir, { recursive: true });

const voiceB64Map = {};

for (let i = 0; i < BEATS.length; i++) {
  const b = BEATS[i];
  const voiceName = VOICES[b.speaker] || VOICES.zain;
  const spoken = formatLineForNaturalSpeech(b.dialogue);
  process.stdout.write(`[${String(i + 1).padStart(2, '0')}/${BEATS.length}] ${b.id} (${b.speaker} -> ${voiceName})... `);

  const mp3Path = path.join(outDir, `${b.id}.mp3`);
  let buf = null;
  if (fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 500) {
    buf = fs.readFileSync(mp3Path);
    voiceB64Map[b.id] = buf.toString('base64');
    console.log(`cached (${Math.round(buf.length / 1024)} KB)`);
    continue;
  }

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(spoken, { rate: '+0%', pitch: '+0Hz' });
      buf = await new Promise((resolve, reject) => {
        const chunks = [];
        audioStream.on('data', (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
        audioStream.on('error', reject);
        audioStream.on('end', () => resolve(Buffer.concat(chunks)));
      });
      if (buf.length > 500) break;
    } catch (e) {
      if (attempt === 4) throw e;
      await new Promise((r) => setTimeout(r, 900 * attempt));
    }
  }

  fs.writeFileSync(mp3Path, buf);
  voiceB64Map[b.id] = buf.toString('base64');
  console.log(`${Math.round(buf.length / 1024)} KB`);
  await new Promise((r) => setTimeout(r, 350));
}

fs.writeFileSync(
  path.join(outDir, 'voices_data.js'),
  `window.ZENVQ_VOICE_B64 = ${JSON.stringify(voiceB64Map)};\n`,
  'utf8'
);
console.log('ALL 24 VOICES GENERATED & SAVED TO voices_data.js!');
