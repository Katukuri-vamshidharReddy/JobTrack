"use client";

import Link from "next/link";
import { useApplicationsContext } from "@/components/applications/application-state-provider";
import { StatusBadge } from "./status-badge";

function formatDate(date: string) {
  if (!date) return "Not applied";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function RecentApplications() {
  const {
    state: { applications: allApplications },
  } = useApplicationsContext();
  const applications = allApplications.slice(0, 5);

  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm" aria-labelledby="recent-heading">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-5 sm:px-6">
        <div>
          <h2 className="font-semibold text-slate-950" id="recent-heading">Recent Applications</h2>
          <p className="mt-1 text-xs text-slate-500">Recently added applications</p>
        </div>
        <Link
          href="/applications"
          className="text-sm font-semibold text-indigo-700 hover:text-indigo-800"
        >
          View all
        </Link>
      </div>

      {applications.length === 0 ? (
        <p className="px-4 py-8 text-center text-sm text-slate-500 sm:px-6">
          No applications yet. Add your first application from the Applications
          page.
        </p>
      ) : (
        <>
          <div className="divide-y divide-slate-100 md:hidden">
            {applications.map((application) => (
              <article className="p-4" key={application.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-950">{application.company}</p>
                    <p className="mt-1 text-sm text-slate-600">{application.jobTitle}</p>
                  </div>
                  <StatusBadge status={application.status} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-slate-500">Location</dt>
                    <dd className="mt-1 text-slate-600">{application.location}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Date applied</dt>
                    <dd className="mt-1 text-slate-600">{formatDate(application.dateApplied)}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-500">
                  <th className="px-6 py-3">Company</th>
                  <th className="px-4 py-3">Job Title</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-6 py-3">Date Applied</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applications.map((application) => (
                  <tr className="text-sm" key={application.id}>
                    <td className="px-6 py-4 font-semibold text-slate-950">{application.company}</td>
                    <td className="px-4 py-4 text-slate-700">{application.jobTitle}</td>
                    <td className="px-4 py-4 text-slate-600">{application.location}</td>
                    <td className="px-4 py-4"><StatusBadge status={application.status} /></td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(application.dateApplied)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
