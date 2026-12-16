import type { ApplicationStatus } from "@/types/application";

const badgeStyles: Record<ApplicationStatus, string> = {
  "Saved / Interested": "bg-slate-100 text-slate-700",
  Applied: "bg-blue-50 text-blue-700",
  Assessment: "bg-violet-50 text-violet-700",
  Interview: "bg-amber-50 text-amber-800",
  Offer: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
  Withdrawn: "bg-slate-100 text-slate-600",
  "Position Closed": "bg-slate-100 text-slate-600",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyles[status]}`}>
      {status}
    </span>
  );
}
