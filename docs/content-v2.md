# Portfolio v2: content draft

Source of truth: `ai-job-search/.claude/skills/job-application-assistant/01-candidate-profile.md`.
Rules: every number reads "about X" or matches the profile exactly; nothing confidential about Vendogram before the 20 Dec 2026 launch; `[NEED: ...]` marks facts only Amr can supply.

Diagnosis (copywriting skill): A, the current copy is generic ("high-throughput distributed systems", "Core Systems Engineer") and overclaims. Rebuilt from the profile.

Writer persona: Amr explaining his work to a senior engineer over coffee. Plain words, concrete nouns, numbers with their baseline, no adjectives doing the work.

---

## Meta
- **Title:** Amr Mohamed, full-stack engineer
- **Description:** Full-stack engineer in Alexandria, Egypt. I build products in TypeScript and Python and run the servers they live on: LLM analytics, air-gapped AI, bilingual commerce.

---

## Homepage

### Eyebrow
Full-stack engineer · Alexandria, Egypt · remote

### Headline
**I build products and run the servers they live on.**

Alternatives:
- A: "I build the product, then I keep it running." Warmer, slightly less specific.
- B: "Full-stack engineer for products that have to stay up." Clearer category, weaker voice.

Rationale: the one thing that separates Amr from most full-stack candidates at his level is that he owns the infrastructure too (k3s, HA Postgres, air-gapped deploys). The headline says that in eight plain words, and the status footer proves it on the same screen.

### Subhead
TypeScript and Python across the stack. I've run a whole company's products, email and meetings on one $25 server, shipped an AI product to a government network with no internet, and built a replicated self-hosted platform for an AI startup in Montreal.

### CTAs
- Primary: **Read the case studies** → `#work`
- Secondary: **Get my CV** → `/cv.pdf` (also `/cv.json`, and `curl <site>/cv` prints it in the terminal)
- Tertiary text link: amrmohamed2766@gmail.com (click to copy)

### Status line (footer, live)
`deployed {relative time} from {short sha} · served from {region} · {uptime 30d} uptime` (each part links to its proof: the commit, the build log, the uptime monitor)

### Recruiter mode (toggle, top right: "30-second version")
**Amr Mohamed**, full-stack engineer, Alexandria (remote, UTC+2).
- About 2.5 years shipping production systems; currently technical lead at Vendogram (Montreal, remote).
- TypeScript, React/Next.js, Node/NestJS, Python/FastAPI, PostgreSQL, Kubernetes (k3s).
- Owned MyQuery.AI (natural-language analytics, about 200 active users); cut its LLM token cost by about 80%.
- Shipped an air-gapped AI deployment to a UAE government client; ran a company's products and internal systems on a single Docker VPS.
- Arabic (native), English (fluent). Open to senior full-stack, backend and AI product roles; remote or Alexandria; relocation with sponsorship.
- [Download CV] [Email]

---

## Selected work (homepage cards)

1. **MyQuery.AI.** Natural-language analytics I owned end to end. Token cost down about 80%.
2. **Offline AI for a government client.** The same product, with its models, running with no internet connection.
3. **One server, whole company.** Until early 2026, every APEX product plus self-hosted email, files, chat and meetings on a $25/month VPS, replacing Microsoft 365.
4. **Westminster.** A bilingual site that takes orders, rebuilt from WordPress in about a week with a team of AI agents I directed.
5. *Coming after 20 Dec:* **Vendogram Studio platform.** Self-hosted, replicated, failover tested by unplugging machines. (Card shows a short "write-up after launch" note until then.)

---

## Case study 1: MyQuery.AI

**URL:** `/work/myquery`
**One-liner:** Ask a database a question in plain English and get a report. I made it about 5x cheaper to run, and faster.

**Role:** Software engineer at APEX Experts, May 2025 to Sep 2026. I owned the product: parts colleagues started, I ended up maintaining or rewriting.

### The problem
MyQuery turns a question like "revenue by region last quarter" into SQL, runs it against the customer's own database, and builds a report. When I started on it, a report took about 35 seconds, and every prompt carried the customer's entire database schema. Slow for the user, expensive for us.

### Constraints
- Customers bring their own databases: 23 kinds, including legacy ones like IBM Db2 and Informix.
- About 200 active users, so changes had to ship without breaking existing reports.
- No fixed target: the brief was "as fast and as cheap as possible".

### What I did
- **Streamed the model's output** (Vercel AI SDK) so users saw the answer forming instead of a spinner. It changed how fast it felt, not the total time, and we later simplified back to one non-streaming route once responses got fast enough.
- **Kept the schema and the history.** Each customer's schema is introspected once and stored; prompts are cached in Redis; every generated query is stored (encrypted) with its run time and row count, and every model call logs its latency and tokens, which is how the savings were measured.
- **Sent only the tables that matter.** Prompts used to carry the entire schema, split into 12,000-token chunks, and the model fetched more tables through tool calls. A teammate had started embedding table schemas into pgvector; I made that retrieval the way tables are chosen, removed the tool calls, trimmed what each table sends, and tuned it for Arabic and other non-Latin questions. Each question now gets only its 3 to 30 most relevant tables. That is where the about 80% token saving came from.
- **Built the connectors.** Schema introspection and query execution for 23 databases and data sources behind one interface, from PostgreSQL and Oracle to BigQuery, Salesforce and Google Sheets. Credentials are encrypted with AES-256-GCM.

