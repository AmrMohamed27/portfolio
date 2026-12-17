import { contact } from "@/content/types";
import type { Dictionary, Locale } from "@/content";
import { CopyEmail } from "./CopyEmail";
import { StatusLine } from "./StatusLine";

export function SiteFooter({ t, locale }: { t: Dictionary; locale: Locale }) {
  const f = t.footer;
  return (
    <footer className="mt-16">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t-[3px] border-ink pt-3">
        <h2 className="sr-only">{f.contactTitle}</h2>
        <a href={`mailto:${contact.email}`} className="num text-[0.875rem]" dir="ltr">
          {contact.email}
        </a>
        <CopyEmail email={contact.email} label={f.copyEmail} copied={f.copied} />
        <span className="cond flex flex-wrap gap-x-4 text-[0.875rem] font-medium">
          <a href={contact.github}>GitHub</a>
          <a href={contact.linkedin}>LinkedIn</a>
        </span>
        <span className="num ms-auto text-[0.8125rem]" dir="ltr">
          <span className="text-muted">{f.cvFormats} </span>
          <a href="/cv.pdf">pdf</a> · <a href="/cv.json">json</a> · <span title="curl https://amr-mohamed27.vercel.app/cv">curl /cv</span>
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-t border-hair pt-2 pb-8">
        <StatusLine labels={f.status} locale={locale} />
        <p className="text-[0.75rem] text-muted">{f.rights}</p>
      </div>
    </footer>
  );
}
