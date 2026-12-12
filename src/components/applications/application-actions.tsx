import type { ApplicationRecord } from "@/components/dashboard/mock-data";

type ApplicationActionsProps = {
  application: ApplicationRecord;
  onEdit: (application: ApplicationRecord, trigger: HTMLButtonElement) => void;
  onDelete: (application: ApplicationRecord, trigger: HTMLButtonElement) => void;
};

export function ApplicationActions({
  application,
  onEdit,
  onDelete,
}: ApplicationActionsProps) {
  return (
    <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3 md:border-0 md:pt-0">
      <button
        type="button"
        onClick={(event) => onEdit(application, event.currentTarget)}
        aria-label={`Edit ${application.company} — ${application.jobTitle}`}
        className="min-h-10 rounded-lg px-3 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
      >
        Edit
      </button>
      <button
        type="button"
        onClick={(event) => onDelete(application, event.currentTarget)}
        aria-label={`Delete ${application.company} — ${application.jobTitle}`}
        className="min-h-10 rounded-lg px-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
      >
        Delete
      </button>
    </div>
  );
}
