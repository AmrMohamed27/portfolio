import Link from "next/link";
import { localePath, type Dictionary, type Locale } from "@/content";

export function SiteHeader({ t, locale, view }: { t: Dictionary; locale: Locale; view: "full" | "quick" | "study" }) {
  const { header } = t;
  return (
    <header>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-[3px] border-ink pb-2">
        <Link href={localePath(locale, "/")} className="cond-x text-[2.5rem] font-bold leading-none tracking-[-0.01em] no-underline" aria-label={`${header.part}, home`}>
          <span dir="ltr">{header.part}</span>
          <span className="text-signal">.</span>
        </Link>
        <p className="cond basis-full text-start text-[0.8125rem] leading-[1.45] text-muted sm:basis-auto sm:text-end">
          {header.descriptor}
          <br />
          {header.revision}
        </p>
      </div>
      <nav aria-label="Primary" className="cond flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-ink py-2 text-[0.875rem] font-medium">
        <Link href={`${localePath(locale, "/")}#applications`} className="no-underline hover:underline">
          {header.nav.work}
        </Link>
        <Link href={localePath(locale, "/log")} className="no-underline hover:underline">
          {header.nav.log}
        </Link>
        <Link href={localePath(locale, "/architecture")} className="no-underline hover:underline">
          {header.nav.arch}
        </Link>
        <span className="ms-auto flex flex-wrap items-center gap-x-5">
          {view === "quick" ? (
            <Link href={localePath(locale, "/")} className="no-underline hover:underline">
              {header.nav.full}
            </Link>
          ) : (
            <Link href={localePath(locale, "/quick-reference")} className="no-underline hover:underline">
              {header.nav.quick}
            </Link>
          )}
          <Link href={header.nav.langHref} lang={locale === "en" ? "ar" : "en"} hrefLang={locale === "en" ? "ar" : "en"} className="no-underline hover:underline">
            {header.nav.langSwitch}
          </Link>
        </span>
      </nav>
    </header>
  );
}
