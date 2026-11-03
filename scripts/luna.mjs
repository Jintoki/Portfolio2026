#!/usr/bin/env node
/**
 * LUNA — Automated Context Checkpoint & Handoff Agent
 * Usage:
 *   npm run luna            -> Snapshots current git state + project memory into PROJECT_CONTEXT.md & public/PROJECT_CONTEXT.txt
 *   npm run luna -- "note"  -> Appends a custom active task note to the checkpoint
 */

import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

const rootDir = process.cwd()
const customNote = process.argv.slice(2).join(' ') || 'Fleshing out the de-identified Enterprise AI case study (/past-work/in-house-ai-products/) and refining the Minimalist Spatial Editorial portfolio.'

function runGit(cmd) {
  try {
    return execSync(cmd, { cwd: rootDir, encoding: 'utf-8' }).trim()
  } catch {
    return ''
  }
}

const timestamp = new Date().toISOString()
const branch = runGit('git branch --show-current') || 'main'
const recentCommits = runGit('git log -n 5 --oneline')
const gitStatus = runGit('git status -s')

const markdownContent = `# 🌙 LUNA — PROJECT CONTEXT & MEMORY CHECKPOINT (\`Portfolio2026\`)

> **Luna Agent Protocol:**
> - **Trigger ("Run Luna" / "Luna checkpoint"):** Updates this file + \`/public/PROJECT_CONTEXT.txt\`, commits all changes to Git, and prepares for chat reset.
> - **Wake ("Luna wake" / "Read PROJECT_CONTEXT.md"):** Immediately loads this file in a fresh chat to resume work at 0 tokens / 0 lag.

- **Last Checkpoint:** \`${timestamp}\`
- **Active Branch:** \`${branch}\`
- **Current Focus / Active Task:** ${customNote}

---

## 1. Owner & Identity
- **Name:** Andrew Cen (\`Jin.Lan.Cen@gmail.com\` | \`linkedin.com/in/anjlcen\` | Toronto, ON | \`416.832.3897\`)
- **Education:** MASc in Systems Design Engineering & BA in Speech Communication — University of Waterloo
- **Recognition:** 1st Place — AI for Good Hackathon (2019), HackHarvard, Hack the Six, Hack the Valley
- **Positioning:** Product Designer (UX/UI & UXR) specializing in complex systems under real constraints and in-house AI products.

## 2. Active Design System: Minimalist Spatial Editorial
- **Palette:** Deep carbon \`#090B0D\` background, crisp off-white \`#ECECEC\` primary text, muted gray \`#9CA3AF\` body, subtle \`border-white/10\` hairlines, and sparse \`#D4FF00\` micro-accents.
- **Anti-Noise Rules:**
  - Generous negative space and calm typographic hierarchy.
  - No bracketed code jargon (\`[01 // ...]\`), excessive pill badges, or heavy nested boxes.
  - No continuous GPU \`backdrop-blur\` on fixed headers (prevents browser typing lag).

## 3. Case Studies (\`/app/past-work/[id]/page.tsx\`)
1. **\`in-house-ai-products\` — Enterprise AI Workspace & Decision Support (Current Focus):**
   - **Confidentiality Rule:** Strictly de-identified / white-labeled. Never mention the financial institution's name (RBC) or proprietary internal labels anywhere in code, copy, or metadata.
   - **Interactive Component:** \`components/WhiteLabelAiMockup.tsx\` renders a removed-label UI schematic (\`01. AI Workspace\`, \`02. Verification Gate\`, \`03. Source Grounding\`).
2. **\`ecommerce-redesign\` — E-Brokerage Platform Redesign (Questrade Pro):**
   - Preserves all original tabs (\`Interaction\`, \`User Interface\`, \`Design Organization\`), videos (\`qpro-hero-1920.webm\`, \`Widget_Management1.mp4\`, \`Gridster2.mp4\`, \`widget-layers.mp4\`, \`infinite-canvas.mp4\`), and system diagrams.
3. **\`best-buy-b2b-growth\` — B2B Seller Analytics & Marketplace Growth (Best Buy Canada):**
   - Highlights the $500M FY24 growth value contribution, B2B seller analytics/knowledge base platform, and consumer storefront search preview & facet definitions.

## 4. Recent Git Commits
\`\`\`text
${recentCommits}
\`\`\`

## 5. Working Tree Status at Checkpoint
\`\`\`text
${gitStatus || 'Clean working tree'}
\`\`\`
`

fs.writeFileSync(path.join(rootDir, 'PROJECT_CONTEXT.md'), markdownContent, 'utf-8')
fs.writeFileSync(path.join(rootDir, 'public', 'PROJECT_CONTEXT.txt'), markdownContent, 'utf-8')

console.log('🌙 Luna: Context checkpoint written to /PROJECT_CONTEXT.md and /public/PROJECT_CONTEXT.txt')
