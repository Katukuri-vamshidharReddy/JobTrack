"use client";

import { useApplicationsContext } from "@/components/applications/application-state-provider";

type Kpi = {
  label: "Total Applications" | "Applied" | "Interviews" | "Offers";
  value: number;
  change: string;
  icon: "briefcase" | "send" | "calendar" | "award";
};

function KpiIcon({ name }: { name: Kpi["icon"] }) {
  const paths = {
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    send: (
      <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="m8.5 12-2 9 5.5-3 5.5 3-2-9" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      {paths[name]}
    </svg>
  );
}

export function KpiCard({ label, value, change, icon }: Kpi) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">{label}</p>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
          <KpiIcon name={icon} />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{change}</p>
    </article>
  );
}

export function ApplicationKpiCards() {
  const {
    state: { applications },
  } = useApplicationsContext();
  const total = applications.length;
  const applied = applications.filter(
    (application) => application.status === "Applied",
  ).length;

  const kpis: Kpi[] = [
    {
      label: "Total Applications",
      value: total,
      change: "Across all statuses",
      icon: "briefcase",
    },
    {
      label: "Applied",
      value: applied,
      change: `${total === 0 ? 0 : Math.round((applied / total) * 100)}% of total`,
      icon: "send",
    },
    {
      label: "Interviews",
      value: applications.filter(
        (application) => application.status === "Interview",
      ).length,
      change: "Current status",
      icon: "calendar",
    },
    {
      label: "Offers",
      value: applications.filter(
        (application) => application.status === "Offer",
      ).length,
      change: "Current status",
      icon: "award",
    },
  ];

  return (
    <section
      aria-label="Application statistics"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
    >
      {kpis.map((kpi) => (
        <KpiCard key={kpi.label} {...kpi} />
      ))}
    </section>
  );
}
