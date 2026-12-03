import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { google } = require('D:/All coding installation tools/All My Main Project in real world/zenvq-scripting-email-collection/node_modules/googleapis');

const base = 'D:/All coding installation tools/All My Main Project in real world/zenvq-scripting-email-collection';
const cred = JSON.parse(fs.readFileSync(base + '/config/credentials/service-account.json', 'utf8'));
const auth = new google.auth.JWT({
  email: cred.client_email,
  key: cred.private_key,
  scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly']
});
const sheets = google.sheets({ version: 'v4', auth });

for (const tab of ['🛒 Shopify_Plus_Headless_New', '🌐 WordPress_Custom_Web_New']) {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: '1DTZIHaezjqg69wmaJh9UFhORhZU-hfsI4CrIIDZnxCk',
    range: `'${tab}'!A1:Q`
  });
  const rows = res.data.values || [];
  const unsent = [];
  const followUps = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const aiSent = r[1] === true || r[1] === 'TRUE';
    const manualSent = r[2] === true || r[2] === 'TRUE';
    const email = (r[6] || '').trim();
    const loc = (r[8] || '').toLowerCase();
    const web = (r[5] || '').toLowerCase();
    const status = r[16] || '';
    const isDubai = loc.includes('dubai') || loc.includes('uae') || loc.includes('emirates') || web.includes('.ae') || email.endsWith('.ae');
    if (!isDubai) continue;
    if (aiSent && status.includes('Follow Up in 3 Days') && !status.includes('Client Replied') && !status.includes('Declined') && !status.includes('Bounced')) {
      followUps.push({ row: i + 1, company: r[4], email, web: r[5], status });
    } else if (!aiSent && !manualSent && email.includes('@') && !/skipped|archived|bounced|declined|invalid/i.test(status)) {
      unsent.push({ row: i + 1, company: r[4], website: r[5], email, dm: r[7], loc: r[8], gap: r[11] });
    }
  }
  console.log(`\n=== ${tab} ===`);
  console.log(`Follow-ups pending: ${followUps.length} | Unsent fresh Dubai leads: ${unsent.length}`);
  console.log('Next unsent leads:', unsent.slice(0, 15));
  console.log('Due followUps sample:', followUps.slice(0, 10));
}
