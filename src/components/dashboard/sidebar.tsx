"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Dashboard", href: "/", icon: "grid" },
  { label: "Applications", href: "/applications", icon: "briefcase" },
  { label: "Settings", href: "#", icon: "settings" },
] as const;

function NavIcon({ name }: { name: (typeof navigation)[number]["icon"] }) {
  if (name === "grid") {
    return (
      <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    );
  }

  if (name === "briefcase") {
    return (
      <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20h-2v-.48A1.7 1.7 0 0 0 12.36 18a1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.4 15a1.7 1.7 0 0 0-1.56-1.03H7.36v-2h.48A1.7 1.7 0 0 0 9.4 10.9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.42-1.42.06.06A1.7 1.7 0 0 0 12.36 8a1.7 1.7 0 0 0 1.03-1.56V6h2v.48A1.7 1.7 0 0 0 16.44 8a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19.4 10.9a1.7 1.7 0 0 0 1.56 1.03H21v2h-.48A1.7 1.7 0 0 0 19.4 15Z" />
    </svg>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-slate-200 bg-white lg:min-h-screen lg:w-60 lg:border-r lg:border-b-0 xl:w-64">
      <div className="flex items-center justify-between px-4 py-4 lg:h-20 lg:border-b lg:border-slate-200 lg:px-6">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
            JT
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-950">JobTrack</span>
        </div>
      </div>

      <nav aria-label="Primary navigation" className="overflow-x-auto px-3 pb-3 lg:px-4 lg:py-5">
        <ul className="flex gap-1 lg:block lg:space-y-1">
          {navigation.map((item) => (
            <li className="shrink-0" key={item.label}>
              <Link
                aria-current={
                  item.href !== "#" && (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                    ? "page"
                    : undefined
                }
                href={item.href}
                className={
                  item.href !== "#" && (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                    ? "flex min-h-11 items-center gap-3 rounded-xl bg-indigo-50 px-3 text-sm font-semibold text-indigo-700 lg:px-4"
                    : "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 lg:px-4"
                }
              >
                <NavIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
