/** Keeps the last word and the arrow on one line in both directions. */
export function TitleWithArrow({ title }: { title: string }) {
  const i = title.lastIndexOf(" ");
  const head = i > 0 ? title.slice(0, i + 1) : "";
  const tail = i > 0 ? title.slice(i + 1) : title;
  return (
    <>
      {head}
      <span className="whitespace-nowrap">
        {tail}
        <span aria-hidden className="ms-1.5 inline-block transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5">→</span>
      </span>
    </>
  );
}
