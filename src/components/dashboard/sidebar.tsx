"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState } from "react";
import {
  signOutAction,
  type SignOutActionState,
} from "@/app/(protected)/actions";

const navigation = [
  { label: "Dashboard", href: "/", icon: "grid" },
  { label: "Applications", href: "/applications", icon: "briefcase" },
] as const;

type IconName = (typeof navigation)[number]["icon"] | "signOut";

const initialSignOutState: SignOutActionState = {};

function NavIcon({ name }: { name: IconName }) {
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

  if (name === "signOut") {
    return (
      <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path d="M10 17l5-5-5-5M15 12H3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return null;
}

export function Sidebar() {
  const pathname = usePathname();
  const [signOutState, formAction, isPending] = useActionState(
    signOutAction,
    initialSignOutState,
  );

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
                  (item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href))
                    ? "page"
                    : undefined
                }
                href={item.href}
                className={
                  (item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href))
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

      <form
        action={formAction}
        aria-busy={isPending}
        className="border-t border-slate-100 px-3 py-3 lg:mx-4 lg:px-0"
      >
        <button
          className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 lg:px-4"
          disabled={isPending}
          type="submit"
        >
          <NavIcon name="signOut" />
          <span>{isPending ? "Signing out..." : "Sign out"}</span>
        </button>
        {signOutState.error && (
          <p
            aria-live="polite"
            className="px-3 pt-2 text-sm text-red-700 lg:px-4"
            role="alert"
          >
            {signOutState.error}
          </p>
        )}
      </form>
    </aside>
  );
}
