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

const SKIP_PATTERN = /agency|webdesign|web-design|web\s*design|webdeveloper|web-developer|karmatech|redberries|intersmart|digital\s*marketing|seo\s*company|app\s*development|software\s*company|it\s*solutions|digital\s*agency|marketing\s*agency|creative\s*agency|design\s*agency|seo\s*agency|branding\s*agency|development\s*agency|software\s*agency|software\s*development|digital\s*studio|media\s*agency|dev\s*shop|recruitment|staffing|government\s*of\s*dubai|mediaoffice|nmc\.ae|hospital|newspaper|صحيفة|akhbrna|rent\s*a\s*car|car\s*rental|quicklease|blitzcar|real\s*estate|blissproperties|backlinks|nextbacklinks|realradio|anghami|hiredeveloper|thewebmakers|champxdigital|uaetechdubai|^hr@/i;

const validUnsent = [];
const validFollowUps = [];

for (const tab of ['🛒 Shopify_Plus_Headless_New', '🌐 WordPress_Custom_Web_New']) {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: '1DTZIHaezjqg69wmaJh9UFhORhZU-hfsI4CrIIDZnxCk',
    range: `'${tab}'!A1:Q`
  });
  const rows = res.data.values || [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const aiSent = r[1] === true || r[1] === 'TRUE';
    const manualSent = r[2] === true || r[2] === 'TRUE';
    const email = (r[6] || '').trim().toLowerCase();
    const loc = (r[8] || '');
    const web = (r[5] || '');
    const comp = (r[4] || '');
    const dm = (r[7] || '');
    const gap = (r[11] || '');
    const status = r[16] || '';
    const combined = `${comp} ${web} ${loc} ${email}`;
    const isDubai = /dubai|uae|emirates|\.ae/i.test(combined);
    if (!isDubai || !email.includes('@')) continue;
    if (SKIP_PATTERN.test(combined)) continue;

    if (aiSent && status.includes('Follow Up in 3 Days') && !status.includes('Client Replied') && !status.includes('Declined') && !status.includes('Bounced') && !status.includes('Follow-Up 1 Sent')) {
      validFollowUps.push({ row: i + 1, tab, company: comp, website: web, email, dm, loc, gap, status });
    } else if (!aiSent && !manualSent && !/skipped|archived|bounced|declined|invalid/i.test(status)) {
      validUnsent.push({ row: i + 1, tab, company: comp, website: web, email, dm, loc, gap });
    }
  }
}

fs.writeFileSync('scripts/valid-dubai-targets.json', JSON.stringify({ validUnsent, validFollowUps }, null, 2));
console.log(`Valid Unsent Fresh: ${validUnsent.length} | Valid Pending Follow-Ups: ${validFollowUps.length}`);
console.log('Fresh:', validUnsent.map(x => `${x.company} (${x.email})`));
console.log('FollowUps count:', validFollowUps.length, 'First 15:', validFollowUps.slice(0, 15).map(x => `${x.company} (${x.email})`));
