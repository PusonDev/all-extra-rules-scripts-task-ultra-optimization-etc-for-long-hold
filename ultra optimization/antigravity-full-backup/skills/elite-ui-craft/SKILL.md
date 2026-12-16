---
name: elite-ui-craft
description: Master craftsmanship for Silicon-Valley luxury UI/UX, zero AI-slop design tokens, specular highlights, and typographic discipline.
---

# 💎 Elite UI Craft: Silicon-Valley Luxury & Anti-Slop System

This skill enforces award-winning design standards (Linear, Apple, Stripe, Raycast, Aceternity) across any web frontend or application.

## 1. The Zero AI-Slop Enforcement
Amateur and generic AI UI is strictly forbidden:
- **NEVER** use generic purple-indigo gradients (`from-indigo-500 to-purple-600` or `bg-blue-600`).
- **NEVER** use heavy, muddy drop shadows (`shadow-2xl`).
- **NEVER** render unbordered, flat colored rectangles to represent physical hardware or cards.
- **NEVER** use unstyled, centered generic bullet points or huge walls of unstructured text.
- **NEVER** render company or alumni logos as plain text inside bordered boxes.

## 2. Locked Luxury Token System
### Dark Luxury Mode (Default):
- **Base Canvas:** `#09090B` (`bg-zinc-950` or `#050507`)
- **Elevated Card / Surface:** `rgba(24, 24, 27, 0.65)` (`bg-zinc-900/65 backdrop-blur-xl`)
- **Hairline Border:** `1px solid rgba(255, 255, 255, 0.08)` (`border-white/[0.08]`)
- **Specular Top Edge Highlight:** Every luxury card MUST include a 1px top edge specular light:
  ```tsx
  <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
  ```
- **Primary Text:** `#FAFAFA` (`text-zinc-50`)
- **Muted Subtext:** `#A1A1AA` (`text-zinc-400`)
- **Brand Accent:** Emerald/Mint `#00E599` to Cyan `#00D2B4` with sub-15% subtle ambient glow (`text-[#00E599]`, `rgba(0, 229, 153, 0.14)`).

### Clean Architectural Mode (When Light Surface is Specified):
- **Canvas:** `#FAFAF9` | **Surface:** `#FFFFFF` | **Border:** `1px solid #E2E8F0` | **Text:** `#0F172A` | **Accent:** `#00E599`

## 3. Typographic Discipline
- **Display Headings:** `Instrument Sans`, `Inter`, or `Plus Jakarta Sans` (`tracking-tight font-extrabold leading-[1.08] text-white`).
- **Technical Badges, SLA Timers & Telemetry:** Strictly Monospace (`Geist Mono` or `JetBrains Mono`):
  - Example: `[01] LEAD ARCHITECT`, `15-MIN SLA`, `47,000+ QPS`, `99.98% UPTIME` (`font-mono text-xs uppercase tracking-wider`).
- **Body & Paragraphs:** High legibility sans-serif (`text-zinc-300 leading-relaxed font-sans text-sm sm:text-base`).

## 4. Elevation, Radius & Spacing
- Use crisp architectural radii (`rounded-2xl` or `rounded-3xl` for outer bento containers, `rounded-xl` for inner elements).
- Generous padding (`p-6` to `p-10`) to provide breathing room.
