import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath } from "@/content";
import { contact } from "@/content/types";
import { Sheet } from "@/components/Sheet";
import headshot from "../../../../public/images/headshot.webp";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).quick.title };
}

export default async function QuickReference({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const q = t.quick;
  return (
    <Sheet t={t} locale={locale} view="quick">
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_12rem]">
        <div>
          <h1 className="cond text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] font-semibold leading-tight">{q.title}</h1>
          <p className="mt-2 text-[1.0625rem] font-medium">{q.intro}</p>
          <ul className="mt-5 max-w-[var(--measure)] space-y-2.5 ps-5 marker:text-signal [list-style:square]">
            {q.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="/cv.pdf" className="cond bg-ink px-4 py-2.5 font-semibold text-paper no-underline transition-colors hover:bg-signal">{q.cvLabel}</a>
            <a href={`mailto:${contact.email}`} className="cond border-[1.5px] border-ink px-4 py-2.5 font-semibold no-underline transition-colors hover:bg-ink hover:text-paper">{q.emailLabel}</a>
            <a href={localePath(locale, "/")} className="cond px-2 py-2.5 font-semibold">{q.backLabel}</a>
          </div>
        </div>
        <Image src={headshot} alt="Amr Mohamed" className="order-first aspect-square w-32 border border-ink object-cover grayscale md:order-none md:w-full" priority sizes="(min-width: 768px) 12rem, 8rem" />
      </div>
    </Sheet>
  );
}
