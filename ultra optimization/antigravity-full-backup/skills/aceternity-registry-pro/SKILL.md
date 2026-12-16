---
name: aceternity-registry-pro
description: Architecture, components, and 3D realistic hardware mockups using Aceternity UI, 21st.dev, and Shadcn registries.
---

# ⚡ Aceternity Registry Pro: Component & 3D Hardware Architecture

This skill provides direct implementation blueprints for official Aceternity UI components, 3D hardware choreography, and authentic monochrome brand marquees.

## 1. Official Registry Integration
Never build flat CSS rectangles when official registries provide production components:
```bash
# Add official Aceternity UI components directly:
npx shadcn@latest add "https://ui.aceternity.com/registry/spotlight.json"
npx shadcn@latest add "https://ui.aceternity.com/registry/macbook-scroll.json"
npx shadcn@latest add "https://ui.aceternity.com/registry/container-scroll-animation.json"
npx shadcn@latest add "https://ui.aceternity.com/registry/bento-grid.json"
npx shadcn@latest add "https://ui.aceternity.com/registry/floating-navbar.json"
npx shadcn@latest add "https://ui.aceternity.com/registry/infinite-moving-cards.json"
```

## 2. Multi-Device 3D Triad Hardware Standards
When displaying hardware (e.g. MacBook, iPad, iPhone), NEVER draw flat colored CSS divs. Always build photorealistic frames:
- **MacBook Pro 16":**
  - Aluminum chassis with rounded base lip and centered thumb notch.
  - macOS Traffic Lights (`#FF5F56`, `#FFBD2E`, `#27C93F`).
  - Centered camera notch with lens reflection.
  - Diagonal specular display glare simulation (`linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%)`).
  - Scroll-driven lid opening: `rotateX: [32, 0]`, `scale: [0.88, 1]`, `y: [60, 0]`.
- **iPad Pro:**
  - Slim symmetrical border (`border-2 border-zinc-700/80 bg-zinc-950 rounded-[1.8rem]`).
  - Top camera pinhole.
  - Perspective slide-out: `x: ["0%", "-44%"]`, `rotateY: [0, 14]`, `rotateZ: [0, -3]`.
- **iPhone 16 Pro:**
  - Titanium rounded frame (`rounded-[2.6rem] border-2 border-zinc-700/80`).
  - Centered Dynamic Island pill with live pulsing indicator (`h-4 w-24 rounded-full bg-zinc-900`).
  - Bottom home indicator bar (`h-1 w-20 rounded-full bg-zinc-600/60`).
  - Perspective slide-out: `x: ["0%", "46%"]`, `rotateY: [0, -14]`, `rotateZ: [0, 3]`.

## 3. Authentic Monochrome SVG Brand Clouds
- **NEVER** render partner or alumni logos as plain text.
- Always use genuine monochrome SVG paths with `fill-zinc-500 hover:fill-white transition-colors duration-300`.
- Always wrap marquees with horizontal gradient fade masks:
  ```tsx
  style={{
    maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
    WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
  }}
  ```
- Infinite smooth CSS loop with `@keyframes marquee`.
