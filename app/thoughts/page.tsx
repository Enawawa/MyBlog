import type { Metadata } from "next";
import Link from "next/link";
import ArticlePreviewCard from "@/components/studio/ArticlePreviewCard";
import RandomThoughtButton from "@/components/studio/RandomThoughtButton";
import {
  thinkingSignals,
  thoughtArticles,
  tinyIdeas,
} from "@/lib/studio-content";

export const metadata: Metadata = { title: "Archive Room · 碎片感受" };

export default function ThoughtsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-14 pt-8 md:px-6 md:pt-10">
      <header className="desk-panel mb-6 p-6 md:p-8">
        <p className="mb-2 text-xs uppercase tracking-[0.24em] text-slate-400">
          Archive Room / Thoughts
        </p>
        <h1 className="mb-3 text-3xl font-semibold text-sheen md:text-5xl">碎片感受</h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
          这里像档案抽屉，收藏那些不急着给答案、但值得反复回看的句子。
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_220px]">
          <RandomThoughtButton thoughts={thinkingSignals} />
          <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-400">
              tiny ideas
            </p>
            <p className="text-sm leading-7 text-slate-200">{tinyIdeas[0]}</p>
          </div>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {thoughtArticles.map((article, index) => (
          <ArticlePreviewCard
            key={article.slug}
            article={article}
            tilt={index % 2 === 0 ? "a" : "b"}
          />
        ))}
      </section>

      <footer className="mt-12 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 py-6 text-xs text-slate-500">
        <span>“独立思考”不是口号，是长期练习。</span>
        <Link href="/daily" className="text-cyan-200 transition hover:text-cyan-100">
          去看日常观察 →
        </Link>
      </footer>
    </main>
  );
}
