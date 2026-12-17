"use client";

import { useEffect, useState } from "react";

type Status = { sha: string | null; ref: string | null; builtAt: string; region: string | null; repo: string | null };

function ago(iso: string, locale: string): string {
  const s = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  if (s < 3600) return rtf.format(-Math.round(s / 60) || -1, "minute");
  if (s < 86400) return rtf.format(-Math.round(s / 3600), "hour");
  return rtf.format(-Math.round(s / 86400), "day");
}

export function StatusLine({ labels, locale }: { labels: { deployed: string; from: string; servedBy: string; loading: string; local: string; source: string }; locale: string }) {
  const [status, setStatus] = useState<Status | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/status", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((s: Status) => !cancelled && setStatus(s))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <p className="num flex flex-wrap gap-x-5 gap-y-1 text-[0.75rem] text-ink-2" aria-live="polite">
      {status?.sha ? <span className="text-muted">{labels.source}</span> : null}
      {!status && !failed && <span className="text-muted">{labels.loading}</span>}
      {status && (
        <>
          <span>
            {labels.deployed} <b className="font-medium text-ink">{ago(status.builtAt, locale)}</b>{" "}
            {status.sha ? (
              <>
                {labels.from}{" "}
                {status.repo ? (
                  <a className="font-medium text-ink" href={`https://github.com/${status.repo}/commit/${status.sha}`} dir="ltr">
                    {status.sha.slice(0, 7)}
                  </a>
                ) : (
                  <b className="font-medium text-ink" dir="ltr">{status.sha.slice(0, 7)}</b>
                )}
              </>
            ) : (
              <span className="text-muted">({labels.local})</span>
            )}
          </span>
          {status.region && (
            <span>
              {labels.servedBy} <b className="font-medium text-ink" dir="ltr">{status.region}</b>
            </span>
          )}
        </>
      )}
    </p>
  );
}
