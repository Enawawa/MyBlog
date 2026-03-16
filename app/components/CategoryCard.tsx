import Link from "next/link";
import type { NavItem } from "@/lib/navigation";

interface CategoryCardProps {
  item: NavItem;
}

function CardInner({ item }: CategoryCardProps) {
  return (
    <div className="glass rounded-2xl p-5 h-full glass-hover border-white/10 flex flex-col gap-4">
      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
        <span role="img" aria-hidden="true">
          {item.icon}
        </span>
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-slate-100">{item.title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
      </div>
      <span className="mt-auto text-sm font-medium text-indigo-300">{item.cta} →</span>
    </div>
  );
}

export default function CategoryCard({ item }: CategoryCardProps) {
  const isExternal = item.external || item.href.startsWith("http");
  if (isExternal) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer noopener" className="group block h-full">
        <CardInner item={item} />
      </a>
    );
  }

  return (
    <Link href={item.href} className="group block h-full">
      <CardInner item={item} />
    </Link>
  );
}
