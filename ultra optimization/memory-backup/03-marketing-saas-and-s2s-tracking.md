# 4. Student / Employee Marketing Team, Niche SaaS Affiliate & Live S2S Tracking

## A. Simple FB Ads Messenger Hunting (Agency & SaaS Outreach)
- **Lead Sourcing:** Do not wait for ads in personal feeds. Use **Meta Ad Library** (`facebook.com/ads/library`) filtered by country (Bangladesh, UAE, UK, US) and keywords (`Dental`, `Clinic`, `Restaurant`, `Boutique`, etc.) to pull pages actively spending on ads.
- **Safe Messaging Limits:** Max **20-25 messages/day** per student account, **3-5 minute gap** between messages, personalize the first line with the page name to avoid 24-hour Messenger blocks or spam reports.
- **High-Reply Message Pattern:** Never ask "Do you need a website/app?" Most inboxes are managed by moderators. Lead with a specific business pain point (lost customers waiting for manual replies), offer a **1-minute live demo link** and ask the moderator to forward it to the owner.

## B. Niche SaaS + Internal Employee Affiliate System
- **Why:** Zero third-party network ban risk, recurring income and much easier for students to sell than high-ticket custom builds.
- **Niche Ranking (Pick ONE first, never build for all at once):**
  1. **Dental / Aesthetic Clinics (9.5/10):** Auto appointment booking + WhatsApp reminders + patient follow-up. High budgets (Dhaka & Dubai), lower SaaS competition.
  2. **F-Commerce / FB Ad Sellers (9/10):** 1-page fast order funnel + Pathao/Steadfast auto-entry + fake order checker. Highest volume, direct match for FB ad hunting, higher local competition.
  3. **Restaurants / Cafes (5/10):** Low margins, price-sensitive; skip for now.
- **Lean Execution:** Build a clickable **3-4 day live demo** first (not a 3-month full SaaS) and start hunting immediately.
- **Simple Tracking & Dual-Cash Commission:**
  - Add a `ref_code` column in the user table (`yourapp.com/?ref=studentid`) or assign coupon codes.
  - **SaaS Commission:** 40% upfront (setup + 1st month) + 10% monthly recurring while active.
  - **Custom Agency Upsell:** If a prospect wants a custom website/app, upsell ZenVQ agency build and pay the student 20% commission.

## C. Assembly-Line Student Team Model (International Shopify Outreach)
- **Recruit & Filter:** Start with **5-8 serious university students** filtered via a mandatory Google Form test task (find 3 US/UK Shopify stores with mobile load >= 4s + founder email/LinkedIn). Remove anyone inactive for 3 consecutive days.
- **3 Roles:**
  1. *Lead Researcher & Auditor:* 25-30 slow Shopify stores/day (mobile load >= 4s), log 1 visible issue + founder contact in Google Sheets.
  2. *Outreach & Setter:* 20-25 emails + 10 LinkedIn DMs/day using locked templates from secondary domains (`rafi@tryzenvq.com`). Goal: get `"Yes, send the video"` or book a 15-min call. Never negotiate price.
  3. *Content Clipper (Optional):* Repurpose blurred 2-min Loom audits into 45s YouTube Shorts & LinkedIn posts.
- **Commission on $450 Deal:** 20% ($90) solo, or 5% Researcher + 15% Setter. Pay 50% via bKash/Nagad within 24 hours of client upfront payment, remaining 50% on final payment.
- **Tracking & Promotion:** Google Sheet rule: *"No Sheet Entry = No Commission."* Unique Cal.com links (`cal.com/zenvq/audit?source=name`). 3 closed deals -> promote to **Team Lead** with 5% override commission on their sub-team.

## D. Private Sub-Affiliate Network (S2S Postback Live Tracking)
- **Why S2S Postback:** Browser cookies fail due to ad blockers and iOS privacy. Use **Unique Click ID + Server-to-Server (S2S) Postback** for 100% accuracy across team members (A, B, C, D).
- **5-Step Architecture:**
  1. Generate unique tracking link on separate tracking domain: `go.trackdomain.com/offer_01?aff=A`
  2. On click, generate unique `click_id` (e.g., `clk_99482a`) and store `click_id`, `user_id`, `offer_id`, `ip_hash`, `ua`, `timestamp`.
  3. Redirect to affiliate network appending Sub-ID: `&sub1=clk_99482a`
  4. On conversion, network fires silent webhook: `https://go.trackdomain.com/postback?secret=TOKEN&cid={sub1}&payout={payout}&status={status}&tx={tx_id}`
  5. Match `cid` to student, deduct agency margin server-side (never show gross payout), update student's live dashboard (`Total Clicks`, `Unique Clicks`, `Pending Balance`, `Approved Balance`).
- **Lean Tech Stack (~$0/month):** **Cloudflare Workers + Cloudflare D1 (SQLite)** (<50ms redirects). 4 tables: `users`, `offers`, `clicks`, `conversions`.
- **Paid SaaS Alternatives ($50-$200+/mo):** Tracknow, Scaleo, OffersLook, Post Affiliate Pro.
- **4 Mandatory Accuracy & Fraud Rules:**
  1. `tx_id` as `UNIQUE` key (idempotency prevents double payouts).
  2. Secret token + IP whitelist on Postback endpoint.
  3. Auto-deduct balance on `rejected` / `refunded` postbacks.
  4. Strictly separate **Pending Balance** vs **Approved Balance**; only pay out after network funds clear (Net-15/Net-30). Auto-flag <10s click-to-conversion or repeat IPs.
- **Compatible Affiliate Networks:**
  - *Impact.com:* Best for SaaS/hosting/e-commerce (`subId1-3` + webhooks); register honestly as Agency/Sub-network.
  - *MyLead / AdCombo / ClickDealer:* Flexible global CPA/lead offers, full S2S Postback, BD-friendly.
  - *Digistore24 / ClickBank:* 30-75% digital product/event commissions (`sid`/`tid` + IPN/INS).
  - *MaxBounty:* High US/UK/CA CPA payouts (requires strict manager approval).
  - *OGAds / AdBlueMedia:* Easy starter offers for training.
  - *NEVER use Amazon Associates:* No postback, bans redirects & sub-affiliates.
- **Zero-Tolerance Team Policies:** Instant termination + forfeiture of all Pending Balance for VPN/fake leads, self-signups, bots or forced friend signups. Strictly ban Facebook group/comment link spamming.
