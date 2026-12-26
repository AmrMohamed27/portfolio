import { contact } from "./types";

// JSON Resume (https://jsonresume.org/schema) — mirrors the one-page CV.
export const resume = {
  $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
  basics: {
    name: "Amr Mohamed",
    label: "Full-stack engineer",
    email: contact.email,
    url: contact.site,
    summary:
      "Full-stack engineer who builds and runs whole products in TypeScript and Python. Technical lead at Vendogram, a Montreal startup, where I built the self-hosted platform and own Studio, an AI training-video product launched in December 2026. Previously owned MyQuery.AI and cut its LLM token cost by about 80%.",
    location: { city: "Alexandria", countryCode: "EG" },
    profiles: [
      { network: "GitHub", username: "AmrMohamed27", url: contact.github },
      { network: "LinkedIn", username: "amrmohamed27", url: contact.linkedin },
    ],
  },
  work: [
    {
      name: "Vendogram AI Academy",
      position: "Technical Lead, Studio",
      location: "Montreal (remote)",
      startDate: "2026-10",
      highlights: [
        "Built the production platform on company-owned servers: replicated 3-node k3s cluster plus staging; HA PostgreSQL, Garage storage, restic backups, Argo CD, Loki/Grafana alerting. Failover drilled by unplugging machines.",
        "Own the slide video engine for AI-generated courses and the hybrid RAG system on a fully air-gapped local model stack.",
        "Expanded to owning the whole product apart from the model work; launched in December 2026.",
      ],
    },
    {
      name: "APEX Experts AI Solutions",
      position: "Software Engineer",
      location: "Remote",
      startDate: "2025-05",
      endDate: "2026-09",
      highlights: [
        "MyQuery.AI (natural-language analytics, about 200 active users): cut LLM token cost by about 80% by switching to pgvector table retrieval; full report runs from about 35 s to 8 s.",
        "Built connectors for 23 databases and data sources.",
        "Shipped an air-gapped edition to a government client: USB-delivered Docker bundle, local GPT-OSS 120B, offline hardware-bound licensing.",
        "Ran the company's products and self-hosted email, files and meetings on one Docker server; built Tax Authority e-invoicing with BullMQ queues.",
      ],
    },
    {
      name: "Launchly Studio",
      position: "Full-Stack Engineer (part-time)",
      location: "Remote",
      startDate: "2026-11",
      endDate: "2026-12",
      highlights: ["Rebuilt westminsterltd.com as a bilingual ordering site on Next.js 16, Cloudflare Workers and Supabase, with order and payment rules enforced in Postgres."],
    },
    {
      name: "Y-Verify Audit & Compliance",
      position: "Full-Stack Engineer (contract)",
      location: "Remote",
      startDate: "2025-07",
      endDate: "2025-09",
      highlights: ["Field-audit web app for about 500 operators: Google Maps geofencing, schema-driven forms, role-based access."],
    },
    {
      name: "Self-employed",
      position: "Freelance Full-Stack Engineer",
      startDate: "2024-08",
      endDate: "2025-04",
      highlights: ["Crypto tracker (Next.js, Redis), trilingual RTL corporate site, bilingual Shopify store."],
    },
  ],
  projects: [
    {
      name: "Antreh",
      description: "Self-hosted family app: React PWA with a Node.js, Hono and SQLite server, in Arabic and English, with its own Web Push service, a chat on a local AI model and about 1,100 server tests. Built with Claude Code. Private repository.",
      startDate: "2026-11",
    },
  ],
  education: [{ institution: "Alexandria University", area: "Electrical Engineering (Electronics and Communications)", studyType: "B.Sc.", startDate: "2019", endDate: "2024" }],
  skills: [
    { name: "Product", keywords: ["TypeScript", "React", "Next.js", "React Native", "Node.js", "NestJS", "Python", "FastAPI"] },
    { name: "Data", keywords: ["PostgreSQL", "pgvector", "Redis", "ClickHouse", "Snowflake", "MongoDB", "BullMQ"] },
    { name: "Infrastructure", keywords: ["Kubernetes (k3s)", "Argo CD", "GitHub Actions", "Docker", "Loki", "Grafana", "Cloudflare Workers"] },
    { name: "AI", keywords: ["RAG", "text-to-SQL", "local LLM serving", "BGE-M3", "Whisper", "Claude Code"] },
  ],
  languages: [
    { language: "Arabic", fluency: "Native" },
    { language: "English", fluency: "Fluent" },
  ],
};
