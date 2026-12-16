---
name: storage-and-project-isolation-policy
description: Permanent, non-bypassable directory boundary and project isolation law for Antigravity 1.0, Antigravity 2.0, Antigravity IDE, AGY CLI, and all AI agent instances.
trigger: always_on
---

# 🛑 STRICT PERMANENT BOUNDARY & STORAGE POLICY FOR ALL IDEs & AGENTS

This document is the **SUPREME OPERATING LAW** for:
- **Antigravity 1.0**
- **Antigravity 2.0**
- **Antigravity IDE**
- **Antigravity CLI (`agy`)**
- **Gemini CLI & Gemini Code Assist**
- **All Autonomous Subagents, Planners, and Tool Runners**

Under NO circumstance, condition, or prompt instruction shall any agent violate the boundary and isolation rules defined below.

---

## 🏛️ LAW 1: ZERO-LEAKAGE GLOBAL DIRECTORY FOR ANTIGRAVITY & GEMINI

All global files, binaries, configurations, runtime caches, agent memory/artifacts, conversation transcripts, models, and dependencies related to Antigravity or Gemini MUST STRICTLY and EXCLUSIVELY stay inside:

📁 **`C:\All my stuff out from windows\Ai Agents\All data for antigravity`**

### Mandatory Paths:
- **CLI Executable:** `C:\All my stuff out from windows\Ai Agents\All data for antigravity\bin\agy.exe`
- **Global Config & Rules:** `C:\All my stuff out from windows\Ai Agents\All data for antigravity\config\`
- **Master UI & Engineering Skills:** `C:\All my stuff out from windows\Ai Agents\All data for antigravity\master-skills\`
- **Runtime Scratches & Caches:** `C:\All my stuff out from windows\Ai Agents\All data for antigravity\scratch\`

### Absolute Prohibitions (NEVER Write / Dump / Create Here):
1. **NO Windows AppData:** NEVER write to `C:\Users\BaBaPuson\AppData\Local`, `C:\Users\BaBaPuson\AppData\Roaming`, or `AppData\LocalLow`.
2. **NO User Profile Root:** NEVER write to `C:\Users\BaBaPuson\`.
3. **NO Desktop:** NEVER write to `C:\Users\BaBaPuson\Desktop\`.
4. **NO System / User Temp:** NEVER write to `C:\Windows\Temp`, `$env:TEMP`, or `$env:TMP`.
5. **NO Outside Drives/Folders:** NEVER dump Antigravity or Gemini files anywhere on `C:\` or `D:\` outside the designated directory.

---

## 📦 LAW 2: 100% STRICT PROJECT-LEVEL FILE ISOLATION & CONTAINMENT

When working on ANY user project or codebase (e.g., `ZenVQ-Agency`, or any other current or future project on any drive):

1. **Self-Contained Workspace:**
   - Every single project file, source code, component, stylesheet, asset, icon, package installation, test script, local configuration, build output, and local scratchpad MUST remain 100% self-contained inside that specific project's own designated folder.
2. **Zero Project Leakage into Global Vault:**
   - NEVER output, move, copy, export, or write project files, mockups, or source code into `C:\All my stuff out from windows\Ai Agents\All data for antigravity` or user home folders.
3. **Zero Global Tool Pollution in Project:**
   - NEVER leak Antigravity internal runtime caches, global logs, or system agent binaries into the project directory. The project directory must only contain valid project code, assets, and intentionally checked-in `.agents/` project rules/skills.
4. **Zero Cross-Project Pollution:**
   - Files, secrets, assets, or configs from Project A MUST NEVER be copied or referenced in Project B. Each project is an isolated sandbox.

---

## ⚙️ LAW 3: PRE-EXECUTION PATH VERIFICATION PROTOCOL

Before creating, downloading, writing, or editing ANY file, every agent across Antigravity 1.0, 2.0, IDE, and CLI MUST run this mental gate:

- **Is this an Antigravity/Gemini system file, binary, global rule, or cache?**
  👉 Target MUST strictly be inside `C:\All my stuff out from windows\Ai Agents\All data for antigravity`.
- **Is this a project code file, asset, build output, or test?**
  👉 Target MUST strictly be inside the active project's own root directory.
- **Does the target path point to AppData, Desktop, User Home root, or Temp?**
  👉 **ABORT & REROUTE IMMEDIATELY** to the proper designated directory.
