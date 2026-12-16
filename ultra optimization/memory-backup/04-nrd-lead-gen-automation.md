# 5. Newly Registered Domains (NRD) Lead Gen Automation

## 3-Step Pipeline
1. Capture daily newly registered domains (100k-200k/day globally).
2. Extract owner contact details (WHOIS/RDAP or website scraping).
3. Filter active businesses and run automated email/WhatsApp outreach.

## Free vs Paid Stack
- **Step 1 (Capture NRDs):**
  - *Free:* **ICANN CZDS** (official zone files; diff today vs yesterday for new `.com/.net`), **CertStream** (real-time SSL Certificate Transparency logs), **WhoisDS** (free daily CSV).
  - *Paid ($20-$100/mo):* **WhoisXML API**, **WhoisFreaks**, **NewlyRegisteredDomains** (filtered by country/keyword).
- **Step 2 (Contact Enrichment):**
  - *Free:* Python `whois`/RDAP queries + Playwright/Python scraper on `/contact` and footer.
  - *Paid:* **Apollo.io**, **Hunter.io**, **Clay** (verified founder emails + LinkedIn).
- **Step 3 (Automated Outreach):**
  - *Free:* Self-hosted **n8n** or Python SMTP (20-50 emails/day/inbox).
  - *Paid ($37+/mo):* **Instantly.ai** or **Smartlead** (multi-inbox warmup + high deliverability).

## Real-World Constraints & Winning Edge
- **80-90% WHOIS Privacy:** GoDaddy, Namecheap, Cloudflare redact personal data (`REDACTED FOR PRIVACY`); direct WHOIS only exposes 10-15%.
- **Day-1 Spam Flood:** Exposed new domains get hit by 20-50 agencies within 24 hours and instantly block them.
- **Smart Edge (7-14 Day Delay Filter):** Do NOT pitch on Day 1. Wait 7-14 days, then auto-check which domains configured business email (`MX` records) or put up a basic/incomplete site. Pitching active domains yields **5-10x higher reply rates**.
