---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

## Scope
Portfolio v2 for Amr Mohamed, full rebuild on branch `redesign`: homepage, four case-study pages, CV endpoints (pdf/json/curl), recruiter "quick reference" mode, EN/AR. Build log and architecture pages follow in phase 2; "Ask my work" in phase 3.

## Mode
Experience (portfolio), with Persuade's rule that the primary action (read a case study / get the CV) is visible in the first viewport.

## Audience and job
Engineering managers and recruiters skimming ~10s from a CV or LinkedIn link; must leave believing he builds products and runs their servers, then open a case study, take the CV, or email.

## Proof
Copy in docs/content-v2.md (fact-checked against repos). Live status line from real deploy data. No invented numbers; illustrative values labelled.

## Direction contract
- **THESIS:** The portfolio is the engineer's datasheet: a component spec you can trust, with honest absolute-maximum ratings. Refuses the dark terminal/cyan dev-portfolio default and the hero-plus-cards template.
- **OWN-WORLD:** Light datasheet paper, black ink, one signal red reserved for the active/selected thing and the part-number mark. Heavy rules under headers, hairlines in tables, a condensed grotesque for titles and table heads, a regular width for prose, a mono only for values, codes and the status line. Pin diagrams, spec tables, revision history and "typical application" schematics are the component family.
- **STORY:** Visitor reads the part number and one-line description, scans Features and the Absolute maximum ratings (honest limits), follows a pin or the Applications table to a case study, or takes the CV in pdf/json/curl. The footer proves the site is running now.
- **FIRST VIEWPORT:** Datasheet header band (part number AM-27 left, description + revision right), one-line nav, the headline as the device description at display scale, Features list and Ratings table left, the pin diagram right with every pin a link, primary action "Read the case studies" under the ratings, status line as the bottom rule.
- **FORM:** Engineering datasheet, position 1 of my grounded list (presented as the pick in round 1; user chose it over the bolder re-roll). seed:091019fabecce2e9
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Constraints
Next.js 16 App Router, React 19, Tailwind v4, pnpm, Vercel free tier (portable). WCAG 2.2 AA, RTL parity, reduced motion. Vendogram: one line until 20 Dec. Offline-AI page needs Amr's NDA review before publish. Arabic copy marked needs-review.

## Open decisions
Uptime source (UptimeRobot account needed); whether the build log reads GitHub or Vercel deployments; Arabic copy review.
