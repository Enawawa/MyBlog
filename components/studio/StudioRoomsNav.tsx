"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { studioRooms } from "@/lib/studio-content";

function isRoomActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/daily") return pathname === "/daily" || pathname.startsWith("/notes/");
  if (href.startsWith("/#")) return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function StudioRoomsNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Studio rooms"
      className="flex items-center gap-2 overflow-x-auto pb-1 pr-1"
    >
      {studioRooms.map((room) => {
        const active = isRoomActive(pathname, room.href);
        return (
          <Link
            key={room.id}
            href={room.href}
            className={`room-chip ${active ? "room-chip-active" : ""}`}
            title={`${room.label} · ${room.subtitle}`}
          >
            <span className="text-base">{room.icon}</span>
            <span className="leading-tight">
              <strong className="block text-xs md:text-sm">{room.label}</strong>
              <span className="block text-[10px] md:text-xs text-slate-400">
                {room.subtitle}
              </span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
