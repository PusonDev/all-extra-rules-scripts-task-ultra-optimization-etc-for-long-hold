// zenvq-edge-filter.js — Cloudflare Universal Edge Security Filter
const BLOCKED_PATHS = [
  /\/\.env/i, /\/\.git/i, /\/\.htaccess/i, /\/package\.json/i,
  /\/wp-login\.php/i, /\/wp-admin/i, /\/xmlrpc\.php/i,
  /\/phpmyadmin/i, /\/config\.php/i, /\/\.aws/i
];

const MALICIOUS_PAYLOAD = /(\bunion\b[\s\S]*?\bselect\b|<script\b|<svg[\s\S]*?\bon\w+\s*=|<img[\s\S]*?\bon\w+\s*=|javascript:|vbscript:|data:\s*text\/html|\bonerror\s*=|\bonload\s*=|\.\.\/|\.\.\\|%2e%2e)/i;
const BLOCKED_SCANNERS = /\b(sqlmap|nikto|nmap|nuclei|masscan|Scrapy)\b/i;
const BLOCKED_AI_SCRAPERS = /(GPTBot|CCBot|Bytespider|ClaudeBot)/i;
const PUBLIC_DISCOVERY_PATHS = new Set(["/llms.txt", "/llms-full.txt", "/robots.txt", "/sitemap.xml"]);

function safeMultiDecodeSteps(value, maxPasses = 5) {
  const steps = [value];
  let current = value;
  for (let i = 0; i < maxPasses; i++) {
    const next = decodeURIComponent(current);
    if (next === current) break;
    steps.push(next);
    current = next;
  }
  return steps;
}

function normalizePath(pathname) {
  const unified = pathname.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
  const segments = unified.split("/");
  const resolved = [];
  for (const seg of segments) {
    if (!seg || seg === ".") continue;
    if (seg === "..") {
      resolved.pop();
    } else {
      resolved.push(seg);
    }
  }
  return "/" + resolved.join("/");
}

function stripSqlComments(value) {
  return value.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/--[^\r\n]*/g, " ");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ua = request.headers.get("User-Agent") || "";
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";

    // 1. Enforce HTTPS first (Post-Quantum TLS 1.3 readiness)
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    // 2. Safely multi-decode and normalize pathname and query
    let pathSteps;
    let querySteps;
    try {
      pathSteps = safeMultiDecodeSteps(url.pathname || "/");
      querySteps = safeMultiDecodeSteps(url.search || "");
    } catch (err) {
      if (err instanceof URIError) {
        return new Response("Bad Request", { status: 400 });
      }
      return new Response("Bad Request", { status: 400 });
    }

    const decodedPath = pathSteps[pathSteps.length - 1];
    const decodedQuery = querySteps[querySteps.length - 1];
    const normalizedPath = normalizePath(decodedPath);
    const decodedCombined = `${decodedPath}${decodedQuery}`;
    const sqlNormalized = stripSqlComments(decodedCombined);
    const allCandidates = [...pathSteps, ...querySteps, decodedCombined, sqlNormalized];

    // 3. Block known scanners, AI scrapers and exploit paths
    if (BLOCKED_PATHS.some((rx) => rx.test(normalizedPath) || rx.test(decodedPath))) {
      return new Response("Forbidden", { status: 403 });
    }
    if (!ua || BLOCKED_SCANNERS.test(ua)) {
      return new Response("Access Denied", { status: 403 });
    }
    // Block heavy AI scrapers except on public discovery files
    if (BLOCKED_AI_SCRAPERS.test(ua) && !PUBLIC_DISCOVERY_PATHS.has(normalizedPath)) {
      return new Response("Access Denied", { status: 403 });
    }

    // 4. Inspect raw, intermediate decoded and comment-stripped URL/query for XSS, SQLi and path traversal
    if (allCandidates.some((s) => MALICIOUS_PAYLOAD.test(s))) {
      return new Response("Blocked by ZenVQ Edge Filter", { status: 403 });
    }

    // 5. Optional Edge Rate-Limit Hook for API routes
    if (normalizedPath.startsWith("/api/") && env && env.API_RATE_LIMITER) {
      try {
        const { success } = await env.API_RATE_LIMITER.limit({ key: `${ip}:${normalizedPath}` });
        if (!success) {
          return new Response(JSON.stringify({ error: "Too Many Requests" }), {
            status: 429,
            headers: { "Content-Type": "application/json", "Retry-After": "60" }
          });
        }
      } catch {
        return new Response(JSON.stringify({ error: "Service Temporarily Unavailable" }), {
          status: 503,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    // 6. Fetch Origin, Strip Server Fingerprints and Inject Security Headers
    let originResponse;
    try {
      originResponse = await fetch(request);
    } catch {
      return new Response("Bad Gateway", { status: 502 });
    }

    const newHeaders = new Headers(originResponse.headers);

    newHeaders.delete("X-Powered-By");
    newHeaders.delete("Server");

    newHeaders.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
    newHeaders.set("X-Content-Type-Options", "nosniff");
    const originCsp = newHeaders.get("Content-Security-Policy") || "";
    if (!newHeaders.has("X-Frame-Options") && !/\bframe-ancestors\b/i.test(originCsp)) {
      newHeaders.set("X-Frame-Options", "SAMEORIGIN");
    }
    newHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
    newHeaders.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
    newHeaders.set("Cross-Origin-Opener-Policy", "same-origin");
    newHeaders.set("Cross-Origin-Resource-Policy", "same-site");

    // Preserve origin CSP (e.g. templates.zenvq.com iframe preview policy)
    if (!newHeaders.has("Content-Security-Policy")) {
      newHeaders.set(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https:; frame-ancestors 'self' https://*.zenvq.com; base-uri 'self'; form-action 'self';"
      );
    }

    return new Response(originResponse.body, {
      status: originResponse.status,
      statusText: originResponse.statusText,
      headers: newHeaders
    });
  }
};
