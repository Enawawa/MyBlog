import Link from "next/link";
import type { NavCategoryKey } from "@/lib/navigation";
import { NAV_STRUCTURE } from "@/lib/navigation";
import CategoryCard from "./CategoryCard";

interface CategoryLandingPageProps {
  categoryKey: NavCategoryKey;
}

export default function CategoryLandingPage({ categoryKey }: CategoryLandingPageProps) {
  const category = NAV_STRUCTURE[categoryKey];

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-10">
      <section className="pt-8">
        <p className="text-sm uppercase tracking-wide text-slate-500">{category.title}</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 text-slate-100">{category.title} Collection</h1>
        <p className="text-slate-400 mt-4 max-w-2xl">{category.description}</p>
      </section>

      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {category.items.map((item) => (
            <CategoryCard key={`${categoryKey}-${item.title}`} item={item} />
          ))}
        </div>
      </section>

      {categoryKey === "personal" && (
        <section id="about" className="glass rounded-2xl p-6 border border-white/10">
          <h2 className="text-2xl font-semibold text-slate-100">About</h2>
          <p className="mt-3 text-slate-400 leading-relaxed">
            This space combines blog posts, short notes, project updates, and creative experiments
            into one personal knowledge base.
          </p>
        </section>
      )}

      <section className="border-t border-white/5 pt-8">
        <Link href="/" className="text-sm text-indigo-300 hover:text-indigo-200 transition-colors">
          ← Back to homepage
        </Link>
      </section>
    </main>
  );
}
