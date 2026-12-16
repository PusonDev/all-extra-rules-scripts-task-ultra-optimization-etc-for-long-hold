---
name: zenvq-ui-guardrails
description: Strict UI/UX, Aceternity Architecture, Content Optimization and Anti-Slop Engineering Law for the zenvq.com ecosystem (zenvq.com, agency.zenvq.com, tools.zenvq.com, suggests.zenvq.com).
trigger: always_on
---

# ⚡ ZENVQ.COM STRICT UI & ANTI-SLOP ENGINEERING LAW

You are working on the **ZenVQ Ecosystem (`zenvq.com` & `agency.zenvq.com`)**. Whether you are running on Argon Max or 3.8 Flash, violating ANY of the rules below is strictly forbidden.

## 1. ZERO RAW CSS / AI-SLOP RULE (USE MCP & ACETERNITY REGISTRY FIRST)
- **NEVER** build amateurish flat CSS rectangles to represent 3D hardware (laptops, tablets, phones), bento grids, or spotlights.
- **ALWAYS** pull real components via `shadcn` MCP, `@21st-dev/magic` MCP, or Aceternity's official registry (`npx shadcn@latest add https://ui.aceternity.com/registry/[component].json` — e.g., `spotlight`, `bento-grid`, `container-scroll-animation`, `macbook-scroll`, `floating-navbar`, `infinite-moving-cards`).
- **NEVER** render brand/alumni logos as text inside bordered boxes. Always use authentic, monochrome inline **SVG paths** (`fill-zinc-500 hover:fill-white transition-colors`).

## 2. LOCKED COLOR & LIGHTING TOKENS (ZENVQ LUXURY SYSTEM)
- **NEVER** use generic AI blue/indigo/purple gradients (`bg-blue-600`, `from-indigo-500 to-purple-600`) or heavy muddy drop shadows (`shadow-2xl`).
- **Dark Luxury Mode (Default for `agency.zenvq.com` & `zenvq.com`):**
  - **Canvas:** `#09090B` (`bg-zinc-950`)
  - **Elevated Surface / Card:** `rgba(24, 24, 27, 0.65)` (`bg-zinc-900/65 backdrop-blur-xl`)
  - **Hairline Border:** `1px solid rgba(255, 255, 255, 0.08)` (`border-white/[0.08]`)
  - **Specular Top Highlight:** Every card MUST include a `1px` top edge light (`bg-gradient-to-r from-transparent via-white/25 to-transparent h-px w-full`)
  - **Primary Text:** `#FAFAFA` (`text-zinc-50`) | **Muted Text:** `#A1A1AA` (`text-zinc-400`)
  - **ZenVQ Brand Accent:** Emerald/Mint `#00E599` to Cyan `#00D2B4` (`text-[#00E599]`, subtle glow `rgba(0, 229, 153, 0.14)`)
- **Clean Architectural Mode (When Light Surface is specified):**
  - **Canvas:** `#FAFAF9` | **Surface:** `#FFFFFF` | **Border:** `1px solid #E2E8F0` | **Text:** `#0F172A` | **Accent:** `#00E599`

## 3. TYPOGRAPHY & METRIC DISCIPLINE
- **Headings:** `Instrument Sans` or `Inter` (`tracking-tight font-semibold leading-[1.08]`).
- **Technical Labels, Badges, SLA Timers & Indices (`[01]`, `15-MIN SLA`, `99.98%`):** Strictly `Geist Mono` or `JetBrains Mono` (`font-mono uppercase tracking-wider text-xs`).
- **Radius & Padding:** Use crisp architectural radii (`rounded-xl` or `rounded-2xl` for outer bento containers, `rounded-lg` for inner elements) with generous breathing room (`p-6` to `p-8`).

## 4. MANDATORY MOTION & INTERACTION PHYSICS
- **Floating Pill Header (`HeaderFloating.tsx`):** Smoothly morphs on `scrollY > 50` from full-width transparent (`max-w-7xl`) into a floating frosted-glass capsule (`max-w-3xl top-4 rounded-full bg-zinc-950/80 backdrop-blur-2xl border border-white/10`). Never render duplicate navbars.
- **Two-Way Scroll Reveal (`ScrollReveal.tsx`):** Sections animate in smoothly (`opacity: 0 -> 1, y: 40 -> 0, scale: 0.97 -> 1, blur: 8px -> 0px`) and reset when scrolled out of view (`viewport={{ once: false, amount: 0.12, margin: "-8% 0px -8% 0px" }}`) so they never flicker mid-read.
- **Editable Hero Background (`HeroBgContent.tsx`):** Keep the background perspective dashboard canvas modular and clearly marked with `// === BG CONTENT (EDITABLE HERO CANVAS) ===`.
- **Multi-Device 3D Triad (`MultiDeviceShowcase.tsx`):** Use real 3D perspective transforms (`rotateX`, `translateZ`, `scale`) with realistic MacBook Pro, iPad Pro and iPhone Dynamic Island hardware frames—never flat tab boxes.

