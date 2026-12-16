"use client";

import { useEffect, useRef, type RefObject } from "react";
import type {
  ApplicationRecord,
  ApplicationStatusEvent,
} from "@/types/application";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { StatusHistoryTimeline } from "./status-history-timeline";

type ApplicationDetailsDialogProps = {
  application: ApplicationRecord;
  events: ApplicationStatusEvent[];
  returnFocusTarget: HTMLButtonElement | null;
  fallbackFocusRef: RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
};

function formatDate(date: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(`${date}T12:00:00Z`));
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  if (typeof children === "string" && !children.trim()) return null;

  return (
    <div>
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-900">
        {children}
      </dd>
    </div>
  );
}

function getSafeExternalUrl(value: string): string | null {
  if (!value.trim()) return null;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

export function ApplicationDetailsDialog({
  application,
  events,
  returnFocusTarget,
  fallbackFocusRef,
  onClose,
}: ApplicationDetailsDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const fallbackFocusTarget = fallbackFocusRef.current;
    document.body.style.overflow = "hidden";

    const closeButton = dialogRef.current?.querySelector<HTMLElement>(
      'button:not([disabled])',
    );
    closeButton?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
      } else if (
        event.shiftKey &&
        (document.activeElement === firstElement || document.activeElement === dialog)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (returnFocusTarget?.isConnected) {
        returnFocusTarget.focus();
      } else {
        fallbackFocusTarget?.focus();
      }
    };
  }, [fallbackFocusRef, returnFocusTarget]);

  const hasContactOrFollowUp = Boolean(
    application.recruiterName ||
      application.recruiterEmail ||
      application.followUpDate ||
      application.lastContactDate ||
      application.interviewDate ||
      application.nextAction ||
      application.notes,
  );
  const safeJobUrl = getSafeExternalUrl(application.jobUrl);
  const salary = application.salaryAmount
    ? `${application.salaryAmount} ${application.salaryCurrency}${
        application.payPeriod ? ` / ${application.payPeriod}` : ""
      }`
    : "";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-details-title"
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 sm:items-center sm:p-6"
    >
      <div className="flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:max-w-2xl sm:rounded-3xl">
        <header className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2
              id="application-details-title"
              className="text-xl font-semibold text-slate-950"
            >
              Application Details
            </h2>
            <p className="mt-1 truncate text-sm text-slate-500">
              {application.jobTitle} at {application.company}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onCloseRef.current()}
            aria-label="Close application details"
            className="ml-3 flex size-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
          >
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          <section aria-labelledby="application-information-heading">
            <h3
              id="application-information-heading"
              className="text-sm font-semibold text-slate-950"
            >
              Application information
            </h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <Detail label="Company">{application.company}</Detail>
              <Detail label="Job title">{application.jobTitle}</Detail>
              <Detail label="Job type">{application.jobType}</Detail>
              <Detail label="Location">{application.location}</Detail>
              <Detail label="Work arrangement">
                {application.workArrangement}
              </Detail>
              <div>
                <dt className="text-xs font-medium text-slate-500">Status</dt>
                <dd className="mt-1">
                  <StatusBadge status={application.status} />
                </dd>
              </div>
              <Detail label="Date applied">
                {formatDate(application.dateApplied)}
              </Detail>
              <Detail label="Salary">{salary}</Detail>
              <Detail label="Job URL">
                {safeJobUrl ? (
                  <a
                    className="break-all font-medium text-indigo-700 underline underline-offset-2 hover:text-indigo-800"
                    href={safeJobUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {application.jobUrl}
                  </a>
                ) : (
                  application.jobUrl
                )}
              </Detail>
              <Detail label="CV version">{application.cvVersion}</Detail>
              <div className="sm:col-span-2">
                <Detail label="Job description">
                  {application.jobDescription}
                </Detail>
              </div>
            </dl>
          </section>

          {hasContactOrFollowUp && (
            <section
              aria-labelledby="contact-follow-up-heading"
              className="border-t border-slate-100 pt-5"
            >
              <h3
                id="contact-follow-up-heading"
                className="text-sm font-semibold text-slate-950"
              >
                Contact and follow-up
              </h3>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <Detail label="Recruiter/contact">
                  {application.recruiterName}
                </Detail>
                <Detail label="Recruiter email">
                  {application.recruiterEmail}
                </Detail>
                <Detail label="Last contact date">
                  {formatDate(application.lastContactDate)}
                </Detail>
                <Detail label="Interview date">
                  {formatDate(application.interviewDate)}
                </Detail>
                <Detail label="Follow-up date">
                  {formatDate(application.followUpDate)}
                </Detail>
                <Detail label="Next action">{application.nextAction}</Detail>
                <div className="sm:col-span-2">
                  <Detail label="Notes">{application.notes}</Detail>
                </div>
              </dl>
            </section>
          )}

          <section
            aria-labelledby="status-history-heading"
            className="border-t border-slate-100 pt-5"
          >
            <h3
              id="status-history-heading"
              className="text-sm font-semibold text-slate-950"
            >
              Status history
            </h3>
            <div className="mt-4">
              <StatusHistoryTimeline events={events} />
            </div>
          </section>
        </div>

        <footer className="border-t border-slate-200 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => onCloseRef.current()}
            className="min-h-11 w-full rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 sm:w-auto"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
