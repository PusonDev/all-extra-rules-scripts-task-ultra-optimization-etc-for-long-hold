# 6. Google ID History, Account Isolation & Anti-Ban Law

> **Purpose:** Complete verified history of Google accounts, bans, suspensions and mandatory isolation rules so no future AI agent ever triggers a repeat ban.

---

## 1. Account Role & Isolation Matrix

| Account | Verified Role & Allowed Use | Strictly Prohibited Use |
| :--- | :--- | :--- |
| **`onlyfordigitalwork@gmail.com`** | Cloudflare Master Account (`zenvq.com`, Workers, Pages), Google Sheets (`gsheets` / Service Account), Google Drive (`master-brain-drive.json`), Website Feedback target | **NEVER** buy Gemini AI Pro, Google One or Antigravity paid plans here (flagged history); **NEVER** run cold email outreach from here (`OUTREACH_PAUSED=true`); **NEVER** join Jio/promo/unknown family groups |
| **`wahidur757@gmail.com`** | Personal & Backup Google ID, GitHub `PusonDev` email, daily executive HTML report recipient (`zenvq-all-site-guardian`) | **NEVER** use as cold outreach SMTP sender or high-churn OAuth login |
| **`forytenonly@gmail.com`** | Secondary Antigravity CLI test ID (observed Dec 2, 2026) | **NEVER** use for cold outreach or Cloudflare Worker IMAP loops |
| **Fresh Clean Residential ID (To Be Used for Paid AI)** | Paid Gemini Pro, Google One & Antigravity IDE/CLI on normal Bangladesh ISP IP | **ZERO** Cloudflare Workers, **ZERO** App Passwords, **ZERO** cold outreach, **ZERO** Jio/foreign promo trials, **ZERO** unknown family groups |
| **Warmed Secondary Domain (e.g., `rafi@tryzenvq.com`)** | Cold B2B outreach (SPF, DKIM, DMARC + 14-day warmup, max 25-30/day) | **NEVER** mix with personal Google One or Cloudflare owner ID |

---

## 2. Verified Incident Timeline (`onlyfordigitalwork@gmail.com`)

1. **Oct 20, 2026:** Google Payments denied two Google Cloud signup attempts (`"We're reviewing your information to further protect your account"`).
2. **Oct 30, 2026:** Google Cloud Startups declined `$2,000` credit application (consultancy/agency classification).
3. **Nov 16 – Dec 9, 2026:** `zenvq-leads-crawler` Worker hit `imap.gmail.com` every 3m (**480 datacenter logins/day**) + sent 25/day cold B2B emails from `@gmail.com` + `inbound-monitor.js` auto-trashed `@google.com` & `security alert` emails into `[Gmail]/Trash`. PC also ran Cloudflare WARP (`colo=SIN`, IP rate-limited `429` on `ipinfo.io`).
4. **Dec 2–3, 2026 (`UID 179` & `UID 181`):** Google canceled the **Jio 18-month AI Pro trial** explicitly `"due to suspicious activity"` (auto-trashed by worker).
5. **Dec 4 – Dec 10, 2026:** Joined `madas3709@gmail.com` Family Group (Dec 4), removed (Dec 9), joined `For Yt` Family Group (Dec 9–10).
6. **Dec 9, 2026 (Fixes Applied):** Patched `inbound-monitor.js` to preserve `@google.com` & alert Telegram, throttled IMAP polling to 15m (96/day), excluded 18 Google domains from Cloudflare WARP (`warp-cli tunnel host add`) and disabled stale `check-my-email-2k-usd` sidecar.
7. **Dec 15, 2026 (`UID 499`):** Google **disabled** `onlyfordigitalwork@gmail.com` (`"used in a way that violated Google's policies"`).
8. **Dec 16, 2026:** Paused automated cold outreach (`OUTREACH_PAUSED="true"` in `wrangler.jsonc`, live Worker `4fed4552-bdbe-4b6d-b035-1553cbce9b82`).

---

## 3. Mandatory Rules for All Future AI Sessions
1. **Never** enable or configure cold email sending from `onlyfordigitalwork@gmail.com`, `wahidur757@gmail.com` or `forytenonly@gmail.com`.
2. **Never** recommend buying Gemini/Antigravity subscriptions on `onlyfordigitalwork@gmail.com` even when outreach is paused.
3. **Never** auto-trash `@google.com`, billing, family or security alert emails.
4. Keep all 18 Google domains excluded from Cloudflare WARP split-tunnel.
5. Prefer Google Cloud Service Account JSON (`zenvq-lead-engine@...iam.gserviceaccount.com`) for Sheets automation.
