import { connection } from "next/server";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { RecentApplications } from "@/components/dashboard/recent-applications";
import { Sidebar } from "@/components/dashboard/sidebar";
import { UpcomingFollowups } from "@/components/dashboard/upcoming-followups";
import {
  kpis,
  recentApplications,
} from "@/components/dashboard/mock-data";

export default async function Home() {
  await connection();
  const currentDate = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Europe/Berlin",
  }).format(new Date());

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-1 text-sm font-medium text-slate-500">
                {currentDate}
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Welcome back. Here is the latest overview of your job search.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            >
              <svg
                aria-hidden="true"
                className="mr-2 size-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              Add Application
            </button>
          </header>

          <section aria-label="Application statistics" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {kpis.map((kpi) => (
              <KpiCard key={kpi.label} {...kpi} />
            ))}
          </section>

          <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <RecentApplications applications={recentApplications} />
            <UpcomingFollowups />
          </div>
        </div>
      </main>
    </div>
  );
}
