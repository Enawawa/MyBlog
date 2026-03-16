"use client";

import { useState } from "react";

interface RandomThoughtButtonProps {
  thoughts: string[];
}

function pickRandom<T>(items: T[], current: T) {
  if (items.length <= 1) return current;
  let next = current;
  while (next === current) {
    next = items[Math.floor(Math.random() * items.length)];
  }
  return next;
}

export default function RandomThoughtButton({ thoughts }: RandomThoughtButtonProps) {
  const [activeThought, setActiveThought] = useState(thoughts[0] ?? "暂无新想法。");

  const generate = () => {
    setActiveThought((prev) => pickRandom(thoughts, prev));
  };

  return (
    <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
      <button
        type="button"
        onClick={generate}
        className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-300/45 bg-orange-500/10 px-3 py-1.5 text-xs font-medium text-orange-200 transition hover:bg-orange-500/20"
      >
        🎲 random thought
      </button>
      <p key={activeThought} className="animate-fade-in text-sm leading-relaxed text-slate-200">
        {activeThought}
      </p>
    </div>
  );
}