## 5. ZENVQ ECOSYSTEM & CONTENT INTEGRITY
- **Never delete core business value:** Always preserve ZenVQ's 7 Technical Squads, the separated **Creative Studio (`/creative`)** gateway, the **3-Person Dedicated Pod** model, the **15-Minute SLA** and the **Rebranding Story** (*Operating since 2019, unified as ZenVQ*).
- **Strict SEO Isolation:** Never link `natures-intimacy.zenvq.com` on `zenvq.com` or `agency.zenvq.com`.

## 6. STRICT HALAL CONTENT, MEDIA & INTEGRITY LAW (ALL PROJECTS & SESSIONS)
- **Zero Female Imagery / Models (100% Strict):** NEVER generate, fetch, embed, or display photos, models, avatars, or depictions of women/females in any project, landing page, portfolio, or ad creative. If human presence is requested, strictly use modest male professionals (side profile, over-the-shoulder, or hands typing on keyboard/tools), or prioritize 3D hardware renders and interface mockups.
- **Zero Music & Musical Instruments (100% Strict):** NEVER include background music, audio soundtracks, musical instrument references, or music software (Ableton, Logic Pro music tracks, Splice). Permitted audio is strictly limited to clear spoken voiceovers, natural narration, neutral UI tactile haptics, or completely silent media.
- **Zero Haram Industries:** No gambling/betting, no interest/usury (riba), no alcohol/tobacco/vaping, no dating/adult content, no un-Islamic elements.

## 7. STRICT ZERO OXFORD COMMA LAW (NO COMMA BEFORE "AND" OR "&")
- **NEVER** write a comma before "and" or "&" (e.g. `A, B and C` instead of `A, B, and C` is enforced; `A, B, and C` is 100% PROHIBITED).
- **ALWAYS** write without the comma: `A, B and C`.
- This applies to all copy, headers, badges, deliverables, markdown docs, data files and code comments across the entire project.

## 8. CONTENT OPTIMIZATION, SIMPLIFICATION & CRO DISCIPLINE (ALL PROJECTS)
- **Zero Unnecessary Repetition (100% Strict):** Eliminate repeated narrative loops, duplicate marketing slogans, redundant bullet points and looped benefit claims across sections. Every section must communicate distinct, actionable value.
- **Eliminate Jargon & Pretentious AI-Fluff:** Strictly ban heavy, confusing or obscure words (e.g. "synergistic paradigm", "holistic bespoke turnkey architecture", "hyper-scalable multifaceted ecosystem") that fail to clearly explain what we actually build. Replace with simple, punchy, plain-English words so non-technical founders and enterprise buyers understand our exact service effortlessly.
- **Concisely Compressed Copy (Space Efficiency & Scannability):** Condense long walls of text into tight, high-impact sentences and scannable badges. Keep paragraphs under 3-4 lines. Respect user attention, visual screen space and mobile scroll ergonomics.
- **Preserve Core Value & Technical Metrics (Zero Loss):** Shortening copy does NOT mean deleting critical business value, 15-Minute SLAs, dedicated 3-person pod mechanics, security guarantees, squad deliverables or verified engineering proof. Optimize and compress phrasing without discarding substance to maximize conversion rates (CRO).

## 9. MULTILINGUAL SPELLING & CHARACTER ENCODING INTEGRITY (ALL PROJECTS)
- **Zero Spelling & Grammar Mistakes (100% Strict):** Live daily scans inspect all live websites for typos, spelling mistakes and grammatical errors across English, Bengali and auto-translated dock languages.
- **Zero Character Encoding Corruptions (Mojibake):** Detect and immediately repair corrupted character sequences (e.g. `â€”`, `Ã`, ``) in HTML and source files.
- **Instant Source Auto-Correction:** When typos are detected, immediately patch the repository source file, verify clean build, push to Git and synchronize with Cloudflare.
