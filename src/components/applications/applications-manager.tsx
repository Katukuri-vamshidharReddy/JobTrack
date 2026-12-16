"use client";

import { useMemo, useRef, useState } from "react";
import {
  type ApplicationStatus,
  type ApplicationRecord,
  type JobType,
} from "@/types/application";
import {
  createApplicationAction,
  deleteApplicationAction,
  updateApplicationAction,
} from "@/app/(protected)/actions";
import type { ApplicationFormData } from "@/lib/supabase/application-mappers";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { AddApplicationModal } from "./add-application-modal";
import { ApplicationActions } from "./application-actions";
import { ApplicationDetailsDialog } from "./application-details-dialog";
import { DeleteApplicationDialog } from "./delete-application-dialog";
import { useApplicationsContext } from "./application-state-provider";

const statuses: ApplicationStatus[] = [
  "Saved / Interested",
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
  "Position Closed",
];

const jobTypes: JobType[] = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
];

function formatDate(date: string) {
  if (!date) return "Not applied";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function ApplicationsManager() {
  const { state, dispatch } = useApplicationsContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState<ApplicationRecord | null>(null);
  const [deletingApplication, setDeletingApplication] = useState<ApplicationRecord | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<ApplicationRecord | null>(null);
  const [deleteTrigger, setDeleteTrigger] = useState<HTMLButtonElement | null>(null);
  const [detailsTrigger, setDetailsTrigger] = useState<HTMLButtonElement | null>(null);
  const [feedback, setFeedback] = useState("");
  const [historyRefreshNeeded, setHistoryRefreshNeeded] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "All">("All");
  const [jobTypeFilter, setJobTypeFilter] = useState<JobType | "All">("All");
  const addApplicationButtonRef = useRef<HTMLButtonElement>(null);
  const modalReturnFocusRef = useRef<HTMLButtonElement>(null);
  const applicationsHeadingRef = useRef<HTMLHeadingElement>(null);

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase();

    return state.applications.filter((application) => {
      const matchesSearch =
        !query ||
        application.company.toLowerCase().includes(query) ||
        application.jobTitle.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "All" || application.status === statusFilter;
      const matchesJobType =
        jobTypeFilter === "All" || application.jobType === jobTypeFilter;

      return matchesSearch && matchesStatus && matchesJobType;
    });
  }, [state.applications, jobTypeFilter, search, statusFilter]);

  async function saveApplication(application: ApplicationFormData) {
    if (editingApplication) {
      const result = await updateApplicationAction(
        editingApplication.id,
        application,
      );
      if (!result.success) return result;

      dispatch({
        type: "update",
        application: result.application,
        statusEvents:
          result.statusEvents ??
          state.statusEvents.filter(
            (event) => event.applicationId === result.application.id,
          ),
      });
      setHistoryRefreshNeeded(result.statusEvents === null);
      setFeedback(
        result.statusEvents === null
          ? "Application updated, but its status history could not be refreshed."
          : "Application updated.",
      );
      setEditingApplication(null);
      setIsModalOpen(false);
      return result;
    }

    const result = await createApplicationAction(application);
    if (!result.success) return result;

    dispatch({
      type: "add",
      application: result.application,
      statusEvents: result.statusEvents ?? [],
    });
    setHistoryRefreshNeeded(result.statusEvents === null);
    setFeedback(
      result.statusEvents === null
        ? "Application saved, but its status history could not be loaded."
        : "Application saved.",
    );
    setIsModalOpen(false);
    return result;
  }

  function openAddApplication() {
    setEditingApplication(null);
    modalReturnFocusRef.current = addApplicationButtonRef.current;
    setIsModalOpen(true);
  }

  function openEditApplication(application: ApplicationRecord, trigger: HTMLButtonElement) {
    setEditingApplication(application);
    modalReturnFocusRef.current = trigger;
    setIsModalOpen(true);
  }

  function openApplicationDetails(
    application: ApplicationRecord,
    trigger: HTMLButtonElement,
  ) {
    setDetailsTrigger(trigger);
    setSelectedApplication(application);
  }

  function closeApplicationModal() {
    setIsModalOpen(false);
    setEditingApplication(null);
  }

  async function confirmDeleteApplication() {
    if (!deletingApplication) {
      return {
        success: false as const,
        message: "This application could not be found. Refresh and try again.",
      };
    }

    const result = await deleteApplicationAction(deletingApplication.id);
    if (!result.success) return result;

    dispatch({ type: "delete", applicationId: result.applicationId });
    setFeedback("Application deleted.");
    setHistoryRefreshNeeded(false);
    setDeletingApplication(null);
    return result;
  }

  function clearFilters() {
    setSearch("");
    setStatusFilter("All");
    setJobTypeFilter("All");
  }

  const hasActiveFilters =
    search.length > 0 || statusFilter !== "All" || jobTypeFilter !== "All";

  return (
    <main className="min-w-0 flex-1">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              Applications
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Search and review your job opportunities in one place.
            </p>
          </div>

          <button
            type="button"
            ref={addApplicationButtonRef}
            onClick={openAddApplication}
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

        {feedback && (
          <div
            className={`mb-5 rounded-xl border px-4 py-3 text-sm ${
              historyRefreshNeeded
                ? "border-amber-200 bg-amber-50 text-amber-900"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
            role={historyRefreshNeeded ? "alert" : "status"}
          >
            <span>{feedback}</span>
            {historyRefreshNeeded && (
              <>
                {" "}
                <button
                  type="button"
                  className="font-semibold underline underline-offset-2"
                  onClick={() => window.location.reload()}
                >
                  Reload to refresh status history
                </button>
              </>
            )}
          </div>
        )}

        <section
          aria-label="Application search and filters"
          className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="grid gap-3 md:grid-cols-2 md:items-end xl:grid-cols-[minmax(0,1fr)_minmax(0,180px)_minmax(0,160px)_auto]">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600" htmlFor="application-search">
                Search
              </label>
              <div className="relative">
                <svg
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" strokeLinecap="round" />
                </svg>
                <input
                  id="application-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search company or job title..."
                  className="min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-950 outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600" htmlFor="status-filter">
                Status
              </label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as ApplicationStatus | "All")
                }
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="All">All statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600" htmlFor="job-type-filter">
                Job type
              </label>
              <select
                id="job-type-filter"
                value={jobTypeFilter}
                onChange={(event) =>
                  setJobTypeFilter(event.target.value as JobType | "All")
                }
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="All">All job types</option>
                {jobTypes.map((jobType) => (
                  <option key={jobType} value={jobType}>{jobType}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="min-h-11 whitespace-nowrap rounded-xl px-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear filters
            </button>
          </div>
        </section>

        <section
          aria-labelledby="applications-list-heading"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-5 sm:px-6">
            <div>
              <h2
                className="font-semibold text-slate-950"
                id="applications-list-heading"
                ref={applicationsHeadingRef}
                tabIndex={-1}
              >
                All Applications
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredApplications.length} of {state.applications.length} records
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {state.applications.length} total
            </span>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" strokeLinecap="round" />
                </svg>
              </div>
              {state.applications.length === 0 ? (
                <>
                  <h3 className="mt-4 font-semibold text-slate-950">No applications yet</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Add your first application to start tracking your job search.
                  </p>
                  <button
                    type="button"
                    onClick={openAddApplication}
                    className="mt-5 min-h-11 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                  >
                    Add your first application
                  </button>
                </>
              ) : (
                <>
                  <h3 className="mt-4 font-semibold text-slate-950">No applications found</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Try a different company or job title, or clear your filters to see every application.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Clear all filters
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="divide-y divide-slate-100 md:hidden">
                {filteredApplications.map((application) => (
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
                        <dt className="text-slate-500">Job type</dt>
                        <dd className="mt-1 text-slate-600">{application.jobType}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Location</dt>
                        <dd className="mt-1 text-slate-600">{application.location}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Date applied</dt>
                        <dd className="mt-1 text-slate-600">{formatDate(application.dateApplied)}</dd>
                      </div>
                    </dl>
                    <ApplicationActions
                      application={application}
                      onDetails={openApplicationDetails}
                      onEdit={openEditApplication}
                      onDelete={(record, trigger) => {
                        setDeleteTrigger(trigger);
                        setDeletingApplication(record);
                      }}
                    />
                  </article>
                ))}
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[820px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-500">
                      <th className="px-6 py-3">Company</th>
                      <th className="px-4 py-3">Job Title</th>
                      <th className="px-4 py-3">Job Type</th>
                      <th className="px-4 py-3">Location</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-6 py-3">Date Applied</th>
                      <th className="px-6 py-3"><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredApplications.map((application) => (
                      <tr className="text-sm" key={application.id}>
                        <td className="px-6 py-4 font-semibold text-slate-950">{application.company}</td>
                        <td className="px-4 py-4 text-slate-700">{application.jobTitle}</td>
                        <td className="px-4 py-4 text-slate-600">{application.jobType}</td>
                        <td className="px-4 py-4 text-slate-600">{application.location}</td>
                        <td className="px-4 py-4"><StatusBadge status={application.status} /></td>
                        <td className="px-6 py-4 text-slate-600">{formatDate(application.dateApplied)}</td>
                        <td className="px-6 py-4">
                          <ApplicationActions
                            application={application}
                            onDetails={openApplicationDetails}
                            onEdit={openEditApplication}
                            onDelete={(record, trigger) => {
                              setDeleteTrigger(trigger);
                              setDeletingApplication(record);
                            }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
      {isModalOpen && (
        <AddApplicationModal
          key={editingApplication?.id ?? "new-application"}
          initialApplication={editingApplication ?? undefined}
          onCancel={closeApplicationModal}
          returnFocusRef={modalReturnFocusRef}
          fallbackFocusRef={applicationsHeadingRef}
          onSave={saveApplication}
        />
      )}
      {selectedApplication && (
        <ApplicationDetailsDialog
          application={selectedApplication}
          events={state.statusEvents.filter(
            (event) => event.applicationId === selectedApplication.id,
          )}
          returnFocusTarget={detailsTrigger}
          fallbackFocusRef={applicationsHeadingRef}
          onClose={() => setSelectedApplication(null)}
        />
      )}
      {deletingApplication && (
        <DeleteApplicationDialog
          application={deletingApplication}
          returnFocusTarget={deleteTrigger}
          fallbackFocusRef={applicationsHeadingRef}
          onCancel={() => setDeletingApplication(null)}
          onConfirm={confirmDeleteApplication}
        />
      )}
    </main>
  );
}
