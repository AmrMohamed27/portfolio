import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath } from "@/content";
import { Sheet } from "@/components/Sheet";
import { PinDiagram } from "@/components/PinDiagram";
import { StatusLine } from "@/components/StatusLine";
import { TitleWithArrow } from "@/components/TitleWithArrow";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const h = t.home;

  return (
    <Sheet t={t} locale={locale} view="full">
      <div className="mt-7 grid items-start gap-8 md:grid-cols-[1.2fr_0.8fr] md:gap-10">
        <div>
          <h1 className="cond max-w-[19ch] text-[clamp(2.25rem,1.3rem+3.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-balance">
            {h.headline}
          </h1>
          <p className="mt-4 max-w-[var(--measure)] text-[1.0625rem] text-ink-2">{h.lede}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href="#applications" className="cond bg-ink px-4 py-2.5 text-[0.9375rem] font-semibold text-paper no-underline transition-colors hover:bg-signal">
              {h.primaryCta}
            </a>
            <a href="/cv.pdf" className="cond border-[1.5px] border-ink px-4 py-2.5 text-[0.9375rem] font-semibold no-underline transition-colors hover:bg-ink hover:text-paper">
              {h.cvCta}
            </a>
          </div>
          <div className="mt-6 border-y border-ink py-1.5">
            <StatusLine labels={t.footer.status} locale={locale} />
          </div>
        </div>
        <PinDiagram pins={h.pins} part={t.header.part} title={h.pinsTitle} caption={h.pinsCaption} />
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
        <section aria-labelledby="features">
          <h2 id="features" className="ds-h2">{h.featuresTitle}</h2>
          <ul className="space-y-1.5 ps-5 marker:text-ink [list-style:square]">
            {h.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ratings">
          <h2 id="ratings" className="ds-h2">{h.ratingsTitle}</h2>
          <table className="ds-table">
            <thead>
              <tr>
                <th scope="col">{h.ratingsColumns[0]}</th>
                <th scope="col">{h.ratingsColumns[1]}</th>
              </tr>
            </thead>
            <tbody>
              {h.ratings.map((r) => (
                <tr key={r.parameter}>
                  <td>{r.parameter}</td>
                  <td className="num whitespace-nowrap">{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section id="applications" aria-labelledby="apps-title" className="mt-14 scroll-mt-6">
        <h2 id="apps-title" className="ds-h2">{h.applicationsTitle}</h2>
        <div>
          <table className="ds-table ds-stack">
            <thead>
              <tr>
                <th scope="col" className="w-[4.5rem]">#</th>
                <th scope="col">{h.applicationsColumns[0]}</th>
                <th scope="col">{h.applicationsColumns[1]}</th>
              </tr>
            </thead>
            <tbody>
              {t.cases.map((c) => (
                <tr key={c.slug} className="group">
                  <td className="num text-muted">{c.note}</td>
                  <td>
                    <Link href={localePath(locale, `/work/${c.slug}`)} className="cond text-[1.0625rem] font-semibold no-underline group-hover:text-signal">
                      <TitleWithArrow title={c.title} />
                    </Link>
                  </td>
                  <td className="text-ink-2">{c.keySpec}</td>
                </tr>
              ))}
              <tr>
                <td className="num text-muted">AN-06</td>
                <td>
                  <a href={h.vendogramRow.href} rel="noopener" className="cond text-[1.0625rem] font-semibold no-underline hover:text-signal">
                    {h.vendogramRow.name}
                  </a>
                </td>
                <td className="text-ink-2">
                  {h.vendogramRow.spec}. {h.vendogramRow.status}.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="history" className="mt-14">
        <h2 id="history" className="ds-h2">{h.historyTitle}</h2>
        <div>
          <table className="ds-table ds-stack single">
            <tbody>
              {h.history.map((e) => (
                <tr key={e.title}>
                  <td className="num w-[8.5rem] whitespace-nowrap text-muted">{e.period}</td>
                  <td>
                    <span className="font-semibold">{e.title}</span>
                    <span className="block text-ink-2">{e.detail}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="also" className="mt-14">
        <h2 id="also" className="ds-h2">{h.sideProjectsTitle}</h2>
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-3">
          {h.sideProjects.map((p) => (
            <li key={p.name}>
              {p.href ? (
                <a href={p.href} className="cond text-[1.0625rem] font-semibold">
                  {p.name}
                </a>
              ) : (
                <span className="cond text-[1.0625rem] font-semibold">{p.name}</span>
              )}
              <p className="mt-0.5 text-[0.9375rem] text-ink-2">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </Sheet>
  );
}
