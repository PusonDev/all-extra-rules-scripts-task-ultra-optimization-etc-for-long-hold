# 🛡️ PERMANENT GLOBAL LAW: ZENVQ COLD EMAIL DELIVERABILITY & ANTI-BAN PROTOCOL

This document defines the **STRICT OPERATING PROTOCOL** for all cold email outreach, automated lead nurturing, and domain deliverability across ZenVQ and all affiliated platforms.

---

## 1. ABSOLUTE PROHIBITION ON PRIMARY DOMAIN & PERSONAL GMAIL
- **NEVER** send bulk or automated cold outreach from personal `@gmail.com` accounts (leads to instant Google suspension).
- **NEVER** send cold outreach from the primary agency domain (`zenvq.com`, `agency.zenvq.com`) to protect root domain reputation and ensure legitimate client/transactional emails never hit spam.

---

## 2. SECONDARY DOMAIN ARCHITECTURE & 301 REDIRECTION
- All outbound outreach campaigns must strictly use dedicated secondary satellite domains (e.g., `zenvqagency.com`, `getzenvq.com`, `zenvqhq.com`, `zenvqgrowth.com`).
- Every secondary domain must configure a permanent **301 HTTP redirect** to the primary agency portal (`https://agency.zenvq.com` or `https://zenvq.com`).

---

## 3. MANDATORY TECHNICAL AUTHENTICATION TRINITY
Before a single cold email is dispatched, each sending domain must pass 100% DNS verification:
1. **SPF (Sender Policy Framework):** Authorize only specific Google Workspace / sending servers.
2. **DKIM (DomainKeys Identified Mail):** 2048-bit cryptographic signature.
3. **DMARC (Domain-based Message Authentication):** Strict alignment policy (`v=DMARC1; p=none; sp=none; rua=mailto:...`).
4. **Custom Tracking Domain:** CNAME branded tracking domain with SSL enabled.

---

## 4. MANDATORY 14-DAY AUTOMATED WARMUP
- Fresh mailboxes must undergo a minimum of **14 consecutive days of automated warmup** (via Instantly.ai, Smartlead.ai, or Warmup Inbox) prior to cold sending.
- Never manually blast emails from a cold inbox. Ramp up gradually (Day 1: 5 sends, Day 2: 10 sends, Day 14+: 25 sends).

---

## 5. STRICT DAILY SENDING VOLUME LIMITS (25-30 RULE)
- **Hard Cap:** Maximum **25 to 30 cold emails per day per inbox**.
- To scale outreach across 400+ leads, distribute across multiple inboxes (e.g., 4 inboxes = 100 emails/day total).
- Maintain randomized 2 to 5-minute spacing between successive emails.

---

## 6. ANTI-SPAM COMPLIANCE & POLITE OPT-OUT FOOTER
- **Spam Complaint Threshold:** Must remain strictly below **0.1%** (never exceed 0.3%).
- **Mandatory Opt-Out Line:** Every cold email must conclude with an unambiguous, polite opt-out option:
  > *"P.S. If you are not the right person for this, please let me know and I won't follow up again."*

---

## 7. ISLAMIC ETHICS & TRUTHFUL BUSINESS OUTREACH
- **Zero Deception:** No fake urgency countdowns, false "Re:" thread headers, or misleading subject lines.
- **Truthful Capabilities:** All claims must reflect verified ZenVQ deliverables and engineering standards.
