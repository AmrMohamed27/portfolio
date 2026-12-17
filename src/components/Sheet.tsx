import type { Dictionary, Locale } from "@/content";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function Sheet({ t, locale, view, children }: { t: Dictionary; locale: Locale; view: "full" | "quick" | "study"; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[70rem] px-5 pt-5 sm:px-8 sm:pt-7">
      <SiteHeader t={t} locale={locale} view={view} />
      <main id="main">{children}</main>
      <SiteFooter t={t} locale={locale} />
    </div>
  );
}
