import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExpandableThought from "@/components/studio/ExpandableThought";
import ReadingProgress from "@/components/studio/ReadingProgress";
import {
  getArticleBySlug,
  studioArticles,
  type ArticleBlock,
} from "@/lib/studio-content";

interface NotePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return studioArticles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: NotePageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    return {
      title: "Not Found",
    };
  }
  return {
    title: article.title,
    description: article.summary,
  };
}

function renderBlock(block: ArticleBlock, index: number) {
  if (block.type === "paragraph") {
    return (
      <p key={`${block.type}-${index}`} className="text-[17px] leading-9 text-slate-200">
        {block.text}
      </p>
    );
  }

  if (block.type === "quote") {
    return (
      <blockquote key={`${block.type}-${index}`}>
        {block.text}
        {block.source && <span className="ml-2 text-xs text-slate-300">{block.source}</span>}
      </blockquote>
    );
  }

  if (block.type === "highlight") {
    return (
      <p
        key={`${block.type}-${index}`}
        className="rounded-xl border border-fuchsia-200/25 bg-fuchsia-500/10 px-4 py-3 text-base leading-8 text-fuchsia-100"
      >
        {block.text}
      </p>
    );
  }

  if (block.type === "sketch") {
    return (
      <figure
        key={`${block.type}-${index}`}
        className="rounded-2xl border border-cyan-200/20 bg-cyan-500/5 p-4"
      >
        <figcaption className="mb-3 text-sm font-medium text-cyan-100">
          {block.title}
        </figcaption>
        <pre className="overflow-x-auto text-sm leading-7 text-cyan-50">{block.lines.join("\n")}</pre>
        {block.caption && (
          <p className="mt-3 text-xs leading-6 text-cyan-100/80">{block.caption}</p>
        )}
      </figure>
    );
  }

  return <ExpandableThought key={`${block.type}-${index}`} title={block.title} text={block.text} />;
}

export default function NotePage({ params }: NotePageProps) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = studioArticles
    .filter((item) => item.slug !== article.slug && item.track === article.track)
    .slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <main className="mx-auto max-w-6xl px-4 pb-14 pt-8 md:px-6 md:pt-10">
        <header className="desk-panel relative overflow-hidden p-6 md:p-9">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-orange-300/30 to-fuchsia-300/20 blur-2xl"
            aria-hidden
          />
          <p className="mb-2 text-xs uppercase tracking-[0.24em] text-slate-400">
            {article.heroLabel}
          </p>
          <h1 className="mb-3 max-w-3xl text-3xl font-semibold leading-tight text-white md:text-5xl">
            {article.title}
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            {article.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="rounded-full border border-white/20 px-3 py-1">
              mood · {article.mood}
            </span>
            <span className="rounded-full border border-white/20 px-3 py-1">
              read · {article.readTime} min
            </span>
            <span className="rounded-full border border-white/20 px-3 py-1">
              updated · {article.updatedAt}
            </span>
            <span className="text-2xl">{article.heroVisual}</span>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]">
          <article className="desk-panel p-6 md:p-10">
            <p className="mb-6 text-xl leading-9 text-amber-100 md:text-2xl md:leading-10">
              {article.openingLine}
            </p>
            <div className="ink-divider mb-8" />
            <div className="story-prose space-y-6">
              {article.blocks.map((block, index) => renderBlock(block, index))}
            </div>

            <footer className="mt-10 border-t border-white/10 pt-6">
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                Continue Exploring
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/daily"
                  className="rounded-full border border-cyan-300/40 bg-cyan-500/10 px-3 py-1.5 text-xs text-cyan-100 transition hover:bg-cyan-500/20"
                >
                  日常小记
                </Link>
                <Link
                  href="/thoughts"
                  className="rounded-full border border-fuchsia-300/40 bg-fuchsia-500/10 px-3 py-1.5 text-xs text-fuchsia-100 transition hover:bg-fuchsia-500/20"
                >
                  碎片感受
                </Link>
                <Link
                  href="/"
                  className="rounded-full border border-white/30 bg-white/5 px-3 py-1.5 text-xs text-slate-100 transition hover:bg-white/10"
                >
                  返回工作台
                </Link>
              </div>
            </footer>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:h-fit">
            <section className="desk-note">
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                Margin Notes
              </p>
              <div className="space-y-2">
                {article.marginNotes.map((note) => (
                  <div
                    key={note.title}
                    className="rounded-lg border border-white/15 bg-white/[0.03] p-3"
                  >
                    <h3 className="mb-1 text-sm font-medium text-slate-100">{note.title}</h3>
                    <p className="text-xs leading-6 text-slate-300">{note.content}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="desk-note">
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                Related Notes
              </p>
              <ul className="space-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/notes/${item.slug}`}
                      className="block rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-slate-200 transition hover:border-white/30 hover:bg-white/[0.06]"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
