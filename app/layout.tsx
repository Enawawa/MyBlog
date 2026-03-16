import type { Metadata } from "next";
import Link from "next/link";
import StudioRoomsNav from "@/components/studio/StudioRoomsNav";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Double’s Studio",
    template: "%s · Double’s Studio",
  },
  description: "A personal digital universe built as a creative desk and idea lab.",
};

function StudioHeader() {
  return (
    <header className="studio-header sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-3 md:px-6">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <Link href="/" className="group">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
              Personal Digital Universe
            </p>
            <h1 className="text-xl font-semibold text-white transition-colors group-hover:text-amber-200 md:text-2xl">
              Double&apos;s Creative Desk
            </h1>
          </Link>
          <p className="scribble-tag">designer · hacker · thinker</p>
        </div>
        <StudioRoomsNav />
      </div>
    </header>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="studio-body min-h-screen antialiased">
        <div className="studio-grid-bg" aria-hidden />
        <StudioHeader />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
