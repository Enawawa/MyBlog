import type { ReactNode } from "react";

type Tilt = "none" | "a" | "b";

interface DeskCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  className?: string;
  tilt?: Tilt;
  children: ReactNode;
}

function getTiltClass(tilt: Tilt) {
  if (tilt === "a") return "desk-note-tilt-a";
  if (tilt === "b") return "desk-note-tilt-b";
  return "";
}

export default function DeskCard({
  title,
  subtitle,
  badge,
  className = "",
  tilt = "none",
  children,
}: DeskCardProps) {
  return (
    <article className={`desk-note ${getTiltClass(tilt)} ${className}`}>
      {(badge || subtitle) && (
        <div className="mb-3 flex items-center justify-between gap-3 text-xs">
          {subtitle ? <span className="text-slate-300/90">{subtitle}</span> : <span />}
          {badge && (
            <span className="rounded-full border border-white/20 bg-white/5 px-2 py-0.5 text-[11px] text-amber-200">
              {badge}
            </span>
          )}
        </div>
      )}
      <h3 className="mb-3 text-lg font-semibold text-slate-100">{title}</h3>
      {children}
    </article>
  );
}
