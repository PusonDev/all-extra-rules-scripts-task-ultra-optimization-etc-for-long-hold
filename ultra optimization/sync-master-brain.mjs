/**
 * ZenVQ Unified Master Brain Sync Script
 * Keeps Antigravity, Google Drive, NotebookLM and Gemini Custom Gem
 * synchronized to the exact same Single Source of Truth document.
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MASTER_BRAIN_LOCAL = path.join(__dirname, 'ZENVQ_MASTER_BRAIN.md');
const GLOBAL_VAULT_COPY = 'C:\\All my stuff out from windows\\Ai Agents\\All data for antigravity\\config\\ZENVQ_MASTER_BRAIN.md';
const CONFIG_FILE = path.join(__dirname, 'config', 'master-brain-drive.json');

const DEFAULT_FOLDER_ID = '1GeHeoIt76O6CgiBFF36twD575y6Z8Tc9';

function sync() {
  if (!fs.existsSync(MASTER_BRAIN_LOCAL)) {
    console.error('❌ ZENVQ_MASTER_BRAIN.md not found!');
    process.exit(1);
  }

  // 1. Sync to Antigravity Global Vault
  try {
    fs.copyFileSync(MASTER_BRAIN_LOCAL, GLOBAL_VAULT_COPY);
    console.log('✅ Synced to Antigravity Global Vault:', GLOBAL_VAULT_COPY);
  } catch (err) {
    console.warn('⚠️ Failed to copy to Global Vault:', err.message);
  }

  // 2. Load Drive IDs
  let driveConfig = { folder_id: DEFAULT_FOLDER_ID, doc_id: '' };
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      driveConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    } catch {}
  }

  // 3. Upload or Update in Google Drive
  try {
    if (driveConfig.doc_id) {
      console.log(`🔄 Updating existing Google Doc (${driveConfig.doc_id})...`);
      const out = execSync(`gdrive mutate update "${driveConfig.doc_id}" "${MASTER_BRAIN_LOCAL}"`, { encoding: 'utf8' });
      console.log('✅ Google Drive Master Brain updated in-place:\n', out.trim());
    } else {
      console.log(`⬆️ Uploading new Google Doc into folder (${driveConfig.folder_id})...`);
      const out = execSync(
        `gdrive mutate upload "${MASTER_BRAIN_LOCAL}" --parent "${driveConfig.folder_id}" --mime-type "application/vnd.google-apps.document"`,
        { encoding: 'utf8' }
      );
      console.log(out.trim());
      const idMatch = out.match(/ID:\s*([a-zA-Z0-9_-]+)/);
      if (idMatch) {
        driveConfig.doc_id = idMatch[1];
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(driveConfig, null, 2), 'utf8');
        console.log(`✅ Saved Doc ID (${driveConfig.doc_id}) to config/master-brain-drive.json`);
      }
    }
  } catch (err) {
    console.error('❌ Google Drive sync failed:', err.stderr || err.message);
    process.exit(1);
  }
}

sync();
