import fs from 'fs';
import path from 'path';

const TARGETS_FILE = path.join(process.cwd(), 'scripts', 'valid-dubai-targets.json');
const EMAIL_REPO = 'D:/All coding installation tools/All My Main Project in real world/zenvq-scripting-email-collection';
const QUEUE_JSON = path.join(EMAIL_REPO, 'data', 'pre-drafted-7day-queue.json');
const SQL_FILE = path.join(EMAIL_REPO, 'cloudflare-worker', 'seed-7day-queue.sql');

const { validUnsent, validFollowUps } = JSON.parse(fs.readFileSync(TARGETS_FILE, 'utf8'));

function cleanCompanyName(raw, email) {
  if (!raw || /^(shop|com|buy new and pre|digital marketing.*|web design.*|food packaging.*|luxury wellness.*|luxury italian.*|aesthetic & medical.*|codazon home page)$/i.test(raw.trim())) {
    const dom = (email.split('@')[1] || 'your business').split('.')[0];
    return dom.charAt(0).toUpperCase() + dom.slice(1);
  }
  return raw.replace(/\s+/g, ' ').trim();
}

function sqlEscape(str) {
  return "'" + String(str).replace(/\0/g, '').replace(/'/g, "''") + "'";
}

function stripOxford(str) {
  return String(str).replace(/,\s+and\s+/g, ' and ').replace(/,\s+&\s+/g, ' & ');
}

function craftFreshEmail(lead) {
  const company = cleanCompanyName(lead.company, lead.email);
  const city = /abu dhabi/i.test(lead.loc || '') ? 'Abu Dhabi' : 'Dubai';
  const cityAr = city === 'Abu Dhabi' ? 'أبوظبي' : 'دبي';

  const subject = `هل يفقد موقع ${company} عملاء دوليين؟ | Is ${company} losing international clients?`;
  const bodyText = `مرحباً فريق ${company}،

تصفحت موقعكم (${lead.website || company}) ولاحظت أنه لا يدعم الترجمة الفورية الحية لعدة لغات، مما قد يفقدكم الكثير من العملاء الدوليين والمقيمين في ${cityAr}.
نحن في ZenVQ نوفر واجهة برمجة ترجمة فورية (Live Translation API) مع دعم فني كامل لتشغيلها على موقعكم بسلاسة وبدون أي بطء.
بهذا يتمكن كل زائر دولي من تصفح خدماتكم ومنتجاتكم بلغته الأم فوراً وزيادة المبيعات والاستفسارات المباشرة.
هل تودون مشاهدة تجربة حية سريعة في 20 ثانية لموقع ${company} بالترجمة الفورية؟ (بدون أي التزام).

مع خالص التحية،
بوسون | Puson
مؤسس ZenVQ | واتساب: +8801629944975 | الأعمال: https://puson.zenvq.com?lang=ar

---
Hi ${company} team,

I browsed your website (${lead.website || company}) and noticed it does not support instant live multi-language translation, which can cause you to lose international clients and expat buyers in ${city}.
At ZenVQ, we provide a Live Translation API along with full technical support to integrate and run it smoothly on your website with zero slowdown.
This lets every international visitor browse your products and services in their native language instantly and increases direct sales and inquiries.
Would you like to see a quick 20-second live demo of ${company} running instant translation? (Zero commitment).

Best regards,
Puson
Founder, ZenVQ | WhatsApp: +8801629944975 | Portfolio: https://puson.zenvq.com?lang=ar`;

  return {
    email: lead.email.toLowerCase(),
    is_followup: 0,
    company,
    subject: stripOxford(subject),
    body_text: stripOxford(bodyText)
  };
}

function craftFollowUpEmail(lead) {
  const company = cleanCompanyName(lead.company, lead.email);
  const subject = `متابعة: زيادة عملاء ${company} الدوليين بالترجمة الفورية | Follow up: ${company} live translation`;
  const bodyText = `مرحباً فريق ${company}،

أتابع معكم باختصار بخصوص وصول العملاء الدوليين لموقع ${company} في الإمارات.
يمكننا ربط نظام الترجمة الفورية الحية (API) مع دعم فني كامل لفريقكم حتى لا يغادر أي عميل أجنبي الموقع بسبب اللغة.
هل ترحبون بعرض سريع مدته دقيقتين يوضح كيفية تفعيل ذلك؟

تحياتي،
بوسون | Puson — ZenVQ | واتساب: +8801629944975 | https://puson.zenvq.com?lang=ar

---
Hi ${company} team,

Following up briefly regarding reaching international clients on ${company}'s website in the UAE.
We can integrate our Live Translation API with full technical support for your team so no foreign buyer leaves your site because of language barriers.
Would you be open to a quick 2-minute overview showing how to activate this?

Regards,
Puson — ZenVQ | WhatsApp: +8801629944975 | https://puson.zenvq.com?lang=ar`;

  return {
    email: lead.email.toLowerCase(),
    is_followup: 1,
    company,
    subject: stripOxford(subject),
    body_text: stripOxford(bodyText)
  };
}

const SKIP_EMAILS = new Set(['info@sia.gov.ae', 'support@dfm.ae', 'authordaniellelori@gmail.com']);

const queue = [];
for (const l of validUnsent) {
  if (SKIP_EMAILS.has(l.email)) continue;
  queue.push(craftFreshEmail(l));
}
for (const f of validFollowUps) {
  if (SKIP_EMAILS.has(f.email)) continue;
  queue.push(craftFollowUpEmail(f));
}

fs.writeFileSync(QUEUE_JSON, JSON.stringify({ generated_at: new Date().toISOString(), count: queue.length, items: queue }, null, 2), 'utf8');

let sql = `-- 7-Day Pre-Drafted High-Conversion Email Queue & Student Credit Guard\n`;
sql += `CREATE TABLE IF NOT EXISTS pre_drafted_emails (email TEXT NOT NULL, is_followup INTEGER NOT NULL DEFAULT 0, company TEXT, subject TEXT NOT NULL, body_text TEXT NOT NULL, crafted_by TEXT DEFAULT 'Hydrogen-Medium-PreDraft', expires_at TEXT, used INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')), used_at TEXT, PRIMARY KEY (email, is_followup));\n`;
sql += `CREATE TABLE IF NOT EXISTS ai_budget_guard (id INTEGER PRIMARY KEY CHECK (id = 1), initial_credit_usd REAL DEFAULT 300.0, total_spent_usd REAL DEFAULT 0.0, safety_ceiling_usd REAL DEFAULT 280.0, expiration_cutoff TEXT DEFAULT '2027-01-17T11:59:59Z', calls_today INTEGER DEFAULT 0, max_daily_calls INTEGER DEFAULT 25, current_day TEXT, is_locked INTEGER DEFAULT 0, lock_reason TEXT, updated_at TEXT DEFAULT (datetime('now')));\n`;
sql += `INSERT OR IGNORE INTO ai_budget_guard (id, initial_credit_usd, total_spent_usd, safety_ceiling_usd, expiration_cutoff, calls_today, max_daily_calls, current_day, is_locked) VALUES (1, 300.0, 0.0, 280.0, '2027-01-17T11:59:59Z', 0, 25, date('now'), 0);\n`;

for (const item of queue) {
  const isFollowupFlag = Number(item.is_followup) ? 1 : 0;
  const values = [
    sqlEscape(item.email),
    isFollowupFlag,
    sqlEscape(item.company),
    sqlEscape(item.subject),
    sqlEscape(item.body_text),
    "'Hydrogen-Medium-PreDraft'",
    "datetime('now', '+10 days')",
    0
  ].join(', ');
  sql += 'INSERT OR REPLACE INTO pre_drafted_emails (email, is_followup, company, subject, body_text, crafted_by, expires_at, used) VALUES (' + values + ');\n';
}

fs.writeFileSync(SQL_FILE, sql, 'utf8');
console.log(`✅ Crafted ${queue.length} bespoke 7-day emails (${queue.filter(x => !x.is_followup).length} fresh + ${queue.filter(x => x.is_followup).length} follow-ups)!`);
console.log(`✅ Saved JSON: ${QUEUE_JSON}`);
console.log(`✅ Saved SQL: ${SQL_FILE}`);
