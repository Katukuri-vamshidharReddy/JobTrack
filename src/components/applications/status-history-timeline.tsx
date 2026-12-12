import type { ApplicationStatusEvent } from "@/components/dashboard/mock-data";

type StatusHistoryTimelineProps = {
  events: ApplicationStatusEvent[];
};

const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Berlin",
});

export function StatusHistoryTimeline({ events }: StatusHistoryTimelineProps) {
  const sortedEvents = [...events].sort(
    (first, second) =>
      new Date(second.occurredAt).getTime() -
      new Date(first.occurredAt).getTime(),
  );

  if (sortedEvents.length === 0) {
    return (
      <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
        No status history recorded yet.
      </p>
    );
  }

  return (
    <ol aria-label="Status history" className="space-y-0">
      {sortedEvents.map((event, index) => {
        const timestamp = new Date(event.occurredAt);
        const formattedDate = Number.isNaN(timestamp.getTime())
          ? event.occurredAt
          : dateTimeFormatter.format(timestamp);

        return (
          <li className="relative flex gap-3 pb-5 last:pb-0" key={event.id}>
            {index < sortedEvents.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[5px] top-3 h-full w-px bg-slate-200"
              />
            )}
            <span
              aria-hidden="true"
              className="relative mt-1.5 size-3 shrink-0 rounded-full border-2 border-indigo-500 bg-white"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900">
                {event.previousStatus ? (
                  <>
                    {event.previousStatus}
                    <span aria-hidden="true" className="px-2 text-slate-400">
                      →
                    </span>
                    <span className="sr-only"> to </span>
                    {event.newStatus}
                  </>
                ) : (
                  <>
                    Initial status: <span>{event.newStatus}</span>
                  </>
                )}
              </p>
              <time
                className="mt-1 block text-xs text-slate-500"
                dateTime={event.occurredAt}
              >
                {formattedDate} (Europe/Berlin)
              </time>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
