import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath, locales } from "@/content";
import { Sheet } from "@/components/Sheet";
import { Schematic } from "@/components/Schematic";
import { TitleWithArrow } from "@/components/TitleWithArrow";
import type { Section } from "@/content/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => getDictionary(locale).cases.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const c = getDictionary(locale).cases.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.oneLiner, alternates: { languages: { en: `/work/${slug}`, ar: `/ar/work/${slug}` } } } : {};
}

function SectionBlock({ s }: { s: Section }) {
  return (
    <section className="mt-10">
      <h2 className="ds-h2">{s.heading}</h2>
      {s.kind === "prose" && (
        <div className="max-w-[var(--measure)] space-y-3 text-ink-2">
          {s.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}
      {s.kind === "list" && (
        <ul className="max-w-[var(--measure)] space-y-3 ps-5 marker:text-ink [list-style:square]">
          {s.items.map((i) => (
            <li key={i.text}>
              {i.title && <strong className="font-semibold">{i.title} </strong>}
              <span className="text-ink-2">{i.text}</span>
            </li>
          ))}
        </ul>
      )}
      {s.kind === "table" && (
        <table className="ds-table max-w-[48rem]">
          <thead>
            <tr>
              <th scope="col">{s.columns[0]}</th>
              <th scope="col">{s.columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {s.rows.map(([a, b]) => (
              <tr key={a}>
                <td className="w-[40%]">{a}</td>
                <td className="text-ink-2">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const idx = t.cases.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const c = t.cases[idx];
  const next = t.cases[(idx + 1) % t.cases.length];

  return (
    <Sheet t={t} locale={locale} view="study">
      <p className="cond mt-7 text-[0.875rem] text-muted">
        <Link href={`${localePath(locale, "/")}#applications`}>{t.study.back}</Link> / <span dir="ltr">{c.note}</span>
      </p>
      <h1 className="cond mt-2 max-w-[22ch] text-[clamp(2rem,1.2rem+3.2vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-balance">{c.title}</h1>
      <p className="mt-3 max-w-[var(--measure)] text-[1.125rem] text-ink-2">{c.oneLiner}</p>
      {c.draft && <p className="mt-3 inline-block border border-ink px-2 py-1 text-[0.8125rem] font-medium">{c.draft}</p>}

      <table className="ds-table mt-7 max-w-[48rem]">
        <tbody>
          <tr>
            <th scope="row" className="w-[8rem]">{t.study.roleLabel}</th>
            <td>{c.role}</td>
          </tr>
          <tr>
            <th scope="row">{t.study.periodLabel}</th>
            <td className="num">{c.period}</td>
          </tr>
          <tr>
            <th scope="row">{t.study.stackLabel}</th>
            <td className="num text-[0.8125rem]" dir="ltr">{c.stack.join(" · ")}</td>
          </tr>
          {c.links?.map((l) => (
            <tr key={l.href}>
              <th scope="row">URL</th>
              <td><a href={l.href} className="num" dir="ltr">{l.label}</a></td>
            </tr>
          ))}
        </tbody>
      </table>

      <figure className="mt-10 border border-ink p-3 sm:p-4">
        <figcaption className="ds-h2 !mb-3 !border-hair">
          {t.study.figureLabel} · <span dir="ltr">{c.note}</span>
        </figcaption>
        <div className="overflow-x-auto" dir="ltr">
          <div className="min-w-[40rem]">
            <Schematic kind={c.diagram} />
          </div>
        </div>
        <p className="mt-2 text-[0.875rem] text-muted">{c.diagramCaption}</p>
      </figure>

      {c.sections.map((s) => (
        <SectionBlock key={s.heading} s={s} />
      ))}

      <p className="mt-14 border-t border-hair pt-4">
        <span className="cond block text-[0.8125rem] text-muted">{t.study.next}</span>
        <Link href={localePath(locale, `/work/${next.slug}`)} className="cond text-[1.375rem] font-semibold no-underline hover:text-signal">
          <span dir="ltr">{next.note}</span> · <TitleWithArrow title={next.title} />
        </Link>
      </p>
    </Sheet>
  );
}
