"use client";

import { useState } from "react";

export function CopyEmail({ email, label, copied }: { email: string; label: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="cond cursor-pointer border-[1.5px] border-ink px-2.5 py-1 text-[0.8125rem] font-semibold transition-colors hover:bg-ink hover:text-paper"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
    >
      <span aria-live="polite">{done ? copied : label}</span>
    </button>
  );
}
