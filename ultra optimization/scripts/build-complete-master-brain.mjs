import fs from 'fs';
import path from 'path';

const OUTPUT_FILE = path.join(process.cwd(), 'ZENVQ_MASTER_BRAIN.md');
const GRAPH_PATH = 'C:/Users/BaBaPuson/.gemini/antigravity/brain/9399c571-5fec-4b59-bf55-ce67763f06a8/.system_generated/steps/1092/output.txt';
const RULES_DIR = 'C:/Users/BaBaPuson/.gemini/config/rules';
const PROJECTS_ROOT = 'D:/All coding installation tools/All My Main Project in real world';

function stripOxfordCommas(text) {
  return text
    .replace(/,\s+and\s+/g, ' and ')
    .replace(/,\s+And\s+/g, ' And ')
    .replace(/,\s+&\s+/g, ' & ');
}

let md = `# 🧠 ZENVQ COMPLETE MASTER BRAIN (ALL ANTIGRAVITY MEMORY, PLANS & RULES)

> **Unified Single Source of Truth:** Generated on ${new Date().toISOString()}
> **Connected Systems:** Antigravity + Google Drive (\`onlyfordigitalwork@gmail.com\`) + Backup Account (\`wahidur757@gmail.com\`) + Private GitHub + NotebookLM + Gemini

---

## 1. 👤 OWNER, INFRASTRUCTURE & COMMUNICATION CHANNELS
- **Founder & Chief Systems Architect:** Md. Wahidur Rahman Puson
- **Primary Holding Domain:** \`https://zenvq.com\`
- **Primary Google / Cloudflare Account:** \`onlyfordigitalwork@gmail.com\`
- **Secondary / Backup Google Account:** \`wahidur757@gmail.com\`
- **Phone / WhatsApp:** \`+8801629944975\`
- **Client Lead Bot (Isolated):** \`@Zenvq_Lead_bot\` (Strictly for client leads only)
- **Private Command & Sentinel Bot:** \`@zenvq_command_bot\` (Chat ID \`8930678641\` — Local + Cloudflare Worker \`zenvq-all-site-guardian\`)

---

## 2. 🌐 COMPLETE ECOSYSTEM DIRECTORY (14 CLOUDFLARE PAGES SITES)

| Project | Live URL | Local Path | Deploy Mode |
| :--- | :--- | :--- | :--- |
| **ZenVQ Core Hub** | \`https://zenvq.com\` | \`ZenVQ-EcoSystem\` | Git (\`main\`) |
| **ZenVQ Agency** | \`https://agency.zenvq.com\` | \`ZenVQ-Agency\` | Git (\`master\`) |
| **ZenVQ Templates** | \`https://templates.zenvq.com\` | \`ZenVQ-Tools\\03-Templates-Hub\` | Git (\`main\`) |
| **Puson Dev** | \`https://puson.zenvq.com\` | \`Puson-Dev\` | Git (\`main\`) |
| **Nature's Intimacy** | \`https://natures-intimacy.zenvq.com\` | \`Natures-Intimacy\` | Git (\`main\`) |
| **ZenVQ Tools** | \`https://tools.zenvq.com\` | \`ZenVQ-Tools\\01-OneApp-Ecosystem\\01-Apps\\oneapp-website\` | Git (\`main\`) |
| **ZenVQ Suggests** | \`https://suggests.zenvq.com\` | \`ZenVQ-Suggests\` | Git (\`main\`) |
| **Rafij Portfolio** | \`https://rafij.zenvq.com\` | \`ZenVQ-Tools\\03-Templates-Hub\\Rafij-portfolio\` | Git (\`main\`) |
| **Boutique Templates** | \`https://boutique-templates.zenvq.com\` | \`ZenVQ-Tools\\03-Templates-Hub\\Boutique-Templates\` | Git (\`main\`) |
| **Dr. Jerin Clinic** | \`https://drjerin.zenvq.com\` | \`ZenVQ-Tools\\03-Templates-Hub\\Dr Jerin-Dental Point\` | Git (\`main\`) |
| **Saif Portfolio** | \`https://saif.zenvq.com\` | \`ZenVQ-Tools\\03-Templates-Hub\\Saif-portfolio\` | Git (\`main\`) |
| **Kawsar Design** | \`https://kawsar.zenvq.com\` | \`ZenVQ-Tools\\03-Templates-Hub\\Kawsar.design\` | Git (\`main\`) |
| **Ruqyah Library** | \`https://ruqyah.zenvq.com\` | \`Natures-Intimacy\\app\\ruqyah\` | Git (\`main\`) |
| **CV & Biodata Maker** | \`https://zenvq-biodata-portfolio.pages.dev\` | \`ZenVQ-Tools\\02-CV-and-Biodata-Maker\` | Direct Upload (\`ZenVQ-Tools\`) |

---

## 3. 🧠 ANTIGRAVITY PERSISTENT KNOWLEDGE GRAPH (ALL ENTITIES & MEMORIES)

`;

