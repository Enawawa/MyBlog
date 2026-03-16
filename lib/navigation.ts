export type NavCategoryKey = "personal" | "tools" | "games";

export interface NavItem {
  title: string;
  href: string;
  description: string;
  icon: string;
  cta: string;
  external?: boolean;
}

export interface NavCategory {
  title: string;
  href: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  items: NavItem[];
}

export const CATEGORY_ORDER: NavCategoryKey[] = ["personal", "tools", "games"];

export const NAV_STRUCTURE: Record<NavCategoryKey, NavCategory> = {
  personal: {
    title: "Personal",
    href: "/personal",
    description: "Writing, notes, personal context, and side projects.",
    seoTitle: "Personal Writing, Notes, and Creative Projects",
    seoDescription:
      "Browse personal blog posts, notes, project highlights, and experiments in one curated space.",
    items: [
      {
        title: "Blog",
        href: "/daily",
        description: "Long-form personal posts and stories.",
        icon: "📝",
        cta: "Read posts",
      },
      {
        title: "Notes",
        href: "/thoughts",
        description: "Short reflections and quick fragments.",
        icon: "📓",
        cta: "View notes",
      },
      {
        title: "About",
        href: "/personal#about",
        description: "Background, focus areas, and current interests.",
        icon: "👤",
        cta: "Learn more",
      },
      {
        title: "Projects",
        href: "/clipboard",
        description: "Featured project: real-time shared clipboard.",
        icon: "📋",
        cta: "Open project",
      },
      {
        title: "Experiments",
        href: "/nonsense-poetry",
        description: "Creative interactive writing experiments.",
        icon: "🧪",
        cta: "Explore",
      },
    ],
  },
  tools: {
    title: "Tools",
    href: "/tools",
    description: "Utility products, AI generators, and developer helpers.",
    seoTitle: "Free Online AI Tools and Utilities",
    seoDescription:
      "A curated collection of useful AI tools, generators, and developer utilities.",
    items: [
      {
        title: "AI Tools",
        href: "/nonsense-poetry/generator",
        description: "Generate structured nonsense poetry from prompts.",
        icon: "🤖",
        cta: "Try AI tool",
      },
      {
        title: "Prompt Tools",
        href: "/nonsense-poetry",
        description: "Prompt ideas and generated content library.",
        icon: "💬",
        cta: "Open prompt tools",
      },
      {
        title: "Developer Tools",
        href: "/clipboard",
        description: "Share code snippets and notes in real-time rooms.",
        icon: "🧰",
        cta: "Use now",
      },
      {
        title: "Utility Tools",
        href: "/trending.html",
        description: "A practical inspiration board for design workflows.",
        icon: "🛠️",
        cta: "Open utilities",
      },
      {
        title: "Online Generators",
        href: "/nonsense-poetry/generator",
        description: "Instant web-based generator for creative output.",
        icon: "✨",
        cta: "Generate",
      },
    ],
  },
  games: {
    title: "Games",
    href: "/games",
    description: "Playable web and mini games with interactive demos.",
    seoTitle: "Play Free Web Games and Interactive Demos",
    seoDescription:
      "Play browser mini games, web arcade experiences, and interactive demo experiments.",
    items: [
      {
        title: "Web Games",
        href: "/games/stack-tower.html",
        description: "3D browser game experiences built for quick play.",
        icon: "🌐",
        cta: "Play web games",
      },
      {
        title: "Mini Games",
        href: "/game",
        description: "Fast and lightweight mini game sessions.",
        icon: "🎮",
        cta: "Play mini games",
      },
      {
        title: "Experiments / Interactive Demos",
        href: "/games/kitchen-defense.html",
        description: "Experimental game mechanics and interactive demos.",
        icon: "🕹️",
        cta: "Launch demo",
      },
      {
        title: "Arcade Racing",
        href: "/games/racing-drift.html",
        description: "Quick drift-style racing challenge in the browser.",
        icon: "🏎️",
        cta: "Start racing",
      },
      {
        title: "Rhythm Play",
        href: "/games/rhythm-bounce.html",
        description: "Music-driven timing and jumping challenge.",
        icon: "🎵",
        cta: "Play rhythm",
      },
    ],
  },
};

export const CATEGORY_ENTRIES = CATEGORY_ORDER.map((key) => ({
  key,
  ...NAV_STRUCTURE[key],
}));
