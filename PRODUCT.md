# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Engineering managers, tech leads and recruiters at funded scale-ups and remote-first international companies, reached from a CV link, LinkedIn or a job application. They skim for about 10 seconds to decide whether Amr ships serious systems, then (if convinced) read one case study, download the CV, or email him. Secondary: other engineers who arrive via a shared case-study link.

## Product Purpose
Personal portfolio of Amr Mohamed, a full-stack engineer (TypeScript, Python, about 3 years) in Alexandria, Egypt. Success: a reviewer leaves believing he builds products end to end and runs the infrastructure under them, and takes one action (CV, email, case study).

## Positioning
"I build products and run the servers they live on." Few engineers at his level own infrastructure: a replicated self-hosted k3s platform (Vendogram), an air-gapped AI deployment for a government client, an entire company's products and email/chat/meetings on one $25 Docker VPS. The site itself demonstrates this: its footer shows its real deploy commit, serving region and uptime.

## Operating Context
Viewed on desktop during CV screening and on phones from LinkedIn. Often forwarded internally, so every case study needs its own URL. Some reviewers want only a 30-second summary (recruiter mode). Arabic-speaking Gulf/Egypt employers are part of the audience (EN/AR switch with full RTL).

## Capabilities and Constraints
- Next.js 16 (App Router), React 19, Tailwind v4, pnpm; hosted on Vercel free tier (no credit card: no paid hosting, no custom domain for now; must stay portable to a self-hosted cluster later).
- Features: case-study pages; recruiter mode toggle; English/Arabic with RTL; CV at /cv.pdf, /cv.json and `curl <site>/cv` (terminal text); public build log from real deploys; architecture page generated from real config; live status footer (deploy sha, region, uptime from a free monitor); "Ask my work" text-to-SQL panel on the MyQuery case study using free-tier models with cached starter questions and a read-only DB.
- Vendogram work: Studio launched in December 2026 and may be described; no customer or usage numbers until Amr supplies them.
- Offline government deployment: no client name or screenshots; Amr reviews against NDA.

## Brand Commitments
Voice: plain, specific, numbers with baselines, no inflated titles ("lead", "architect", "distributed systems" only where literally true). Anti-reference: the current site's terminal / cyan-on-black / fake telemetry look, skill-percentage bars, modals.

## Evidence on Hand
- Copy: docs/content-v2.md.
- Metrics (all "about"): MyQuery ~200 active users, ~80% token cost cut, full runs ~35s → ~8s (early 2025; de-emphasised), 20+ DB connectors; Westminster ~260 commits in about a week; Y-Verify ~500 operators.
- Assets: public/images/headshot.*, project logos and screenshots in public/images/projects/, public/videos/MyQuery.mp4, public/resume.pdf (outdated).
- Live sites: Westminster, Rooted (URLs pending).
- No testimonials. Do not invent any.

## Product Principles
1. Proof over adjectives: every claim links to evidence or is cut.
2. The site is an exhibit: its own infrastructure is part of the case.
3. Respect the 10-second skim, reward the 5-minute read.
4. Honest about scale: an engineer with about 3 years with unusual scope, not a staff architect.

## Accessibility & Inclusion
WCAG 2.2 AA; full keyboard use; prefers-reduced-motion respected; RTL parity for Arabic.
