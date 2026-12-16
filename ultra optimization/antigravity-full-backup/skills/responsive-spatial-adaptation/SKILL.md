---
name: responsive-spatial-adaptation
description: Responsive ergonomics, touch-zone adaptation, and mobile view optimization for complex 3D perspectives and bento layouts.
---

# 📱 Responsive Spatial Adaptation: Mobile & Tablet Perfection

Complex 3D perspective choreography looks breathtaking on desktop 4K monitors, but if left unmanaged, it can crash and overlap horizontally on mobile screens (iPhone, Galaxy, iPad). This skill ensures bulletproof responsive adaptation.

## 1. The Multi-Device Viewport Rule
- **Desktop (`lg:` / `>= 1024px`):** Run the full 3D perspective choreography (`perspective: 1600px`, `rotateX`, `rotateY`, `transformStyle: "preserve-3d"`).
- **Mobile & Tablet (`< 1024px`):**
  - **NEVER** let devices use wide absolute negative percentages (like `translateX(-44%)`) that shoot offscreen or smash across each other.
  - Gracefully adapt by rendering a responsive container:
    - Centerpiece MacBook scales down responsively (`max-w-[340px] sm:max-w-lg mx-auto`).
    - Flanking devices (tablet, phone) transition into a clean responsive grid or stacked feature cards below the laptop.
    - Zero horizontal scrolling or unexpected viewport clipping.

## 2. Touch Target & Ergonomics
- All interactive buttons, triggers, and icons MUST have a minimum tap area of **44px × 44px**.
- Floating fast-track triggers (WhatsApp, Telegram, Scoping Room) must respect mobile safe areas (`env(safe-area-inset-bottom)`).
- Never place small text links closer than 8px apart on mobile touchscreens.

## 3. Fluid Typography
- Avoid fixed gigantic headline text on small viewports (`text-7xl` alone will cause unreadable word-breaks on a 375px phone).
- Always use responsive stepping:
  ```tsx
  className="font-display text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.08]"
  ```