// 1. Parse Knowledge Graph
if (fs.existsSync(GRAPH_PATH)) {
  try {
    const rawGraph = fs.readFileSync(GRAPH_PATH, 'utf8');
    const graph = JSON.parse(rawGraph);
    if (Array.isArray(graph.entities)) {
      for (const ent of graph.entities) {
        md += `### 🔹 ${ent.name} (${ent.entityType})\n`;
        if (Array.isArray(ent.observations)) {
          for (const obs of ent.observations) {
            md += `- ${stripOxfordCommas(obs)}\n`;
          }
        }
        md += `\n`;
      }
    }
    if (Array.isArray(graph.relations) && graph.relations.length > 0) {
      md += `### 🔗 Knowledge Graph Relations\n`;
      for (const rel of graph.relations) {
        md += `- **${rel.from}** → *${rel.relationType}* → **${rel.to}**\n`;
      }
      md += `\n`;
    }
  } catch (e) {
    console.warn('Could not parse graph JSON:', e.message);
  }
}

// 2. Append Core Plans & Architectural Blueprints
md += `---

## 4. 🗺️ MASTER PLANS, BLUEPRINTS & GOVERNANCE

`;

const planFiles = [
  { title: 'Master Optimization & Audit Plan', file: path.join(process.cwd(), 'MASTER_OPTIMIZATION_AND_AUDIT_PLAN.md') },
  { title: 'All-Site Discovered Commands & Standards', file: path.join(process.cwd(), 'NOTE_ALL_COMMANDS_AND_STANDARDS.md') },
  { title: 'Email Lead & Outreach Architectural Blueprint', file: path.join(PROJECTS_ROOT, 'zenvq-scripting-email-collection/ARCHITECTURAL_BLUEPRINT.md') },
  { title: 'Email Lead & Outreach Rules & Governance', file: path.join(PROJECTS_ROOT, 'zenvq-scripting-email-collection/RULES_AND_GOVERNANCE.md') }
];

for (const p of planFiles) {
  if (fs.existsSync(p.file)) {
    const content = stripOxfordCommas(fs.readFileSync(p.file, 'utf8')).trim();
    md += `### 📘 ${p.title}\n\n${content}\n\n---\n\n`;
  }
}

// 3. Append ALL Modular Memory Backup Docs (Profile, Team, SaaS, NRD, Video, ID History & Tree)
const MEMORY_BACKUP_DIR = path.join(process.cwd(), 'memory-backup');
if (fs.existsSync(MEMORY_BACKUP_DIR)) {
  md += `## 5. 🗂️ MODULAR MEMORY BACKUP & ARCHITECTURE TREE\n\n`;
  const memFiles = fs.readdirSync(MEMORY_BACKUP_DIR).filter(f => f.endsWith('.md')).sort();
  for (const mf of memFiles) {
    const raw = fs.readFileSync(path.join(MEMORY_BACKUP_DIR, mf), 'utf8').trim();
    const cleaned = stripOxfordCommas(raw);
    md += `### 📄 Backup Module: ${mf}\n\n${cleaned}\n\n---\n\n`;
  }
}

// 4. Append ALL Global Rules
md += `## 6. 📜 ALL GLOBAL RULES & OPERATING LAWS (COMPLETE ARCHIVE)

`;

if (fs.existsSync(RULES_DIR)) {
  const ruleFiles = fs.readdirSync(RULES_DIR).filter(f => f.endsWith('.md')).sort();
  for (const rf of ruleFiles) {
    const raw = fs.readFileSync(path.join(RULES_DIR, rf), 'utf8').trim();
    const cleaned = stripOxfordCommas(raw);
    md += `### ⚖️ Rule: ${rf}\n\n${cleaned}\n\n---\n\n`;
  }
}

fs.writeFileSync(OUTPUT_FILE, md, 'utf8');
console.log(`✅ Built COMPLETE ZENVQ_MASTER_BRAIN.md (${(fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1)} KB)`);
