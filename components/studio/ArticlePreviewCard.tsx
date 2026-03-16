import Link from "next/link";
import type { StudioArticle } from "@/lib/studio-content";

interface ArticlePreviewCardProps {
  article: StudioArticle;
  tilt?: "none" | "a" | "b";
}

export default function ArticlePreviewCard({
  article,
  tilt = "none",
}: ArticlePreviewCardProps) {
  const tiltClass =
    tilt === "a" ? "desk-note-tilt-a" : tilt === "b" ? "desk-note-tilt-b" : "";

  return (
    <Link
      href={`/notes/${article.slug}`}
      className={`desk-note group block h-full ${tiltClass}`}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
          {article.track}
        </span>
        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-xs text-slate-200">
          {article.readTime} min
        </span>
      </div>
      <h3 className="mb-2 text-lg font-semibold leading-snug text-slate-100 transition group-hover:text-orange-100">
        {article.title}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-300">{article.summary}</p>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{article.updatedAt}</span>
        <span className="text-base">{article.heroVisual}</span>
      </div>
    </Link>
  );
}
