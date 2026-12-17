import type { Pin } from "@/content/types";

const ROW = 34;
const TOP = 40;

export function PinDiagram({ pins, part, title, caption }: { pins: Pin[]; part: string; title: string; caption: string }) {
  const left = pins.filter((p) => p.side === "left");
  const right = pins.filter((p) => p.side === "right");
  const rows = Math.max(left.length, right.length);
  const bodyH = rows * ROW + 24;
  const h = TOP + bodyH + 18;

  const pinGroup = (p: Pin, i: number) => {
    const y = TOP + 24 + i * ROW;
    const isLeft = p.side === "left";
    const x1 = isLeft ? 104 : 216;
    const x2 = isLeft ? 130 : 190;
    const external = p.href.startsWith("http") || p.href.startsWith("mailto:");
    return (
      <a key={p.n} href={p.href} className="pin" {...(external ? { rel: "noopener" } : {})} aria-label={`${p.label}${p.note ? `, ${p.note}` : ""}`}>
        <rect x={isLeft ? 0 : 190} y={y - 14} width="130" height="28" fill="transparent" />
        <line className="pin-trace" x1={x2} y1={y} x2={x1} y2={y} stroke="var(--ink)" strokeWidth="1.5" style={{ animationDelay: `${120 + i * 60}ms` }} />
        <text className="pin-label" x={isLeft ? 98 : 222} y={y + 4} textAnchor={isLeft ? "end" : "start"} fontSize="11" fill="var(--ink)" fontFamily="var(--font-mono)">
          {p.label}
          {p.note ? <tspan fill="var(--muted)">*</tspan> : null}
        </text>
        <text x={isLeft ? 117 : 203} y={y - 5} textAnchor="middle" fontSize="8" fill="var(--muted)" fontFamily="var(--font-mono)">
          {p.n}
        </text>
      </a>
    );
  };

  const note = pins.find((p) => p.note);
  return (
    <figure className="border border-ink p-3" dir="ltr">
      <figcaption className="ds-h2 !mb-2 !border-hair">{title}</figcaption>
      <svg viewBox={`0 0 320 ${h}`} className="mx-auto block w-full max-w-[22rem]" role="group" aria-label={title}>
        <rect x="130" y={TOP} width="60" height={bodyH} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="141" cy={TOP + 11} r="3.5" fill="none" stroke="var(--ink)" strokeWidth="1" />
        <text x="160" y={TOP + bodyH / 2} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)" fontFamily="var(--font-sans)" transform={`rotate(-90 160 ${TOP + bodyH / 2})`} style={{ fontVariationSettings: '"wdth" 75' }}>
          {part}
        </text>
        {left.map(pinGroup)}
        {right.map(pinGroup)}
      </svg>
      <p className="mt-2 text-center text-[0.8125rem] text-muted">
        {caption}
        {note ? (
          <>
            {" "}
            <bdi>
              <span dir="ltr">*{note.label}</span> {note.note}
            </bdi>
          </>
        ) : null}
      </p>
    </figure>
  );
}
