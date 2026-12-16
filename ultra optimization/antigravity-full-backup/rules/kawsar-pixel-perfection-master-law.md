# 🎯 SUPREME LAW: 1000% PIXEL-TO-PIXEL PERFECTION FOR KAWSAR.DESIGN

This rule is the **MAXIMUM LEVEL PRIORITY GOVERNANCE LAW** for all AI models, agents, planners, subagents, and automated scripts operating on the `kawsar.design` clone repository (`https://kawsar.zenvq.com/`).

---

## 🏛️ 1. THE 1000% PIXEL-TO-PIXEL SIMILARITY MANDATE (ZERO TOLERANCE)
- **Ground Truth Canonical Reference:** `https://kawsar.design/` is the absolute ground truth.
- **Production Target:** `https://kawsar.zenvq.com/` MUST be a **1000% pixel-to-pixel, color-to-color, and motion-to-motion exact replica**.
- **Zero Deviation Tolerance:** Not even 1% unsimilarity, not even a 1-pixel shift, and not even a fractional RGB discrepancy is permitted across any viewport:
  - **Desktop:** `1440px`
  - **Tablet:** `810px`
  - **Mobile:** `390px`
- **Supreme Priority:** Any proposed change, feature request or code refactoring that introduces even 1px of visual drift, margin error, font mismatch or animation discrepancy MUST BE IMMEDIATELY ABORTED.

---

## 📐 2. LOCKED ARCHITECTURAL INVARIANTS & RULER SPECIFICATIONS

### A. Document Height & Section Stacking
- **Total Desktop Scroll Height:** Exactly `2304px` at 1440px viewport.
- **Hero Sheet (`Rectangle 5721`):**
  - Top: `0px`, Height: `742px`, Bottom: `742px`
  - Background: `#F6F5F4` (`rgb(246, 245, 244)`)
  - Border Radius: `0px 0px 120px 120px` (Desktop) / `0px 0px 80px 80px` (Mobile)
  - Border Stroke: `1px solid #ECEBEA` (`[data-framer-border="true"]::after`)
- **Marquee White Sheet (`Rectangle 5724`):**
  - Top: `280px`, Height: `742px`, Bottom: `1022px`
  - Background: Pure White `#FFFFFF` (`rgb(255, 255, 255)`)
  - Border Radius: `80px 80px 120px 120px` (Desktop) / `80px 80px 80px 80px` (Mobile)
  - Border Stroke: `1px solid #ECEBEA` (`[data-framer-border="true"]::after`)
- **Services Section:**
  - Top: `1022px`, Height: `616px`, Bottom: `1638px`
  - Background: `#F6F5F4` (`rgb(246, 245, 244)`)
  - Hairline Divider: Top `1299.5px`, Width `972px`, Height `1px`, Color `#ECEBEA`
- **Contact White Sheet (`Rectangle 5722`):**
  - Top: `1638px`, Height: `666px`, Bottom: `2304px`
  - Background: Pure White `#FFFFFF` (`rgb(255, 255, 255)`)
  - Border Radius: `120px 120px 0px 0px` (Desktop) / `80px 80px 0px 0px` (Mobile)
  - Border Stroke: `1px solid #ECEBEA` (`[data-framer-border="true"]::after`)

### B. Sub-Pixel Button & Pill Dimensions
1. **"Latest Work" Button:**
   - Outer Box: `180px x 60px`, Border Radius: `60px`, Background: `#242424` (`rgb(36, 36, 36)`)
   - Centering: `x: 630px, y: 566px` (Desktop)
   - Interactive Hover: Text `Latest Work` MUST display white underline (`group-hover:underline`).
2. **"Email Me" Button:**
   - Outer Capsule: `128px x 60px`, Background: `#F1F0EF`, Border: `1px solid #ECEBEA`, Radius: `74px`
   - Inner Button: `120px x 52px`, Radius: `90px`, Background: `#242424`, Text: White `#FFFFFF`
