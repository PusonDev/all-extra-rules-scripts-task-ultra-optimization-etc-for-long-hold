---
name: production-security-hardening
description: Production web security standards, OWASP Top 10 mitigation, zero secret leakage, strict HTTP headers, rate limiting, and Zod input sanitization.
---

# 🛡️ Production Web Security Hardening

This skill guarantees that every web app, API route, and server action satisfies rigorous enterprise security and OWASP compliance standards.

## 1. Zero Secret Leakage Law
- Never hardcode API keys, database credentials, tokens, or private secrets in source code or commits.
- Prefix client-exposed environment variables strictly with `NEXT_PUBLIC_`.
- All private credentials must remain in `.env.local` (added to `.gitignore`).
- Provide a sanitized `.env.example` with dummy placeholders for all required environment variables.

## 2. Server Action & Input Sanitization
- Every form mutation and API route handler must validate request payloads using a **Zod** schema.
- Strip unexpected properties and validate types, lengths, and formats (e.g. email, url, alphanumeric).
- Sanitize HTML inputs against Cross-Site Scripting (XSS) before database insertion or HTML rendering.

## 3. Strict Security Headers
Configure standard security response headers in `next.config.js` or middleware:
```javascript
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
];
```

## 4. Rate Limiting & Abuse Prevention
- Protect authentication, contact forms, and webhook endpoints with rate limiting (e.g. Upstash Redis, in-memory token bucket, or Cloudflare Rate Limiting).
- Set maximum payload sizes for body parsers to prevent Denial of Service (DoS) memory exhaustion.
- Enforce CSRF protection on mutation endpoints by verifying origin headers.
