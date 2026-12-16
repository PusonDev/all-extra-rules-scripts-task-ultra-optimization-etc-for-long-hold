---
name: ai-crawler-guide-generator
description: Add a compact, clickable AI and crawler-friendly guide (`llms.txt` and `<app>-guide.md`) on any app's website and auto-sync it during every release or live update so users can ask any AI how to use every feature without needing video tutorials.
---

# AI & Crawler Guide Skill (Zero-Tutorial Self-Service UX)

Use this skill whenever building, updating or shipping any web, mobile or desktop app that needs a clean, always-up-to-date AI & crawler guide on its landing page.

## 1. Core Files to Create in the Website Repo (`public/`)
1. **`public/llms.txt`** (Standard LLM/Crawler discovery index):
   - Short app summary, current version, platforms, official URLs and direct link to `/<app>-guide.md`.
   - Structured Q&A / step-by-step workflows covering every screen, button, tool, security rule and troubleshooting step.
2. **`public/<app>-guide.md`** (Complete human + AI manual):
   - Plain-English step-by-step instructions for every feature so a user can paste the URL or text into ChatGPT, Gemini, Claude or Perplexity and get instant accurate help without watching YouTube tutorials.
   - Include: Overview, Quick Start, Screen-by-Screen Guide, Tools & Settings Map, Privacy & Security, Troubleshooting FAQ and Version/Changelog metadata.

## 2. Compact Webpage Note UI (Non-Cluttered)
Add one small, clean clickable note/pill on the app's main landing page:
- **Primary Link:** Opens `/<app>-guide.md` (plus `/llms.txt` discovery link).
- **1-Click Copy Button:** Copies a short prompt (`Read https://<domain>/<app>-guide.md and help me use <AppName>`) or the full guide text so any user can paste it straight into an AI chat.
- Keep copy concise (1-2 lines), zero jargon, zero Oxford commas and matching the page's design tokens.

## 3. Mandatory Auto-Sync in Release & Live-Patch Scripts
Whenever `atomic-release-sync.js` or `sync-live-patch.js` runs:
1. Automatically stamp the latest `version`, `patch_version`, `updated_at` and `changelog` markers inside `public/llms.txt` and `public/<app>-guide.md`.
2. Copy both files cleanly into `out/` (static export) before Cloudflare/edge deployment so crawlers, AIs and users never read stale instructions.

## 4. Update Discipline
Whenever you add, rename, move or remove ANY screen, button, drawer tool or workflow in the app, update `public/<app>-guide.md` and `public/llms.txt` in the same task.
