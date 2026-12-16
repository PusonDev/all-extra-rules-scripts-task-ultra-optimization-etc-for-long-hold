# 🌐 STRICT PERMANENT LAW: CLOUDFLARE HOSTING & SIMPLIFIED TARGETING POLICY

This rule is a **PERMANENT, UNBREAKABLE STANDARD** across all ZenVQ ecosystem projects, agency portfolios, client platforms, tools, and autonomous agent deployments.

---

## 1. 100% CLOUDFLARE INFRASTRUCTURE DEPLOYMENT LAW
- **Zero Third-Party Shared Hosting:** All static web applications, Next.js exports, client portfolios, and web tools must be deployed exclusively to **Cloudflare Infrastructure (Cloudflare Pages & Workers)**.
- **Edge Resilience & Domain Decoupling:**
  - The underlying code, assets, images, and builds MUST be permanently stored on Cloudflare's Edge network under their native `*.pages.dev` containers.
  - **Fail-Safe Guarantee:** Even if a custom domain (`zenvq.com`) is transferred, disabled, expired, or undergoes DNS propagation issues, the underlying project build remains 100% intact, immutable, and accessible on its native Cloudflare Pages target.
  - Re-pointing to a new domain takes < 15 seconds with zero code loss.

---

## 2. STRICT SIMPLIFIED TARGETING & INTUITIVE NAMING CONVENTIONS
- **Absolute Prohibition of Random / Complex Target Names:**
  - NEVER use ugly, ephemeral, random-hash names (e.g., `villages-decision-wanna-constitution.trycloudflare.com` or hashed tunnel URLs) for production targeting.
  - Every DNS target and Pages project name must be human-readable, minimal, and instantly memorable.

- **Standardized Clean Naming Matrix:**
  | Project / Vertical | Cloudflare Pages Project | Standard DNS CNAME Target | Live Production Domain |
  | :--- | :--- | :--- | :--- |
  | **ZenVQ Main Hub** | `zenvq` | `zenvq.com` / `zenvq.pages.dev` | `https://zenvq.com` |
  | **ZenVQ Agency** | `zenvq-agency` | `zenvq-agency.pages.dev` | `https://agency.zenvq.com` |
  | **Rafij Portfolio** | `rafij` | `rafij.pages.dev` / `zenvq.com` | `https://rafij.zenvq.com` |
  | **ZenVQ Tools** | `zenvq-tools` | `zenvq-tools.pages.dev` | `https://tools.zenvq.com` |
  | **Puson Dev** | `puson-dev` | `puson-dev.pages.dev` | `https://puson.zenvq.com` |
  | **ZenVQ Templates** | `zenvq-templates` | `zenvq-templates.pages.dev` | `https://templetes.zenvq.com` |

- **DNS Configuration Parameters:**
  - **Type:** `CNAME`
  - **Name:** Single word lowercase slug matching project identity (e.g., `rafij`, `agency`, `tools`)
  - **Target:** Clean `[slug].pages.dev` OR `zenvq.com`
  - **Proxy Status:** ALWAYS **Proxied (Orange Cloud)** for instant edge SSL, CDN caching, and DDoS defense.

---

## 3. ZERO-LEAKAGE AND ASSET SELF-CONTAINMENT PROTOCOL
- All production build artifacts (`out/` or `.next/`) must be self-contained inside the respective project workspace directory.
- No external runtime dependencies outside the project boundary.
- All media and assets must strictly adhere to the **100% Halal Content Policy** (Zero female imagery/models, zero background music/musical instruments).

---
**Enforcement:** This rule is automatically applied across all workspace audits, new site initializations, and DNS deployment pipelines.
