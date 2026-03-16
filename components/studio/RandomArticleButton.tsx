"use client";

import { useRouter } from "next/navigation";

interface ArticleTarget {
  slug: string;
  title: string;
}

interface RandomArticleButtonProps {
  label?: string;
  articles: ArticleTarget[];
}

export default function RandomArticleButton({
  label = "打开随机文章",
  articles,
}: RandomArticleButtonProps) {
  const router = useRouter();

  const openRandom = () => {
    if (!articles.length) return;
    const random = articles[Math.floor(Math.random() * articles.length)];
    router.push(`/notes/${random.slug}`);
  };

  return (
    <button
      type="button"
      onClick={openRandom}
      className="group inline-flex items-center gap-2 rounded-full border border-fuchsia-300/45 bg-fuchsia-500/10 px-4 py-2 text-sm font-medium text-fuchsia-100 transition hover:bg-fuchsia-500/20"
    >
      <span className="transition-transform group-hover:rotate-6">🪄</span>
      {label}
    </button>
  );
}
