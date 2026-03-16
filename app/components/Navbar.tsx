"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORY_ENTRIES, type NavCategoryKey } from "@/lib/navigation";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<NavCategoryKey, boolean>>({
    personal: true,
    tools: false,
    games: false,
  });

  const toggleSection = (key: NavCategoryKey) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <header className="fixed top-0 w-full z-50 glass border-t-0 border-x-0">
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold hover:opacity-80 transition-opacity">
          Double&apos;s Blog
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm min-w-0 whitespace-nowrap">
          {CATEGORY_ENTRIES.map((category) => (
            <div key={category.key} className="relative group">
              <Link
                href={category.href}
                className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {category.title}
              </Link>
              <div className="absolute top-full left-0 pt-2 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200">
                <div className="w-80 rounded-xl glass border border-white/10 p-2 shadow-2xl">
                  {category.items.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 hover:bg-white/10 transition-colors"
                    >
                      <p className="text-sm text-slate-100 font-medium">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link
            href="/search"
            className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
          >
            Search
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[rgba(15,23,42,0.95)] backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-4 py-3 space-y-2">
            {CATEGORY_ENTRIES.map((category) => (
              <div key={category.key} className="rounded-xl border border-white/10 bg-white/5">
                <button
                  type="button"
                  className="w-full px-4 py-3 text-left flex items-center justify-between"
                  onClick={() => toggleSection(category.key)}
                >
                  <span className="text-sm font-medium text-slate-100">{category.title}</span>
                  <span className="text-slate-500">{expanded[category.key] ? "−" : "+"}</span>
                </button>
                {expanded[category.key] && (
                  <div className="px-2 pb-2 space-y-1">
                    <Link
                      href={category.href}
                      className="block rounded-lg px-3 py-2 text-sm text-indigo-300 hover:bg-indigo-500/10"
                      onClick={() => setMobileOpen(false)}
                    >
                      {category.title} overview
                    </Link>
                    {category.items.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/search"
              className="block px-4 py-3 rounded-xl text-sm border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              onClick={() => setMobileOpen(false)}
            >
              Search
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
