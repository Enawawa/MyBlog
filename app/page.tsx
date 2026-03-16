import Link from "next/link";
import ArticlePreviewCard from "@/components/studio/ArticlePreviewCard";
import DeskCard from "@/components/studio/DeskCard";
import RandomArticleButton from "@/components/studio/RandomArticleButton";
import RandomThoughtButton from "@/components/studio/RandomThoughtButton";
import {
  bookmarkShelf,
  failureLog,
  nowStatus,
  recentExperiments,
  studioArticles,
  thinkingSignals,
  tinyIdeas,
} from "@/lib/studio-content";

const featured = studioArticles.slice(0, 4);

const deskRooms = [
  {
    title: "Tools Room",
    icon: "📋",
    href: "/clipboard",
    desc: "共享剪贴板 · 实时同步文本与图片。",
  },
  {
    title: "Play Room",
    icon: "🎮",
    href: "/game",
    desc: "飞跃小鸟 · 用节奏重启注意力。",
  },
  {
    title: "Poetry Room",
    icon: "📜",
    href: "/nonsense-poetry",
    desc: "废话文学生成器 · 荒诞与幽默的练习场。",
  },
  {
    title: "Inspiration Shelf",
    icon: "✦",
    href: "/trending.html",
    desc: "设计灵感收集页 · 常看常新。",
  },
];

export default function Home() {
  return (
    <main className="pb-20">
      <section className="mx-auto max-w-6xl px-4 pt-10 md:px-6 md:pt-14">
        <div className="desk-panel bg-desk-noise p-6 md:p-8">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-slate-400">
            Creative Desk · Personal Lab
          </p>
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-sheen md:text-5xl">
            欢迎来到我的数字工作台：
            <br className="hidden md:block" />
            不是文章列表，而是思考现场。
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            这里像一张被摊开的桌面：正在进行的实验、刚写下的片段、失败记录、还没成熟的想法，
            一起被摆在同一个空间里。
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <RandomArticleButton
              articles={studioArticles.map((article) => ({
                slug: article.slug,
                title: article.title,
              }))}
            />
            <Link
              href="/daily"
              className="rounded-full border border-cyan-300/45 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-400/20"
            >
              进入 Notes Room →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 md:grid-cols-12 md:px-6">
        <div className="space-y-4 md:col-span-7">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
            Workbench / Recent Notes
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((article, index) => (
              <ArticlePreviewCard
                key={article.slug}
                article={article}
                tilt={index % 3 === 0 ? "a" : index % 2 === 0 ? "b" : "none"}
              />
            ))}
          </div>
        </div>
        <div className="space-y-4 md:col-span-5">
          <DeskCard
            title={nowStatus.title}
            subtitle={nowStatus.subtitle}
            badge="LIVE"
            className="float-soft"
          >
            <ul className="space-y-2 text-sm leading-7 text-slate-200">
              {nowStatus.lines.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-1 text-xs text-amber-300">✎</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </DeskCard>
          <DeskCard title="What I’m Thinking" subtitle="随机抽一条思维线索" tilt="b">
            <RandomThoughtButton thoughts={thinkingSignals} />
          </DeskCard>
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-6xl gap-5 px-4 md:grid-cols-12 md:px-6">
        <div className="desk-panel p-5 md:col-span-5">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-slate-400">
            Recent Experiments
          </p>
          <div className="space-y-3">
            {recentExperiments.map((experiment) => (
              <div
                key={experiment.title}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-slate-100">
                    {experiment.title}
                  </h3>
                  <span className="text-xs text-orange-200">{experiment.status}</span>
                </div>
                <p className="text-xs leading-6 text-slate-300">{experiment.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="desk-panel p-5 md:col-span-4">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-slate-400">
            Tiny Ideas
          </p>
          <ul className="space-y-3 text-sm text-slate-200">
            {tinyIdeas.slice(0, 4).map((idea) => (
              <li key={idea} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                {idea}
              </li>
            ))}
          </ul>
        </div>

        <div className="desk-panel p-5 md:col-span-3">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-slate-400">
            Failure Log
          </p>
          <ul className="space-y-2 text-xs leading-6 text-slate-300">
            {failureLog.map((item) => (
              <li key={item} className="rounded-md border border-red-300/20 bg-red-500/5 p-2.5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4 md:px-6">
        <p className="mb-4 text-xs uppercase tracking-[0.24em] text-slate-400">
          Rooms / Side Quests
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deskRooms.map((room, index) => (
            <Link
              key={room.title}
              href={room.href}
              className={`desk-note ${index % 2 === 0 ? "desk-note-tilt-a" : "desk-note-tilt-b"}`}
            >
              <p className="mb-2 text-3xl">{room.icon}</p>
              <h3 className="mb-2 text-base font-semibold text-slate-100">{room.title}</h3>
              <p className="text-sm leading-6 text-slate-300">{room.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="about-room"
        className="mx-auto mt-12 max-w-6xl px-4 pb-10 md:px-6"
      >
        <div className="desk-panel p-6">
          <p className="mb-2 text-xs uppercase tracking-[0.24em] text-slate-400">
            About / Bookmarks Shelf
          </p>
          <p className="mb-5 max-w-3xl text-sm leading-7 text-slate-300">
            我希望这个站点像一个长期开放的工作室：可以记录未完成、展示失败、保留试验过程，
            而不是只呈现“完成品”。欢迎从任何房间进入。
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {bookmarkShelf.map((bookmark) => (
              <a
                key={bookmark.title}
                href={bookmark.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 bg-white/[0.03] p-4 transition hover:border-white/35 hover:bg-white/[0.06]"
              >
                <h3 className="mb-1 text-sm font-semibold text-slate-100">
                  {bookmark.title}
                </h3>
                <p className="text-xs leading-6 text-slate-300">{bookmark.note}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
