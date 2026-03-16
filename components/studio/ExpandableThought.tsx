"use client";

import { useState } from "react";

interface ExpandableThoughtProps {
  title: string;
  text: string;
}

export default function ExpandableThought({ title, text }: ExpandableThoughtProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="my-8 rounded-2xl border border-amber-200/20 bg-amber-500/5 p-5">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 text-left"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="text-sm font-medium tracking-wide text-amber-100">{title}</span>
        <span className="text-lg text-amber-200">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <p className="mt-4 animate-fade-in text-[15px] leading-8 text-slate-200">{text}</p>
      )}
    </section>
  );
}
