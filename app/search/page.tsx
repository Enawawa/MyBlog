import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_ENTRIES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Search | Double's Blog",
  description: "Browse and quickly navigate all major sections and subcategories.",
};

export default function SearchPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12 space-y-8">
      <section className="pt-8">
        <h1 className="text-4xl font-bold text-slate-100">Search</h1>
        <p className="mt-3 text-slate-400">
          Quick index of all categories and destination pages.
        </p>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {CATEGORY_ENTRIES.map((category) => (
          <div key={category.key} className="glass rounded-2xl p-5 space-y-4">
            <Link href={category.href} className="text-lg font-semibold text-slate-100 hover:text-indigo-300 transition-colors">
              {category.title}
            </Link>
            <div className="space-y-2">
              {category.items.map((item) => (
                <Link key={item.title} href={item.href} className="block text-sm text-slate-400 hover:text-slate-200 transition-colors">
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
