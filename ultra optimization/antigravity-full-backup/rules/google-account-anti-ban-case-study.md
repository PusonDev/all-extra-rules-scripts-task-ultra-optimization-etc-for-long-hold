# 🛡️ PERMANENT CASE STUDY & ANTI-BAN LAW: GOOGLE ACCOUNT, AI SUBSCRIPTION & OUTREACH ISOLATION

**Applies To:** All AI Agents, Subagents, Sidecars, Cloudflare Workers and Local Automation Scripts  
**Last Verified Forensic Audit:** December 9, 2026  

---

## 1. FORENSIC CASE STUDY: WHY `onlyfordigitalwork@gmail.com` LOST SUBSCRIPTIONS TWICE

### Incident Timeline (Verified via Primary Google Emails & Logs)
1. **Oct 20, 2026 (`Google Payments`):** Google denied two Google Cloud signups (`"We're reviewing your information to further protect your account"`).
2. **Oct 30, 2026 (`Google Cloud Startups`):** Application for `$2,000` startup credits declined (`consultancy/agency` classification).
3. **Nov 16 – Dec 9, 2026 (`Cloudflare Worker + WARP + OAuth Churn`):**
   - `zenvq-leads-crawler` Cloudflare Worker logged into `imap.gmail.com:993` every 3 minutes (**480 datacenter logins/day** from Singapore/global Cloudflare IPs) using `onlyfordigitalwork@gmail.com` + App Password (`ZenVQ Outreach 2`).
   - The Worker also sent up to **25 cold B2B outreach emails/day** from the consumer `@gmail.com` address, generating bounce (`mailer-daemon`) and Office 365 rejection notices.
   - Windows PC ran **Cloudflare WARP (`colo=SIN`) 24/7** whose shared exit IP (`ipinfo.io` returned `429 Rate limit hit`) masked Bangladesh residential logins as Singapore proxy traffic.
   - Rapid multi-app sign-ins (`TikTok`, `Instagram`, `X`, `Substack`, `Reddit`, new `Windows` & `Vivo iQOO Z9x 5G` alerts) hit the same account within days.
4. **Dec 2–3, 2026 (`UID 179` & `UID 181` Found Hidden in `[Gmail]/Trash`):**
   - Google sent **"Your Google AI Pro (5 TB) plan provided by Jio has ended"** (Dec 2) and **"Important update regarding your Google AI Pro trial: canceled due to suspicious activity"** (Dec 3).
   - **Critical Bug Discovered:** [`inbound-monitor.js`](file:///d:/All%20coding%20installation%20tools/All%20My%20Main%20Project%20in%20real%20world/zenvq-scripting-email-collection/cloudflare-worker/src/inbound-monitor.js) matched `/google\.com|googlemail\.com/i` and `security alert|verify your email`, silently moving Google's own cancellation & security warnings into **`[Gmail]/Trash`** within 3 minutes so the owner never saw them!
5. **Dec 4, 2026 (`Family Group`): `onlyfordigitalwork@gmail.com` joined `madas3709@gmail.com` Google One Family Group.**
   - Joining a shared/promo Family plan with a flagged account across mismatched IP locations (`Bangladesh ISP + Singapore WARP + Cloudflare Worker datacenter`) causes Google Family/One entitlement suspension across the slot or manager account.

---

## 2. PERMANENT ANTI-BAN ARCHITECTURE (MANDATORY FOR ALL BOTS & SCRIPTS)

### Rule 1: Strict 4-Tier Account Separation (Zero Overlap)
1. **Tier A — Paid AI & Antigravity Identity:** Dedicated clean Google account used ONLY on normal residential IP for Antigravity, Gemini AI Pro and Google One. **NEVER** link Cloudflare Worker SMTP/IMAP, App Passwords, cold outreach or promo/foreign-carrier loopholes (`Jio`) to this ID.
2. **Tier B — Cold Email Outreach Identity (`SMTP/IMAP`):** Strictly use secondary domain Google Workspace/Zoho/Resend inboxes (e.g., `outreach@zenvqagency.com` or `getzenvq.com`) with SPF, DKIM, DMARC and 14-day warmup — NEVER personal `@gmail.com` and NEVER primary brand/Cloudflare owner accounts (`onlyfordigitalwork@gmail.com` or `wahidur757@gmail.com`).
3. **Tier C — Infrastructure Owner Identity:** Cloudflare (`wrangler`), GitHub (`PusonDev`) and Service Accounts stay strictly isolated from cold email dispatch.
4. **Tier D — Local App/Social OAuth Logins:** Never link high-churn third-party OAuth apps (`TikTok`, `Instagram`, `Reddit`, `X`) onto the paid AI/Infrastructure owner account.

### Rule 2: Cloudflare WARP & Proxy Hygiene
- All Google endpoints (`google.com`, `*.google.com`, `googleapis.com`, `*.googleapis.com`, `gstatic.com`, `*.gstatic.com`, `googleusercontent.com`, `*.googleusercontent.com`, `antigravity.google`, `*.antigravity.google`, `accounts.google.com`, `one.google.com`, `myaccount.google.com`, `gemini.google.com`, `mail.google.com`, `drive.google.com`, `payments.google.com`, `families.google.com`) **MUST** stay excluded from Cloudflare WARP split-tunnel (`warp-cli tunnel host list`) so Google always sees the real Bangladesh residential ISP IP.

### Rule 3: Email Monitor Protection & IMAP Rate Control
- Inbound email listeners **MUST NEVER** delete or move `@google.com`, `@googlemail.com` (except `mailer-daemon`/`postmaster` bounces), security alerts, payment notices or subscription warnings into `[Gmail]/Trash`.
- Any critical Google/account alert (`suspicious`, `canceled`, `suspended`, `action required`, `security alert`, `family group`, `app password`) MUST remain in `INBOX` and push an immediate Telegram notification.
- Datacenter IMAP polling from Cloudflare Workers MUST be throttled (`>= 15 minutes` interval, <= 96 logins/day) rather than hammering `imap.gmail.com` every 3 minutes (480 logins/day).

### Rule 4: Pre-Flight Checklist for Every Bot Before Configuring Automation
Before any AI agent writes an email sender, cron job or OAuth automation:
1. Verify the target email is NOT the user's paid Gemini/Antigravity ID (`onlyfordigitalwork@gmail.com`, `wahidur757@gmail.com` or `forytenonly@gmail.com`) unless explicitly approved for read-only Sheets API (`service-account.json` preferred over personal OAuth).
2. Prefer **Google Cloud Service Account (`zenvq-lead-engine@...iam.gserviceaccount.com`)** over personal Gmail OAuth whenever accessing Google Sheets or Drive programmatically.
3. Keep `check-my-email-2k-usd` and other completed/rejected cron sidecars disabled in [`config.json`](file:///C:/Users/BaBaPuson/.gemini/config/config.json) so idle background sessions do not waste quota or trigger automated checks.
