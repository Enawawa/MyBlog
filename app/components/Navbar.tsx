"use client";

import Link from "next/link";
import { useState } from "react";

type NavTone = "rose" | "violet" | "amber" | "emerald";

type NavItem = {
  label: string;
  href: string;
  tone: NavTone;
  external?: boolean;
};

type NavGroup = {
  id: string;
  title: string;
  emoji: string;
  items: NavItem[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    id: "writing",
    title: "文字角落",
    emoji: "✍️",
    items: [
      { label: "首页", href: "/", tone: "violet" },
      { label: "日常小记", href: "/daily", tone: "violet" },
      { label: "碎片感受", href: "/thoughts", tone: "violet" },
    ],
  },
  {
    id: "studio",
    title: "创作实验室",
    emoji: "🎨",
    items: [
      { label: "📜 废话文学", href: "/nonsense-poetry", tone: "rose" },
      { label: "📋 共享剪贴板", href: "/clipboard", tone: "rose" },
    ],
  },
  {
    id: "play",
    title: "游乐场",
    emoji: "🕹️",
    items: [
      { label: "🎮 飞跃小鸟", href: "/game", tone: "amber" },
      { label: "🕹️ 3D游戏", href: "/#games", tone: "amber" },
    ],
  },
  {
    id: "inspiration",
    title: "灵感展厅",
    emoji: "✨",
    items: [{ label: "✦ 设计灵感", href: "/trending.html", tone: "emerald", external: true }],
  },
];

const TONE_CLASS: Record<NavTone, string> = {
  rose: "painter-pill-rose",
  violet: "painter-pill-violet",
  amber: "painter-pill-amber",
  emerald: "painter-pill-emerald",
};

const INITIAL_GROUP_STATE = NAV_GROUPS.reduce<Record<string, boolean>>((state, group) => {
  state[group.id] = true;
  return state;
}, {});

function MenuItem({ item }: { item: NavItem }) {
  const className = `painter-pill ${TONE_CLASS[item.tone]}`;

  if (item.external) {
    return (
      <a href={item.href} className={className}>
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(INITIAL_GROUP_STATE);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  return (
    <header className="fixed top-0 w-full z-50 painter-header border-t-0 border-x-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-xl font-semibold tracking-wide hover:opacity-85 transition-opacity">
            Double&apos;s Atelier
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="painter-toggle-btn"
            aria-expanded={menuOpen}
            aria-controls="topbar-menu"
          >
            {menuOpen ? "收起菜单" : "展开菜单"}
          </button>
        </div>
      </div>

      <div
        id="topbar-menu"
        className={`absolute top-full inset-x-0 transition-all duration-300 ${
          menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 pb-4">
          <div className="painter-menu-panel space-y-3">
            {NAV_GROUPS.map((group) => {
              const isExpanded = expandedGroups[group.id];

              return (
                <section key={group.id} className="painter-group">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between text-left px-2"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isExpanded}
                  >
                    <span className="text-sm sm:text-base font-medium text-white/90">
                      {group.emoji} {group.title}
                    </span>
                    <span
                      className={`text-white/70 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    >
                      ⌃
                    </span>
                  </button>
                  {isExpanded ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <MenuItem key={item.href} item={item} />
                      ))}
                    </div>
                  ) : null}
                </section>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
