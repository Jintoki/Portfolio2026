# 🌙 LUNA — PROJECT CONTEXT & MEMORY CHECKPOINT (`Portfolio2026`)

> **Luna Agent Protocol:**
> - **Trigger ("Run Luna" / "Luna checkpoint"):** Updates this file + `/public/PROJECT_CONTEXT.txt`, commits all changes to Git, and prepares for chat reset.
> - **Wake ("Luna wake" / "Read PROJECT_CONTEXT.md"):** Immediately loads this file in a fresh chat to resume work at 0 tokens / 0 lag.

- **Last Checkpoint:** `2026-11-04T21:03:41.008Z`
- **Active Branch:** `main`
- **Current Focus / Active Task:** Fleshing out the de-identified Enterprise AI case study (/past-work/in-house-ai-products/) and refining the Minimalist Spatial Editorial portfolio.

---

## 1. Owner & Identity
- **Name:** Andrew Cen (`Jin.Lan.Cen@gmail.com` | `linkedin.com/in/anjlcen` | Toronto, ON | `416.832.3897`)
- **Education:** MASc in Systems Design Engineering & BA in Speech Communication — University of Waterloo
- **Recognition:** 1st Place — AI for Good Hackathon (2019), HackHarvard, Hack the Six, Hack the Valley
- **Positioning:** Product Designer (UX/UI & UXR) specializing in complex systems under real constraints and in-house AI products.

## 2. Active Design System: Minimalist Spatial Editorial
- **Palette:** Deep carbon `#090B0D` background, crisp off-white `#ECECEC` primary text, muted gray `#9CA3AF` body, subtle `border-white/10` hairlines, and sparse `#D4FF00` micro-accents.
- **Anti-Noise Rules:**
  - Generous negative space and calm typographic hierarchy.
  - No bracketed code jargon (`[01 // ...]`), excessive pill badges, or heavy nested boxes.
  - No continuous GPU `backdrop-blur` on fixed headers (prevents browser typing lag).

## 3. Case Studies (`/app/past-work/[id]/page.tsx`)
1. **`in-house-ai-products` — Enterprise AI Workspace & Decision Support (Current Focus):**
   - **Confidentiality Rule:** Strictly de-identified / white-labeled. Never mention the financial institution's name (RBC) or proprietary internal labels anywhere in code, copy, or metadata.
   - **Interactive Component:** `components/WhiteLabelAiMockup.tsx` renders a removed-label UI schematic (`01. AI Workspace`, `02. Verification Gate`, `03. Source Grounding`).
2. **`ecommerce-redesign` — E-Brokerage Platform Redesign (Questrade Pro):**
   - Preserves all original tabs (`Interaction`, `User Interface`, `Design Organization`), videos (`qpro-hero-1920.webm`, `Widget_Management1.mp4`, `Gridster2.mp4`, `widget-layers.mp4`, `infinite-canvas.mp4`), and system diagrams.
3. **`best-buy-b2b-growth` — B2B Seller Analytics & Marketplace Growth (Best Buy Canada):**
   - Highlights the $500M FY24 growth value contribution, B2B seller analytics/knowledge base platform, and consumer storefront search preview & facet definitions.

## 4. Recent Git Commits
```text
2e42e18 feat: Minimalist Spatial Editorial portfolio, de-identified Enterprise AI case study, and Luna checkpoint
5170ae2 Add files via upload
e47edf2 Fix past work banner image path for GitHub Pages
d011023 Update and rename gpro-banner.png to qpro-banner.png
995e797 Rename qpro-banner.png to gpro-banner.png
```

## 5. Working Tree Status at Checkpoint
```text
D  .cursor/worktrees.json
D  .env.example
D  .github/workflows/deploy.yml
D  .gitignore
D  PROJECT_CONTEXT.md
D  README.md
D  Readme
D  app/about-me/page.tsx
D  app/globals.css
D  app/layout.tsx
D  app/page.tsx
D  app/past-work/[id]/page.tsx
D  app/past-work/page.tsx
D  app/photography/page.tsx
D  bun.lock
D  components/AnimatedSection.tsx
D  components/AnimatedWords.tsx
D  components/AutoPlayVideo.tsx
D  components/BackButton.tsx
D  components/Footer.tsx
D  components/ImageModal.tsx
D  components/Navigation.tsx
D  components/TabbedContent.jsx
D  components/Tabs.tsx
D  components/WhiteLabelAiMockup.tsx
D  metadata.json
D  next.config.js
D  package-lock.json
D  package.json
D  postcss.config.js
D  public/.gitkeep
D  public/36496796_1917532515211119_4492353268390821888_n-28b39790-363b-405c-a66d-576faaa87cee.png
D  public/48369079_2030708753893494_2252396723945078784_n-bb8b7e00-e450-4d82-bb76-286081c65a84.png
D  public/49210703_2038950786402624_7854437978184089600_n-2243cb6e-7cef-4fe1-b73a-168fc3ebbf54.png
D  public/492970411_3736899836607702_4575065765304841364_n-6f49f11b-672e-46ca-aaf4-771ecaa04553.png
D  public/493140590_3735757440055275_169724924240303190_n-a1c5f7a2-33f8-48a6-a7cf-54a422db52b2.png
D  public/493320674_3736542133310139_6417207234942249777_n-524f12cc-0e5f-41a5-8e97-2b40a507cde9.png
D  public/494107304_3736615139969505_5638542819027576242_n-6d42293a-a1bc-48f1-b8ff-5d3b638a6f76.png
D  public/494147849_3736289833335369_8501977206967955575_n-f2500b4b-0a05-4370-96e1-4284594b324e.png
D  public/495641185_3752237898407229_8805968404399799061_n-34ede2a1-c4ed-4188-9138-993a8a30f3f9.png
D  public/495991419_3752237925073893_4865279785435158375_n-d31d448c-6443-4578-a3bb-473bc0e6decf.png
D  public/498660216_3756494147981604_2414467669655725046_n-263c9412-ca7e-4077-9ed7-3b86c22c9137.png
D  public/499426382_3756280441336308_1592675815489106497_n-70a3c9d3-1acc-4d95-a575-c642cf4ef344.png
D  public/50082612_2043431262621243_64074705828577280_n-6bc1fc85-b253-4b73-8d83-9c04dbd7bd13.png
D  public/Gridster2.mp4
D  public/PROJECT_CONTEXT.txt
D  public/Widget_Management1.mp4
D  public/adjusting-a-widget-hr.png
D  public/adjusting-a-widget.png
D  public/backend-gui-dashboard.png
D  public/current-widget-management.svg
D  public/design-org-current.png
D  public/design-org-guide.png
D  public/design-org-proposed.png
D  public/infinite-canvas.mp4
D  public/profile-picture.png
D  public/qpro-banner.png
D  public/qpro-hero-1920.webm
D  public/research-competitive-analysis.png
D  public/resume.pdf
D  public/time-and-sales-widget.png
D  public/trade-flow-widget.png
D  public/ui-library-contributions.png
D  public/widget-behaviour-template-hr.png
D  public/widget-behaviour-template.png
D  public/widget-layers.mp4
D  push-to-github.sh
D  scripts/luna.mjs
D  tailwind.config.js
D  tsconfig.json
D  utils/assetPath.ts
?? .cursor/
?? .env.example
?? .github/
?? .gitignore
?? PROJECT_CONTEXT.md
?? README.md
?? Readme
?? app/
?? bun.lock
?? components/
?? metadata.json
?? next.config.js
?? package-lock.json
?? package.json
?? postcss.config.js
?? public/
?? scripts/
?? tsconfig.json
?? utils/
```
