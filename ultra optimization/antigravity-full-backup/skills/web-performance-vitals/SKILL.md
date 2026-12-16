---
name: web-performance-vitals
description: Production web performance engineering, 100/100 Core Web Vitals, sub-50ms INP, sub-1.2s LCP, 0.00 CLS, and asset tree-shaking.
---

# 🚀 Web Performance & Core Web Vitals Mastery

This skill guarantees that every web app built achieves maximum speed, zero layout shifts, and flawless Lighthouse scores.

## 1. Core Web Vitals SLA Targets
- **Largest Contentful Paint (LCP):** < 1.2s (Target: < 800ms)
- **Interaction to Next Paint (INP):** < 50ms
- **Cumulative Layout Shift (CLS):** 0.00 (Zero acceptable shift)
- **First Contentful Paint (FCP):** < 0.9s

## 2. Layout Shift (CLS) Elimination Law
- **Explicit Aspect Ratios:** Always provide explicit `width` and `height` (or aspect-ratio classes like `aspect-video`, `aspect-[16/10]`) on all images, video players, and hardware mockups.
- **Font Display Discipline:** Use `next/font/google` with `display: 'swap'` and `subsets: ['latin']`. Preload primary fonts to eliminate FOIT (Flash of Invisible Text) and FOUT (Flash of Unstyled Text).
- **Reserved Container Skeletons:** Dynamic components, charts, and API widgets must render placeholder containers of the exact final dimensions while loading.

## 3. Motion & GPU Acceleration Discipline
- **Composite-Only Animations:** Only animate `transform` (`translate3d`, `scale`, `rotate`) and `opacity`. Never animate `top`, `left`, `width`, `height`, or `margin` to prevent costly browser reflows and repaints.
- **Hardware Layer Promotion:** Use `transform-gpu` or `will-change: transform` on complex animated elements (e.g. 3D scroll hardware, floating capsules, marquee banners).
- **Passive Event Listeners:** Ensure all scroll and wheel listeners use `{ passive: true }`.

## 4. Asset Optimization & Tree-Shaking
- **Monochrome Vector SVGs:** Prefer inline SVG paths over external heavy images for icons and logos.
- **Modern Image Formats:** Serve images in WebP or AVIF formats. Use Next/Image with `priority` strictly on above-the-fold hero assets only.
- **Tree-Shaking:** Import specifically named exports (e.g. `import { motion } from 'framer-motion'`) instead of namespace star imports.
