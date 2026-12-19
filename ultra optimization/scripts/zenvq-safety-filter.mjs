#!/usr/bin/env node
// zenvq-safety-filter.mjs — Automated Security Gate for Prebuilt & Upcoming Projects
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const args = process.argv.slice(2);
const FIX_MODE = args.includes("--fix");
const targetArg = args.find((a) => !a.startsWith("--"));
const ROOT = targetArg ? path.resolve(targetArg) : process.cwd();
const IGNORE_DIRS = new Set(["node_modules", ".git", ".next", ".open-next", "dist", "build", "out", ".vercel", ".wrangler", "coverage"]);
const IGNORE_FILES = new Set(["zenvq-safety-filter.mjs"]);
const CODE_EXT = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".json", ".sql", ".html", ".env"]);

const RULES = [
  {
    name: "Hardcoded Secret / API Key",
    severity: "CRITICAL",
    regex: /(sk_(?:live|test)_[0-9a-zA-Z]{20,}|sk-[0-9a-zA-Z_\-]{20,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z\-_]{35}|ghp_[0-9a-zA-Z]{36}|gho_[0-9a-zA-Z]{36}|github_pat_[0-9a-zA-Z_]{22,}|xoxb-[0-9A-Za-z\-]{20,}|SG\.[0-9A-Za-z_\-]{16,}\.[0-9A-Za-z_\-]{16,}|DATABASE_URL\s*=\s*['"`]?(?:postgres|postgresql|mysql|mongodb(?:\+srv)?):\/\/[^:\s'"`]+:[^@\s'"`]+@|eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[a-zA-Z0-9_\-]+\.[a-zA-Z0-9_\-]+)/g
  },
  { name: "Private Key Exposed in Code", severity: "CRITICAL", regex: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/g },
  { name: "Secret Leaked via NEXT_PUBLIC_ or VITE_", severity: "CRITICAL", regex: /(NEXT_PUBLIC_|VITE_)[A-Z0-9_]*(SECRET|PRIVATE|SERVICE_ROLE|PASSWORD|TOKEN)/g },
  { name: "Dangerous Code Execution (eval/Function)", severity: "HIGH", regex: /\b(eval\s*\(|new\s+Function\s*\()/g },
  { name: "Raw XSS Sink (dangerouslySetInnerHTML / innerHTML)", severity: "HIGH", regex: /(dangerouslySetInnerHTML|\.innerHTML\s*=)/g },
  { name: "Wildcard CORS Misconfiguration", severity: "HIGH", regex: /Access-Control-Allow-Origin['"`\s:]+['"`]\*['"`]/g },
  { name: "Weak Hash Algorithm (MD5 / SHA1)", severity: "MEDIUM", regex: /createHash\s*\(\s*['"`](md5|sha1)['"`]\s*\)/gi },
  { name: "Raw SQL String Interpolation", severity: "CRITICAL", regex: /(SELECT|INSERT|UPDATE|DELETE)\s+.*\$\{[^}]+\}/gi }
];

const findings = [];

function walk(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else {
      if (IGNORE_FILES.has(entry.name)) continue;
      if (entry.name.startsWith(".env") && !entry.name.endsWith(".example")) {
        const gitignore = fs.existsSync(path.join(ROOT, ".gitignore"))
          ? fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8")
          : "";
        if (!gitignore.includes(".env")) {
          findings.push({ file: path.relative(ROOT, full), severity: "CRITICAL", rule: ".env file NOT listed in .gitignore!" });
        }
        continue;
      }
      const ext = path.extname(entry.name);
      if (!CODE_EXT.has(ext)) continue;
      const content = fs.readFileSync(full, "utf8");
      const lines = content.split(/\r?\n/);
      const isMinified = lines.some((line) => line.length > 5000);
      for (const rule of RULES) {
        if (rule.name === "Raw SQL String Interpolation" && isMinified) {
          continue;
        }
        if (rule.name === "Raw XSS Sink (dangerouslySetInnerHTML / innerHTML)") {
          const hasUnsafeSink = lines.some((line) => {
            if (line.includes("dangerouslySetInnerHTML") && line.includes("application/ld+json")) {
              return false;
            }
            const matched = rule.regex.test(line);
            rule.regex.lastIndex = 0;
            return matched;
          });
          if (hasUnsafeSink) {
            findings.push({ file: path.relative(ROOT, full), severity: rule.severity, rule: rule.name });
          }
          continue;
        }
        if (rule.regex.test(content)) {
          findings.push({ file: path.relative(ROOT, full), severity: rule.severity, rule: rule.name });
        }
        rule.regex.lastIndex = 0;
      }
    }
  }
}

console.log(`🛡️ Running ZenVQ Max-Level Safety Filter on: ${ROOT}`);
walk(ROOT);

// Dependency CVE Audit
if (fs.existsSync(path.join(ROOT, "package-lock.json"))) {
  try {
    execSync("npm audit --audit-level=high", { cwd: ROOT, stdio: "pipe" });
  } catch (err) {
    const stderr = (err.stderr ? err.stderr.toString() : "").trim();
    const stdout = (err.stdout ? err.stdout.toString() : "").trim();
    const summaryLine = (stderr || stdout)
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 3)
      .join(" | ");
    findings.push({
      file: "package-lock.json",
      severity: "HIGH",
      rule: summaryLine ? `npm audit failed: ${summaryLine}` : "High/Critical npm vulnerabilities detected (run npm audit fix)"
    });
  }
}

// Auto-Heal (only when --fix flag is provided): Generate Cloudflare Pages / Static _headers if missing
if (FIX_MODE) {
  const publicDir = path.join(ROOT, "public");
  const headersFile = path.join(publicDir, "_headers");
  if (fs.existsSync(publicDir) && !fs.existsSync(headersFile)) {
    const hardenedHeaders = `/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`;
    fs.writeFileSync(headersFile, hardenedHeaders, "utf8");
    console.log("✅ Auto-generated hardened public/_headers");
  }
}

if (findings.length > 0) {
  console.error("\n❌ DEPLOY BLOCKED — Security issues found:");
  console.table(findings);
  process.exit(1);
}

console.log("✅ ZenVQ Safety Filter PASSED. Safe to deploy.");
