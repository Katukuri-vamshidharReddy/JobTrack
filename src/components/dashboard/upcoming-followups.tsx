import type { Followup } from "./mock-data";

const toneStyles = {
  indigo: "bg-indigo-50 text-indigo-700",
  amber: "bg-amber-50 text-amber-800",
  emerald: "bg-emerald-50 text-emerald-700",
};

function formatFollowupDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone: "Europe/Berlin",
  }).format(new Date(`${date}T12:00:00`));
}

export function UpcomingFollowups({ followups }: { followups: Followup[] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm" aria-labelledby="followups-heading">
      <div className="border-b border-slate-100 px-5 py-5">
        <h2 className="font-semibold text-slate-950" id="followups-heading">Upcoming Follow-ups</h2>
        <p className="mt-1 text-xs text-slate-500">Next actions in Europe/Berlin</p>
      </div>

      <ul className="divide-y divide-slate-100">
        {followups.map((followup) => (
          <li className="flex items-center gap-3 px-5 py-4" key={`${followup.company}-${followup.date}`}>
            <div className={`flex size-11 shrink-0 flex-col items-center justify-center rounded-xl text-xs font-semibold ${toneStyles[followup.tone]}`}>
              <span>{new Intl.DateTimeFormat("en-GB", { day: "2-digit", timeZone: "Europe/Berlin" }).format(new Date(`${followup.date}T12:00:00`))}</span>
              <span className="text-[10px] uppercase">
                {new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "Europe/Berlin" }).format(new Date(`${followup.date}T12:00:00`))}
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-950">{followup.company}</p>
              <p className="mt-0.5 truncate text-xs text-slate-500">{followup.role}</p>
              <p className="mt-1 text-xs font-medium text-slate-600">{formatFollowupDate(followup.date)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
