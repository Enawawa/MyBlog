import type { Metadata } from "next";
import Link from "next/link";
import ArticlePreviewCard from "@/components/studio/ArticlePreviewCard";
import RandomArticleButton from "@/components/studio/RandomArticleButton";
import { dailyArticles } from "@/lib/studio-content";

export const metadata: Metadata = { title: "Notes Room · 日常小记" };

export default function DailyPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-14 pt-8 md:px-6 md:pt-10">
      <header className="desk-panel mb-6 p-6 md:p-8">
        <p className="mb-2 text-xs uppercase tracking-[0.24em] text-slate-400">
          Studio Room / Notes
        </p>
        <h1 className="mb-3 text-3xl font-semibold text-sheen md:text-5xl">日常小记</h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
          从山路、食堂到跑步机按钮，这里收纳“普通一天里不普通的观察”。
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <RandomArticleButton
            label="随机打开一篇日常"
            articles={dailyArticles.map((item) => ({
              slug: item.slug,
              title: item.title,
            }))}
          />
          <Link
            href="/thoughts"
            className="rounded-full border border-fuchsia-300/35 bg-fuchsia-500/10 px-4 py-2 text-sm text-fuchsia-100 transition hover:bg-fuchsia-500/20"
          >
            前往碎片档案 →
          </Link>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dailyArticles.map((article, index) => (
          <ArticlePreviewCard
            key={article.slug}
            article={article}
            tilt={index % 3 === 0 ? "a" : index % 2 === 0 ? "b" : "none"}
          />
        ))}
      </section>

      <footer className="mt-12 border-t border-white/10 py-6 text-center text-xs text-slate-500">
        写作不是结论仓库，而是观察力训练。
      </footer>
    </main>
  );
}
