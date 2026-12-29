import type { CaseStudy } from "@/content/types";

/* Block-diagram primitives in the datasheet's "typical application" style. */
type BoxProps = { x: number; y: number; w: number; h?: number; title: string; sub?: string; hot?: boolean; dashed?: boolean };
function Box({ x, y, w, h = 46, title, sub, hot, dashed }: BoxProps) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={hot ? "var(--red-wash)" : "var(--paper)"} stroke={hot ? "var(--red)" : "var(--ink)"} strokeWidth={hot ? 2 : 1.25} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 4)} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={hot ? "var(--red)" : "var(--ink)"} fontFamily="var(--font-sans)" style={{ fontVariationSettings: '"wdth" 82' }}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize="9.5" fill="var(--muted)" fontFamily="var(--font-mono)">
          {sub}
        </text>
      )}
    </g>
  );
}
function Arrow({ d, label, lx, ly }: { d: string; label?: string; lx?: number; ly?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="1.25" markerEnd="url(#arr)" />
      {label && (
        <text x={lx} y={ly} fontSize="9" fill="var(--muted)" fontFamily="var(--font-mono)" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}
function Defs() {
  return (
    <defs>
      <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L8 4 L0 8 z" fill="var(--ink)" />
      </marker>
    </defs>
  );
}

function MyQuery() {
  return (
    <svg viewBox="0 0 720 290" className="w-full">
      <Defs />
      <Box x={290} y={6} w={150} h={40} title="App Postgres" sub="schema vectors · logs" dashed />
      <path d="M365 46 V80" stroke="var(--ink)" strokeWidth="1.25" strokeDasharray="3 3" fill="none" />
      <g transform="translate(0 62)">
        <Box x={10} y={18} w={110} title="Question" sub="typed or voice" />
        <Box x={150} y={18} w={110} title="Language" sub="detected" />
        <Box x={290} y={18} w={150} title="Table retrieval" sub="pgvector · BGE-M3" hot />
        <Box x={470} y={18} w={110} title="Prompt" sub="dialect + tables" />
        <Box x={610} y={18} w={100} title="LLM" sub="structured SQL" />
        <Arrow d="M120 41 H148" />
        <Arrow d="M260 41 H288" />
        <Arrow d="M440 41 H468" />
        <Arrow d="M580 41 H608" />
        <Box x={560} y={130} w={150} title="Customer database" sub="23 connectors" />
        <Box x={380} y={130} w={150} title="Auto-fix" sub="up to 3 attempts" dashed />
        <Box x={200} y={130} w={150} title="Chart config" sub="first 10 rows" />
        <Box x={10} y={130} w={160} title="Report" />
        <Arrow d="M660 64 V128" label="run" lx={680} ly={100} />
        <Arrow d="M558 153 H532" label="on error" lx={545} ly={122} />
        <Arrow d="M455 176 V200 H635 V178" label="retry" lx={545} ly={214} />
        <Arrow d="M378 153 H352" />
        <Arrow d="M198 153 H172" />
      </g>
    </svg>
  );
}

function Offline() {
  return (
    <svg viewBox="0 0 720 280" className="w-full">
      <Defs />
      <Box x={10} y={30} w={120} title="CI build" sub="3 apps" />
      <Box x={160} y={30} w={130} title="Bundle .tar" sub="docker save" />
      <Arrow d="M130 53 H158" />
      <Arrow d="M290 53 H340" label="USB" lx={315} ly={46} />
      <rect x={342} y={10} width={368} height={258} fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="6 4" />
      <text x={352} y={26} fontSize="9.5" fill="var(--muted)" fontFamily="var(--font-mono)">closed network · no internet</text>
      <Box x={360} y={36} w={150} title="Installer" sub="bash · PowerShell" />
      <Box x={540} y={36} w={155} title="License check" sub="RSA-PSS · 3 of 5 HW ids" hot />
      <Arrow d="M510 59 H538" />
      <Box x={360} y={130} w={335} h={50} title="MyQuery + helpers" sub="app · pgvector · redis · Oracle / Informix sidecars" />
      <Arrow d="M617 82 V128" label="valid" lx={640} ly={110} />
      <Box x={360} y={210} w={105} h={44} title="GPT-OSS 120B" sub="LLM" />
      <Box x={475} y={210} w={105} h={44} title="BGE-M3" sub="embeddings" />
      <Box x={590} y={210} w={105} h={44} title="Whisper" sub="speech" />
      <Arrow d="M412 208 V182" />
      <Arrow d="M527 208 V182" />
      <Arrow d="M642 208 V182" />
    </svg>
  );
}

function OneServer() {
  const apps = [
    ["MyQuery", "blue / green"],
    ["Asklyze", "SaaS"],
    ["Landing sites", "Next.js"],
    ["Postgres + Redis", "data"],
    ["Nextcloud + Talk", "files · chat · meetings"],
    ["mailcow", "company email"],
  ];
  return (
    <svg viewBox="0 0 720 250" className="w-full">
      <Defs />
      <Box x={10} y={100} w={100} title="Internet" />
      <Arrow d="M110 123 H168" />
      <rect x={170} y={14} width={540} height={222} fill="none" stroke="var(--ink)" strokeWidth="2" />
      <text x={182} y={32} fontSize="10" fill="var(--ink-2)" fontFamily="var(--font-mono)">one VPS · about $25 / month · Docker Compose</text>
      <Box x={190} y={100} w={90} title="NGINX" sub="TLS" />
      {apps.map(([title, sub], i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 310 + col * 132;
        const y = 50 + row * 92;
        return (
          <g key={title}>
            <Box x={x} y={y} w={122} h={50} title={title} sub={sub} />
          </g>
        );
      })}
      <Arrow d="M280 123 H306" />
    </svg>
  );
}

function Westminster() {
  return (
    <svg viewBox="0 0 720 260" className="w-full">
      <Defs />
      <Box x={10} y={40} w={110} title="Browser" sub="EN · AR (RTL)" />
      <Box x={160} y={40} w={170} title="Cloudflare Worker" sub="Next.js 16 · OpenNext" />
      <Arrow d="M120 63 H158" />
      <rect x={370} y={14} width={340} height={150} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <text x={382} y={31} fontSize="9.5" fill="var(--muted)" fontFamily="var(--font-mono)">Supabase Postgres · row-level security</text>
      <Box x={385} y={42} w={150} h={42} title="Prices" sub="server-side only" />
      <Box x={545} y={42} w={150} h={42} title="change_order_status" sub="valid transitions" />
      <Box x={385} y={104} w={150} h={46} title="apply_payment_result" sub="row lock · safe twice" hot />
      <Box x={545} y={104} w={150} h={46} title="order_events" sub="audit log" />
      <Arrow d="M535 127 H543" />
      <Arrow d="M330 63 H368" />
      <Box x={160} y={170} w={170} title="PaymentProvider" sub="mock · manual · gateway later" dashed />
      <Arrow d="M330 193 H460 V152" />
      <Box x={10} y={170} w={110} title="Resend" sub="email, idempotent" />
      <Arrow d="M245 86 V100 H65 V168" />
    </svg>
  );
}

function Antreh() {
  return (
    <svg viewBox="0 0 720 280" className="w-full">
      <Defs />
      <Box x={10} y={40} w={110} title="Phone" sub="installable app" />
      <rect x={160} y={10} width={550} height={180} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <text x={172} y={27} fontSize="9.5" fill="var(--muted)" fontFamily="var(--font-mono)">home PC · one build for Ubuntu and Windows</text>
      <Box x={176} y={40} w={130} title="Command check" sub="fixed phrases" />
      <Box x={366} y={40} w={140} title="AI gate" sub="game open? 90 °C?" hot />
      <Box x={556} y={40} w={140} title="Local model" sub="Ollama, 8 GB card" />
      <Arrow d="M120 63 H174" />
      <Arrow d="M306 63 H364" label="other" lx={335} ly={56} />
      <Arrow d="M506 63 H554" label="open" lx={530} ly={56} />
      <Box x={556} y={130} w={140} title="Confirm card" sub="after outside text" />
      <Box x={366} y={130} w={140} title="Actions" sub="as the signed-in user" />
      <Arrow d="M656 86 V128" />
      <Arrow d="M590 86 V108 H470 V128" label="safe" lx={530} ly={103} />
      <Arrow d="M554 153 H508" label="tap" lx={531} ly={146} />
      <Arrow d="M241 86 V153 H364" label="match: no model" lx={302} ly={146} />
      <Box x={176} y={224} w={130} title="Web Push" sub="each alert once" />
      <Box x={366} y={224} w={140} title="SQLite" sub="one shared folder" />
      <Box x={556} y={224} w={140} title="Samsung TV" sub="own Tizen apps" />
      <Arrow d="M436 176 V222" />
      <Arrow d="M400 176 V206 H241 V222" />
      <Arrow d="M472 176 V206 H626 V222" />
      <Arrow d="M174 247 H65 V88" label="alerts" lx={120} ly={240} />
    </svg>
  );
}

export function Schematic({ kind }: { kind: CaseStudy["diagram"] }) {
  switch (kind) {
    case "myquery":
      return <MyQuery />;
    case "offline":
      return <Offline />;
    case "one-server":
      return <OneServer />;
    case "westminster":
      return <Westminster />;
    case "antreh":
      return <Antreh />;
  }
}
