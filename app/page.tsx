import Link from "next/link";
import CategoryCard from "./components/CategoryCard";
import { CATEGORY_ENTRIES } from "@/lib/navigation";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-14">
      <section className="pt-8">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Double&apos;s Hub</h1>
        <p className="mt-4 text-slate-400 max-w-2xl">
          A clean information architecture with categorized navigation for personal content, tools,
          and games.
        </p>
      </section>

      {CATEGORY_ENTRIES.map((category) => (
        <section key={category.key} id={category.key} className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-100">{category.title}</h2>
              <p className="text-sm text-slate-500 mt-1">{category.description}</p>
            </div>
            <Link href={category.href} className="text-sm text-indigo-300 hover:text-indigo-200 transition-colors">
              View all {category.title.toLowerCase()} →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {category.items.map((item) => (
              <CategoryCard key={`${category.key}-${item.title}`} item={item} />
            ))}
          </div>
        </section>
      ))}

      <footer className="py-8 text-center text-slate-600 text-sm border-t border-white/5">
        <p>Copyright &copy; 2024 Double All Rights Reserved.</p>
      </footer>
    </main>
  );
}
