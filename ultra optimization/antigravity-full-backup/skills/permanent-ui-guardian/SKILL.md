---
name: permanent-ui-guardian
description: Permanent persistence, synchronization, and auto-mounting of master UI skills and rules across any workspace, account change, or Antigravity reinstall.
---

# 🛡️ Permanent UI Guardian: Universal Persistence & Auto-Mount

This skill ensures that regardless of Antigravity reinstalls, account switches, or new repository setups, all world-class UI skills, rules, and MCP configurations remain permanently available.

## 1. Master Vault Architecture
All master UI assets are permanently mirrored in the zero-leakage vault:
`C:\All my stuff out from windows\Ai Agents\All data for antigravity\`
- **Master Skills Vault:** `C:\All my stuff out from windows\Ai Agents\All data for antigravity\master-skills\`
- **Master Rules Vault:** `C:\All my stuff out from windows\Ai Agents\All data for antigravity\config\rules\`
- **Master MCP Vault:** `C:\All my stuff out from windows\Ai Agents\All data for antigravity\config\mcp_config.json`

## 2. World-Class Free Design & Security MCP Suite
All 6 MCP servers are 100% open-source, free, and require zero API keys:
1. `shadcn`: Official component & registry integration (Aceternity UI, Magic UI, Radix primitives).
2. `puppeteer`: Headless Chromium browser automation for visual layout audits & responsive testing.
3. `fetch`: Dynamic HTML/Markdown, vector SVG paths, and online documentation ingestion.
4. `sequential-thinking`: Algorithmic step-by-step layout planning & security threat modeling.
5. `memory`: Local persistent knowledge graph across sessions for design tokens & conventions.
6. `git`: Local Git repository auditing, diff security analysis, and branch change tracking.

## 3. One-Command Universal Project Sync
Whenever creating a brand new project, or if Antigravity is reinstalled on a new drive, run the master sync command in PowerShell:
```powershell
powershell -ExecutionPolicy Bypass -File "C:\All my stuff out from windows\Ai Agents\All data for antigravity\bin\sync-ui-skills.ps1"
```
Or to sync to a specific project directory:
```powershell
powershell -ExecutionPolicy Bypass -File "C:\All my stuff out from windows\Ai Agents\All data for antigravity\bin\sync-ui-skills.ps1" -TargetDir "D:\path\to\new-project"
```

## 4. Auto-Mount & Self-Healing on Every Session
On every session, Antigravity verifies:
1. Is `.agents/rules/zenvq-ui-guardrails.md` active?
2. Is `.agents/mcp_config.json` configured with all 6 Design & Security MCPs?
3. Does `globals.css` include `--zenvq-*` tokens and `.zenvq-card` utilities?
If missing in a new project, Antigravity immediately executes the sync to protect design integrity and security.

