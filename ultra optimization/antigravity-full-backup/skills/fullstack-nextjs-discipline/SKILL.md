---
name: fullstack-nextjs-discipline
description: Master Next.js App Router architecture, Server/Client component boundary discipline, Cloudflare Pages edge deployment, and zero-hydration error engineering.
---

# ⚡ Full-Stack Next.js & Modern Web Discipline

This skill governs the architecture, state discipline, and deployment boundaries for production-ready Next.js, React, and modern web applications.

## 1. Server Components (RSC) vs Client Components Discipline
- **Default to Server Components:** Keep all data fetching, database queries, and heavy computational logic in Server Components (`async function Page()`).
- **Minimal Interactive Islands:** Push `"use client"` as far down the component tree as possible. Only interactive components (buttons with state, modals, floating headers, motion wrappers) should have `"use client"`.
- **Zero Hydration Mismatch:**
  - Never render browser-dependent values (e.g. `window.innerWidth`, `localStorage`, `new Date().toLocaleTimeString()`) directly in the initial SSR markup.
  - Always gate browser APIs inside `useEffect` or an `isMounted` state.
  - Suppress hydration warnings only on intentional dynamic values with `suppressHydrationWarning`.

## 2. Next.js App Router Structure Standards
Every production route must adhere to this file convention:
- `page.tsx`: Route UI and server-side data orchestration.
- `layout.tsx`: Persistent shell (navbar, footer, global providers) without re-rendering children.
- `loading.tsx`: Instant streaming skeleton / spinner with matching visual tokens (Zinc-950).
- `error.tsx`: Graceful client-side error boundary with retry capability.
- `not-found.tsx`: Bespoke 404 screen maintaining brand luxury aesthetic.

## 3. Server Actions & Form Mutations
- Always colocate actions in `actions.ts` or inside the server module with `"use server"`.
- Validate all incoming form data using **Zod** schemas before executing database mutations or external API calls.
- Return structured, typed response objects: `{ success: boolean; data?: T; error?: string }`.
- Never trust client-submitted IDs; always verify authentication and authorization in the server action.

## 4. Cloudflare Pages & Edge Compatibility
- When targeting Cloudflare Pages / Workers via `@cloudflare/next-on-pages`:
  - Ensure edge-bound route handlers use `export const runtime = 'edge';`.
  - Avoid Node.js-only core modules (`fs`, `child_process`, `path`) in edge runtime routes.
  - Test production bundle locally using `npm run build` before pushing.
