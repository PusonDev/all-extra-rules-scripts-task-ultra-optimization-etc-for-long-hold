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
const MEMORY_BACKUP_LOCAL = path.join(__dirname, 'memory-backup');
const GLOBAL_VAULT_COPY = 'C:\\All my stuff out from windows\\Ai Agents\\All data for antigravity\\config\\ZENVQ_MASTER_BRAIN.md';
const GLOBAL_MEMORY_BACKUP = 'C:\\All my stuff out from windows\\Ai Agents\\All data for antigravity\\memory-backup';
const D1_WORKER_DIR = 'D:\\All coding installation tools\\All My Main Project in real world\\zenvq-scripting-email-collection\\cloudflare-worker';
const CONFIG_FILE = path.join(__dirname, 'config', 'master-brain-drive.json');

const DEFAULT_FOLDER_ID = '1GeHeoIt76O6CgiBFF36twD575y6Z8Tc9';

function sqlLiteral(str) {
  return "'" + String(str).replace(/\0/g, '').replace(/'/g, "''") + "'";
}

function sync() {
  if (!fs.existsSync(MASTER_BRAIN_LOCAL)) {
    console.error('❌ ZENVQ_MASTER_BRAIN.md not found!');
    process.exit(1);
  }

  // 1. Sync to Antigravity Global Vault (ZENVQ_MASTER_BRAIN.md + memory-backup/)
  try {
    fs.copyFileSync(MASTER_BRAIN_LOCAL, GLOBAL_VAULT_COPY);
    console.log('✅ Synced to Antigravity Global Vault:', GLOBAL_VAULT_COPY);
    if (fs.existsSync(MEMORY_BACKUP_LOCAL)) {
      if (!fs.existsSync(GLOBAL_MEMORY_BACKUP)) fs.mkdirSync(GLOBAL_MEMORY_BACKUP, { recursive: true });
      for (const f of fs.readdirSync(MEMORY_BACKUP_LOCAL)) {
        if (f.endsWith('.md')) {
          fs.copyFileSync(path.join(MEMORY_BACKUP_LOCAL, f), path.join(GLOBAL_MEMORY_BACKUP, f));
        }
      }
      console.log('✅ Synced modular memory-backup/ to Antigravity Global Vault:', GLOBAL_MEMORY_BACKUP);
    }
  } catch (err) {
    console.warn('⚠️ Failed to copy to Global Vault:', err.message);
  }

  // 2. Sync Snapshot to Private Cloudflare D1 Vault (zenvq-leads-db -> master_brain_vault, chunked <45KB per SQL statement)
  try {
    const content = fs.readFileSync(MASTER_BRAIN_LOCAL, 'utf8');
    const tmpSql = path.join(__dirname, 'config', '.tmp_vault_sync.sql');
    const stmts = [
      `CREATE TABLE IF NOT EXISTS master_brain_vault (id TEXT PRIMARY KEY, updated_at TEXT, size_bytes INTEGER, content_md TEXT);`,
      `DELETE FROM master_brain_vault;`
    ];
    if (fs.existsSync(MEMORY_BACKUP_LOCAL)) {
      for (const f of fs.readdirSync(MEMORY_BACKUP_LOCAL)) {
        if (!f.endsWith('.md')) continue;
        const fText = fs.readFileSync(path.join(MEMORY_BACKUP_LOCAL, f), 'utf8').slice(0, 45000);
        const modValues = [
          sqlLiteral('module:' + f),
          "datetime('now')",
          Buffer.byteLength(fText, 'utf8'),
          sqlLiteral(fText)
        ].join(', ');
        stmts.push('INSERT OR REPLACE INTO master_brain_vault (id, updated_at, size_bytes, content_md) VALUES (' + modValues + ');');
      }
    }
    const CHUNK = 40000;
    for (let i = 0, part = 1; i < content.length; i += CHUNK, part++) {
      const slice = content.slice(i, i + CHUNK);
      const partValues = [
        sqlLiteral('master_brain_part_' + part),
        "datetime('now')",
        Buffer.byteLength(slice, 'utf8'),
        sqlLiteral(slice)
      ].join(', ');
      stmts.push('INSERT OR REPLACE INTO master_brain_vault (id, updated_at, size_bytes, content_md) VALUES (' + partValues + ');');
    }
    fs.writeFileSync(tmpSql, stmts.join('\n'), 'utf8');
    execSync(`npx --no-install wrangler d1 execute zenvq-leads-db --remote --file "${tmpSql}"`, {
      cwd: D1_WORKER_DIR,
      encoding: 'utf8',
      stdio: 'pipe'
    });
    fs.unlinkSync(tmpSql);
    console.log(`✅ Private Cloudflare D1 Vault synced (${stmts.length - 2} records in zenvq-leads-db -> master_brain_vault).`);
  } catch (err) {
    console.warn('⚠️ Cloudflare D1 vault sync skipped/warning:', err.message);
  }

  // 3. Load Drive IDs
  let driveConfig = { folder_id: DEFAULT_FOLDER_ID, doc_id: '' };
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      driveConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    } catch {}
  }

  // 4. Upload or Update in Google Drive (onlyfordigitalwork@gmail.com)
  try {
    if (driveConfig.doc_id) {
      console.log(`🔄 Updating existing Google Doc (${driveConfig.doc_id})...`);
      const safeDocId = String(driveConfig.doc_id).replace(/[^a-zA-Z0-9_-]/g, '');
      const updateCmd = ['gdrive', 'mutate', 'update', '"' + safeDocId + '"', '"' + MASTER_BRAIN_LOCAL + '"'].join(' ');
      const out = execSync(updateCmd, { encoding: 'utf8', stdio: 'pipe' });
      console.log('✅ Google Drive Master Brain updated in-place:\n', out.trim());
    } else {
      console.log(`⬆️ Uploading new Google Doc into folder (${driveConfig.folder_id})...`);
      const out = execSync(
        `gdrive mutate upload "${MASTER_BRAIN_LOCAL}" --parent "${driveConfig.folder_id}" --mime-type "application/vnd.google-apps.document"`,
        { encoding: 'utf8', stdio: 'pipe' }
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
    console.warn('⚠️ Google Drive sync requires active gdrive OAuth session (reconnect after restoring onlyfordigitalwork@gmail.com):', err.stderr || err.message);
  }
}

sync();
