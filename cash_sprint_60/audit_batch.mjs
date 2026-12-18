import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const XLSX = require('../zenvq-scripting-email-collection/node_modules/xlsx');

const TRACKER_PATH = path.resolve('./cash_sprint_60/tracker.csv');
const EXCEL_PATH = path.resolve('./zenvq-scripting-email-collection/backup/latest_leads_backup.xlsx');
const OUTPUT_PATH = path.resolve('./cash_sprint_60/today_targets.json');

const PROOF_DOMAINS = new Set([
  'tenmokus.com',
  'essentiallyoilsandmore.com',
  'davilajewelsau.com',
  'nudaehealth.com',
  'powerbands.com.au',
  'biovermiculite.com'
]);

function loadTrackedUrls() {
  if (!fs.existsSync(TRACKER_PATH)) return new Set();
  const lines = fs.readFileSync(TRACKER_PATH, 'utf8').split(/\r?\n/).filter(Boolean);
  const urls = new Set();
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',');
    if (cols[1]) urls.add(cols[1].trim().toLowerCase());
  }
  return urls;
}

function getDomain(url) {
  try {
    return new URL(url.startsWith('http') ? url : `https://${url}`).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return '';
  }
}

async function checkMobileSpeed(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  const psiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&category=performance`;

  try {
    const res = await fetch(psiUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      const score = Math.round((data?.lighthouseResult?.categories?.performance?.score ?? 0) * 100);
      const lcpMs = data?.lighthouseResult?.audits?.['largest-contentful-paint']?.numericValue;
      const loadSec = lcpMs ? Number((lcpMs / 1000).toFixed(1)) : null;
      const audits = data?.lighthouseResult?.audits || {};
      let issue = 'heavy page assets slowing down phones';
      if ((audits['uses-optimized-images']?.score ?? 1) < 0.9 || (audits['modern-image-formats']?.score ?? 1) < 0.9) {
        issue = 'heavy product images slowing down phones';
      } else if ((audits['render-blocking-resources']?.score ?? 1) < 0.9) {
        issue = 'unoptimized scripts blocking mobile page load';
      } else if (loadSec && loadSec >= 3.8) {
        issue = `mobile homepage takes ${loadSec} seconds to load`;
      }
      if (loadSec !== null) {
        return { mobile_score: score, load_sec: loadSec, main_issue: issue, source: 'psi' };
      }
    }
  } catch {
    clearTimeout(timer);
  }

  // Lightweight HTTP fallback (10s timeout)
  const c2 = new AbortController();
  const t2 = setTimeout(() => c2.abort(), 10000);
  const start = Date.now();
  try {
    const res = await fetch(url, {
      signal: c2.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15' }
    });
    const text = await res.text();
    clearTimeout(t2);
    const elapsedSec = Number(((Date.now() - start) / 1000).toFixed(1));
    const kb = Math.round(Buffer.byteLength(text, 'utf8') / 1024);
    const estMobileSec = Number((elapsedSec * 2.2 + (kb > 250 ? 1.5 : 0.6)).toFixed(1));
    const estScore = Math.max(15, Math.min(90, Math.round(100 - estMobileSec * 10)));
    const issue = kb > 250 ? 'heavy page code and images slowing down phones' : `mobile homepage takes ${estMobileSec} seconds to load`;
    return { mobile_score: estScore, load_sec: estMobileSec, main_issue: issue, source: 'http' };
  } catch {
    clearTimeout(t2);
    return null;
  }
}

async function main() {
  const tracked = loadTrackedUrls();
  const wb = XLSX.readFile(EXCEL_PATH);
  const ws = wb.Sheets['🛒 Shopify_Plus_Headless_New'];
  const rows = XLSX.utils.sheet_to_json(ws);

  const candidates = [];
  for (const r of rows) {
    const url = String(r.Live_Website_URL || '').trim();
    const email = String(r.Verified_Primary_Email || '').trim();
    const storeName = String(r.Company_Brand_Name || '').trim();
    if (!url || !email || !email.includes('@') || !storeName) continue;
    const normUrl = url.toLowerCase();
    const domain = getDomain(url);
    if (!domain || PROOF_DOMAINS.has(domain) || tracked.has(normUrl)) continue;

    const dm = String(r['Decision_Maker & Role'] || '').split('(')[0].trim();
    const firstName = dm && !dm.toLowerCase().includes('decision maker') ? dm.split(' ')[0] : 'team';

    candidates.push({ store_name: storeName, url, email, first_name: firstName });
    if (candidates.length >= 25) break;
  }

  const targets = [];
  for (const lead of candidates) {
    const res = await checkMobileSpeed(lead.url);
    if (!res) continue;
    if (res.load_sec >= 3.8 || res.mobile_score <= 55) {
      targets.push({
        ...lead,
        mobile_score: res.mobile_score,
        load_sec: res.load_sec,
        main_issue: res.main_issue
      });
    }
  }

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(targets, null, 2));
  console.log(`Audited ${candidates.length} leads -> ${targets.length} slow targets saved to today_targets.json`);
}

main();
