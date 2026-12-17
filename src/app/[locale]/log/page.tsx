import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/content";
import { Sheet } from "@/components/Sheet";
import { getCommits, getDeploys, repo } from "@/lib/github";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getDictionary(locale).log.title } : {};
}

function fmt(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Cairo",
  }).format(new Date(iso));
}

export default async function BuildLog({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const l = t.log;
  const branch = process.env.VERCEL_GIT_COMMIT_REF ?? "main";
  const current = process.env.VERCEL_GIT_COMMIT_SHA;
  const [deploys, commits] = await Promise.all([getDeploys(12), getCommits(branch, 30)]);

  return (
    <Sheet t={t} locale={locale} view="study">
      <h1 className="cond mt-7 text-[clamp(2rem,1.2rem+3vw,3.25rem)] font-semibold leading-tight">{l.title}</h1>
      <p className="mt-3 max-w-[var(--measure)] text-[1.0625rem] text-ink-2">{l.intro}</p>

      <section className="mt-10" aria-labelledby="deploys">
        <h2 id="deploys" className="ds-h2">{l.deploysTitle}</h2>
        {deploys ? (
          <table className="ds-table ds-stack">
            <thead>
              <tr>
                <th scope="col">{l.columns.when}</th>
                <th scope="col">{l.columns.env}</th>
                <th scope="col">{l.columns.commit}</th>
                <th scope="col">{l.columns.state}</th>
              </tr>
            </thead>
            <tbody>
              {deploys.map((d) => (
                <tr key={`${d.sha}-${d.createdAt}`}>
                  <td className="num text-[0.8125rem] text-muted">{fmt(d.createdAt, locale)}</td>
                  <td className="cond font-medium">{d.environment}</td>
                  <td className="num text-[0.8125rem]">
                    <a href={`https://github.com/${repo}/commit/${d.sha}`} dir="ltr">{d.sha.slice(0, 7)}</a>
                    {d.sha === current && <span className="ms-2 font-sans text-[0.8125rem] font-semibold text-signal">{l.live}</span>}
                  </td>
                  <td className="num text-[0.8125rem]">{d.state ?? "?"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-ink-2">{l.unavailable}</p>
        )}
      </section>

      <section className="mt-12" aria-labelledby="commits">
        <h2 id="commits" className="ds-h2">
          {l.commitsTitle} · <span className="num normal-case" dir="ltr">{branch}</span>
        </h2>
        {commits ? (
          <table className="ds-table ds-stack">
            <thead>
              <tr>
                <th scope="col">{l.columns.when}</th>
                <th scope="col">{l.columns.commit}</th>
                <th scope="col">{l.columns.message}</th>
              </tr>
            </thead>
            <tbody>
              {commits.map((c) => (
                <tr key={c.sha}>
                  <td className="num text-[0.8125rem] whitespace-nowrap text-muted">{fmt(c.date, locale)}</td>
                  <td className="num text-[0.8125rem]">
                    <a href={c.url} dir="ltr">{c.sha.slice(0, 7)}</a>
                  </td>
                  <td dir="ltr" className="text-start">{c.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-ink-2">{l.unavailable}</p>
        )}
        <p className="mt-3 text-[0.875rem] text-muted">
          {l.source} <a href={`https://github.com/${repo}/commits/${branch}`} className="num" dir="ltr">github.com/{repo}</a>
        </p>
      </section>
    </Sheet>
  );
}
