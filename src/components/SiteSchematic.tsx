/* "Typical application" for this site itself, fed by build-time introspection. */
function Box({ x, y, w, h = 46, title, sub, hot, dashed }: { x: number; y: number; w: number; h?: number; title: string; sub?: string; hot?: boolean; dashed?: boolean }) {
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
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="1.25" markerEnd="url(#arr-site)" />
      {label && (
        <text x={lx} y={ly} fontSize="9" fill="var(--muted)" fontFamily="var(--font-mono)" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

export function SiteSchematic({ staticCount, dynamicRoutes }: { staticCount: number; dynamicRoutes: string[] }) {
  return (
    <svg viewBox="0 0 720 250" className="w-full" role="img" aria-label="How this site is built and served">
      <defs>
        <marker id="arr-site" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L8 4 L0 8 z" fill="var(--ink)" />
        </marker>
      </defs>
      <text x={10} y={16} fontSize="9.5" fill="var(--muted)" fontFamily="var(--font-mono)">build time</text>
      <Box x={10} y={24} w={120} title="git push" sub="GitHub" />
      <Box x={170} y={24} w={150} title="Vercel build" sub="next build" />
      <Box x={360} y={24} w={170} title="Introspection" sub="routes · deps · rewrites" hot />
      <Arrow d="M130 47 H168" />
      <Arrow d="M320 47 H358" />
      <Box x={570} y={24} w={140} title="GitHub API" sub="build log · hourly" dashed />
      <Arrow d="M530 47 H568" />
      <line x1={10} y1={96} x2={710} y2={96} stroke="var(--hair)" strokeWidth="1" />
      <text x={10} y={116} fontSize="9.5" fill="var(--muted)" fontFamily="var(--font-mono)">request time</text>
      <Box x={10} y={150} w={120} title="Visitor" sub="EN · AR" />
      <Box x={170} y={150} w={150} title="Vercel edge" sub="nearest region" />
      <Arrow d="M130 173 H168" />
      <Box x={360} y={124} w={170} h={44} title={`${staticCount} prerendered routes`} sub="HTML from the CDN" />
      <Box x={360} y={182} w={170} h={44} title="On request" sub={dynamicRoutes.join(" · ")} />
      <Arrow d="M320 166 H340 V146 H358" />
      <Arrow d="M320 180 H340 V204 H358" />
      <Box x={570} y={182} w={140} h={44} title="Status line" sub="sha · region" dashed />
      <Arrow d="M530 204 H568" />
    </svg>
  );
}