### Result
- About 80% fewer tokens per query, which is what made the product affordable to run.
- Full report runs from about 35s to about 8s, measured end to end in early 2025. That 8s includes running the generated SQL on the customer's own database, not just the model call.

### Interactive
- **Ask my work** panel: type a question about Amr's projects, see the generated SQL and the result. Starter questions are pre-computed; live questions go to a free-tier model with a read-only database.
- **Token X-ray** (later): the same question with the full schema vs. the pruned schema, with token counts.

---

## Case study 2: Offline AI for a government client

**URL:** `/work/air-gapped`
**One-liner:** A UAE government client wanted MyQuery with no internet connection at all, including the AI. I built that edition.

### The problem
The client's network has no route to the internet. Every hosted model API, license server and update channel the cloud product relies on was unavailable.

### What I did
- Packaged the product and two helper services into Docker images saved to one bundle, with install, update and uninstall scripts for Linux, macOS and Windows Server.
- Replaced hosted AI with local models: GPT-OSS 120B as the LLM, BGE-M3 for embeddings, Whisper for speech-to-text.
- Built offline licensing: an RSA-signed license bound to the machine's hardware fingerprint (3 of 5 identifiers must match), issued by an offline CLI, so it can be checked without phoning home.
- Delivered by USB. Every feature of the cloud product made it into the offline edition.

### Result
Deployed to the client.

### Note
No client name, screenshots or architecture details beyond the above. Amr reviews this page against his NDA before publishing.

---

## Case study 3: One server, whole company

**URL:** `/work/one-server`
**One-liner:** At APEX, until we moved the products to Cloud Run in March 2026, every product and every internal tool ran on a single $25-a-month server. That included the company's email, files, chat and video meetings, which replaced its Microsoft 365 subscriptions.

### What ran there
- The company's SaaS products and their databases, in Docker, with blue/green deploys so releases didn't take the site down.
- Nextcloud for files, with Talk for chat and video meetings.
- mailcow for company email.
- [NEED: reverse proxy, backups, monitoring; how many people used it; monthly cost saved]

### Why it's here
It's the opposite design from Vendogram's replicated cluster: one box, simple, cheap, and enough for a small company. Knowing when each is right is the point.

## Case study 4: Westminster

**URL:** `/work/westminster`
**One-liner:** A Jordanian legal-training firm's WordPress site, rebuilt in about two weeks as a bilingual site that sells courses and books online. Live at [westminsterltd.com](https://westminsterltd.com).

**Role:** Full-stack engineer (part-time), Launchly Studio, Nov to Dec 2026.

### The problem
The client sells courses, books and exam-prep programmes across Jordan and the Gulf. The old WordPress site couldn't take orders properly, and shipping rules differ by country.

### What I did
- Next.js 16 on Cloudflare Workers, Supabase for data and auth, Resend for email.
- **Money handled on the server only.** Prices come from the database and totals are recomputed server-side; every order stores a snapshot of what was bought and at what price. Prices are charged in Jordanian dinars, with a US-dollar display based on one admin-editable rate.
- **Payments behind an interface.** The gateway account was blocked, so I built against a mock that mirrors PayTabs' wire format. Payment results go through one Postgres function that locks the order row and is safe to run twice, so a retried webhook can't double-charge or double-ship. Until the gateway is live, production uses a manual payment flow.
- **Shipping by zone.** Jordan: pickup or flat-rate delivery. Gulf: books charged online, shipping quoted by email. Elsewhere: the cart becomes a quote request.
- **English and Arabic from day one**, with right-to-left layout through CSS logical properties.
- Admin dashboard, order event log, Turnstile and rate limits on forms.

### Result
Live at westminsterltd.com, about two weeks from first commit.

---

## Timeline (short)

- **2026 to now: Technical lead, Studio, Vendogram AI Academy** (Montreal, remote). Built the self-hosted platform and own an AI course-generation product. Write-up after the 20 Dec launch.
- **2026: Full-stack engineer (part-time), Launchly Studio.** Two WordPress-to-Next.js migrations: westminsterltd.com and rooted-bysarah.com.
- **2025 to 2026: Software engineer, APEX Experts.** MyQuery.AI, its offline government edition, the company's servers, Egyptian Tax Authority e-invoicing, Stripe billing.
- **2025: Full-stack engineer (contract), Y-Verify.** Field-audit app for about 500 operators.
- **2024 to 2025: Freelance.** Crypto tracker, trilingual corporate site, Shopify store.
- **2024: B.Sc. Electrical Engineering, Alexandria University.**

Side projects (small row): **Rewaa** ([rewaaedu.com](https://rewaaedu.com)), bilingual learning platform; I built the web app and half the API. **Trseah**, Saudi tender proposal platform built in about 14 days. **Rooted** ([rooted-bysarah.com](https://rooted-bysarah.com)). [ASK: Helaha, what was your part?]

---

## Footer
- Email (copy on click), LinkedIn, GitHub, CV (PDF / JSON / curl)
- Language switch: English / العربية
- Links: Build log · Architecture · Status line (above)

---

## Removed from the current site (and why)
- "High-throughput distributed systems", "Core Systems Engineer", "three years": not supported by the profile.
- Skills matrix with proficiency percentages: unverifiable.
- Simulated pipeline runner with invented timings: staged numbers make the real ones look staged too.
- Landing-page Lighthouse scores and the Shopify store as headline work: they dilute the systems work.
- Case studies in modals: replaced by pages with their own URLs.
