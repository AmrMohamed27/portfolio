import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[70rem] px-5 py-16 sm:px-8">
      <p className="cond text-[0.875rem] text-muted">Error <span className="num">404</span> · pin not connected</p>
      <h1 className="cond mt-2 text-[2.5rem] font-semibold">Nothing on this pin.</h1>
      <p className="mt-4">
        <Link href="/">Back to the datasheet</Link>
      </p>
    </div>
  );
}