3. **"whatsApp" Button:**
   - Outer Capsule: `128px x 60px`, Background: `#F1F0EF`, Border: `1px solid #ECEBEA`, Radius: `74px`
   - Inner Button: `120px x 52px`, Radius: `90px`, Background: `#FFFFFE`, Text: `#242424`
   - Casing Rule: Strictly lowercase `w` (`whatsApp`). Capitalizing to "WhatsApp" is forbidden.
4. **"CV" Header Pill:**
   - Outer Capsule: `108px x 56px`, Background: `#F1F0EF`, Border: `1px solid #ECEBEA`, Radius: `1000px`
   - Inner Pill: `100px x 48px`, Radius: `60px`, Background: `#FFFFFE`, Text: `#242424`
   - Interactive Hover: Text `CV` MUST display underline on hover (`group-hover:underline`).
5. **Copy Email Pill:**
   - Dimensions: `279px x 56px`, Background: `#F1F0EF`, Border: `1px solid #ECEBEA`, Radius: `1000px`
   - Zero-Jitter Feedback: Clipboard state change must never alter element width or height.
6. **"Services" Tilted Floating Pill:**
   - Dimensions: `125px x 48px`, Radius: `60px`, Background: `#FFFFFE`
   - Border: `1px solid #ECEBEA`
   - Rotation: Exactly `-10deg` (`rotate(-10deg)`)
   - Shadow: `0 20px 10px 0 rgba(236,235,234,0.4)`
7. **Avatar & "Kawsar Ahmed 👋" Floating Badge:**
   - Avatar: `128px x 128px` borderless and shadowless circle at `x: 655px, y: 191.5px`.
   - Floating Badge: `120px x 48px`, Radius: `60px`, Background: `#FFFFFE`, Shadow: `0 10px 10px 0 rgba(84,84,84,0.1)`
   - Floating Motion: 6-second smooth tween cycle from `translateY(0)` to `translateY(-21px)` with `-10deg` rotation.
   - Non-Stop Motion: Animation MUST NEVER pause, stutter or stop on mouse hover or scroll.

### C. Authentic Framer Text Gradients
1. **Hero H1:** `linear-gradient(286deg, rgb(11, 11, 11) 0%, rgba(12, 12, 12, 0.55) 100%, rgba(12, 12, 12, 0.55) 100%)`
2. **Services H2:** `linear-gradient(843deg, rgb(12, 12, 12) 0%, rgba(12, 12, 12, 0.55) 100%)`
3. **Contact H2:** `linear-gradient(1265deg, rgb(12, 12, 12) 0%, rgba(12, 12, 12, 0.55) 100%)`

### D. Scoped Noise Layer Architecture (Zero Foreground Bleed)
- Background noise container strictly scoped to each section at `z-0` (`opacity: 0.08`, inner noise div `opacity: 0.4` with 11.25 FPS stepped jitter).
- High `z-index` global noise overlays (`z-[25]`, `z-50`, `z-[9999]`) are STRICTLY FORBIDDEN.
- All foreground UI (buttons, pills, headings, SVGs) strictly elevated to `relative z-20`, rendering black SVGs and dark buttons 100% solid and noise-free.

---

## 🔒 3. PRODUCTION INTEGRITY & DEPLOYMENT GATES
1. **Locked Production Assets:**
   - `public/assets/kawsar-exact-noise.png` (SHA-256: `7867172cbddd0172eb2fcf5803679ab8fb337eddb8397d43c918788016181409`)
   - `public/_headers` (OWASP Security & Edge Caching policy)
   - `scripts/guard.mjs` (Automated pre-build integrity verifier)
2. **Pre-Build Verification:** Every change MUST pass `node scripts/guard.mjs` with 100% checks green.
3. **Deployment Mandate:** Never stop at localhost. Deploy live with `npm run ship` and verify HTTP `200 OK` on `https://kawsar.zenvq.com/`.
4. **Single Semantic Footer:** Exactly ONE semantic `<footer>` element with ONE `© 2026 All rights reserved.` text node.
5. **Zero Oxford Comma Law:** Strictly format lists as `A, B and C`. Never write `, and ` or `, & `.
