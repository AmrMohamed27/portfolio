import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/content";
import { Sheet } from "@/components/Sheet";
import { SiteSchematic } from "@/components/SiteSchematic";
import { getDependencies, getRewrites, getRoutes } from "@/lib/introspect";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getDictionary(locale).arch.title } : {};
}

export default async function Architecture({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const a = t.arch;
  const routes = getRoutes();
  const deps = getDependencies();
  const rewrites = await getRewrites();
  const staticCount = routes.filter((r) => r.rendering === "static").length;
  const dynamicRoutes = routes.filter((r) => r.rendering === "dynamic").map((r) => r.path);

  return (
    <Sheet t={t} locale={locale} view="study">
      <h1 className="cond mt-7 text-[clamp(2rem,1.2rem+3vw,3.25rem)] font-semibold leading-tight">{a.title}</h1>
      <p className="mt-3 max-w-[var(--measure)] text-[1.0625rem] text-ink-2">{a.intro}</p>

      <figure className="mt-10 border border-ink p-3 sm:p-4">
        <figcaption className="ds-h2 !mb-3 !border-hair">{a.figureTitle}</figcaption>
        <div className="overflow-x-auto" dir="ltr">
          <div className="min-w-[40rem]">
            <SiteSchematic staticCount={staticCount} dynamicRoutes={dynamicRoutes} />
          </div>
        </div>
        <p className="mt-2 text-[0.875rem] text-muted">{a.figureCaption}</p>
      </figure>

      <section className="mt-10" aria-labelledby="routes">
        <h2 id="routes" className="ds-h2">{a.routesTitle}</h2>
        <table className="ds-table ds-stack">
          <thead>
            <tr>
              <th scope="col">{a.routeColumns.path}</th>
              <th scope="col">{a.routeColumns.kind}</th>
              <th scope="col">{a.routeColumns.rendering}</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.path + r.kind}>
                <td className="num text-[0.875rem]" dir="ltr">{r.path}</td>
                <td>{a.kinds[r.kind]}</td>
                <td className={r.rendering === "dynamic" ? "font-semibold" : "text-ink-2"}>{a.kinds[r.rendering]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-10">
        <section aria-labelledby="deps">
          <h2 id="deps" className="ds-h2">{a.depsTitle}</h2>
          <table className="ds-table">
            <tbody>
              {deps.map(([name, version]) => (
                <tr key={name}>
                  <td className="num text-[0.875rem]" dir="ltr">{name}</td>
                  <td className="num text-[0.875rem] text-muted" dir="ltr">{version}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section aria-labelledby="rewrites">
          <h2 id="rewrites" className="ds-h2">{a.rewritesTitle}</h2>
          <table className="ds-table">
            <tbody>
              {rewrites.map((r) => (
                <tr key={r.source}>
                  <td className="num text-[0.875rem]" dir="ltr">{r.source}</td>
                  <td className="num text-[0.875rem] text-muted" dir="ltr">→ {r.destination}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
      <p className="mt-6 text-[0.875rem] text-muted">{a.generated}</p>
    </Sheet>
  );
}
