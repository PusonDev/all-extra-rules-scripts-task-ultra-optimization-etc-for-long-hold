# ZenVQ Mandatory Security Constitution (Apply to ALL Code)

1. **Zero Secret Exposure:** Never hardcode API keys, tokens or DB URLs. Never prefix secrets with `NEXT_PUBLIC_` or `VITE_`. Validate all env vars server-side on startup.
2. **Input & API Hardening:** Validate every API body, query param and header with `zod` strict schemas. Reject unknown fields.
3. **Auth & Access Control:** Enforce server-side authorization on EVERY route and Server Action (never trust client-sent userId/role/price). For Supabase/Postgres, enable Row Level Security (RLS) on every table before writing queries.
4. **Cryptography (Post-Quantum Ready):**
   - Passwords: Use `Argon2id` only.
   - Data encryption at rest: `AES-256-GCM` or `XChaCha20-Poly1305` with random nonces.
   - Webhooks / S2S Postbacks: Verify `HMAC-SHA256/512` signature + 5-minute timestamp window + idempotency key (prevents replay & race conditions).
5. **Anti-AI & Billing Abuse:** Protect every public form, auth route and paid API endpoint with Cloudflare Turnstile + IP/User Rate Limiting + hard monthly/daily spend circuit breaker.
6. **Zero Slopsquatting & Lockfile Pinning:** Only install well-verified npm packages with active maintenance. Never install unverified or AI-invented package names. Always commit and pin exact dependency versions via lockfiles (`package-lock.json`, `pnpm-lock.yaml` or `yarn.lock`), use `npm ci` in CI/builds and run `npm audit` triage before deploy.
7. **XSS & Injection Ban:** Never use `eval()`, `new Function()`, raw SQL string interpolation or unsanitized `dangerouslySetInnerHTML` (use DOMPurify if HTML rendering is strictly required).
8. **Cookie & Session Security:** Set `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`) on all auth cookies.
9. **CSP & Security Headers:** Enforce strict `Content-Security-Policy` (no stale domains or unnecessary `'unsafe-inline'`), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy` on every site (`public/_headers` or edge middleware).
10. **CORS Allowlist Rules:** Never return `Access-Control-Allow-Origin: *` on authenticated, state-changing or internal API endpoints. Enforce an explicit origin allowlist (e.g. `https://zenvq.com` and approved `https://*.zenvq.com` subdomains), set `Vary: Origin` and never combine wildcard origins with `Access-Control-Allow-Credentials: true`.
11. **SSRF Prevention:** Never pass raw user-supplied URLs directly to server-side `fetch()` or HTTP clients. Enforce protocol (`https:`), strict hostname allowlists and block private/loopback/link-local IP ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.0.0/16`, `172.16.0.0/12`, `192.168.0.0/16` and IPv6 equivalents) before connecting.
12. **Upload & Path-Traversal Validation:** Never trust user-supplied filenames, MIME headers or relative paths. Normalize and resolve paths against an explicit base directory (reject `..`, null bytes and double-encoded segments like `%252e%252e`), validate file extensions and magic bytes against an allowlist, enforce strict file-size limits and store uploads outside executable web roots.
13. **Error-Message Sanitization:** Never expose stack traces, SQL errors, file paths, internal hostnames or raw exception objects to clients. Return generic, safe error messages with minimal status codes and log diagnostic details strictly server-side with secrets redacted.
