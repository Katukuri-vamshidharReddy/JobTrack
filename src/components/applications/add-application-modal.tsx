"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type {
  ApplicationMutationResult,
} from "@/app/(protected)/actions";
import type { ApplicationFormData } from "@/lib/supabase/application-mappers";
import type {
  ApplicationRecord,
  ApplicationStatus,
  JobType,
  PayPeriod,
  WorkArrangement,
} from "@/types/application";

type AddApplicationModalProps = {
  onCancel: () => void;
  onSave: (application: ApplicationFormData) => Promise<ApplicationMutationResult>;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  fallbackFocusRef: React.RefObject<HTMLHeadingElement | null>;
  initialApplication?: ApplicationRecord;
};

type FormErrors = Partial<
  Record<"company" | "jobTitle" | "jobType" | "status" | "jobUrl" | "salaryAmount" | "recruiterEmail", string>
>;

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

const jobTypes: JobType[] = ["Full-time", "Part-time", "Contract", "Internship"];
const arrangements: WorkArrangement[] = ["On-site", "Hybrid", "Remote"];
const payPeriods: PayPeriod[] = ["hourly", "monthly", "yearly"];

const initialForm = {
  company: "",
  jobTitle: "",
  jobType: "Full-time" as JobType,
  status: "Saved / Interested" as ApplicationStatus,
  location: "",
  workArrangement: "On-site" as WorkArrangement,
  jobUrl: "",
  dateApplied: "",
  salaryAmount: "",
  salaryCurrency: "EUR",
  payPeriod: "" as PayPeriod | "",
  jobDescription: "",
  recruiterName: "",
  recruiterEmail: "",
  cvVersion: "",
  notes: "",
  nextAction: "",
  followUpDate: "",
  lastContactDate: "",
  interviewDate: "",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-medium text-red-600" id={id}>{message}</p>;
}

function toFormValues(application: ApplicationRecord) {
  return {
    company: application.company,
    jobTitle: application.jobTitle,
    jobType: application.jobType,
    status: application.status,
    location: application.location,
    workArrangement: application.workArrangement,
    jobUrl: application.jobUrl,
    dateApplied: application.dateApplied,
    salaryAmount: application.salaryAmount,
    salaryCurrency: application.salaryCurrency,
    payPeriod: application.payPeriod,
    jobDescription: application.jobDescription,
    recruiterName: application.recruiterName,
    recruiterEmail: application.recruiterEmail,
    cvVersion: application.cvVersion,
    notes: application.notes,
    nextAction: application.nextAction,
    followUpDate: application.followUpDate,
    lastContactDate: application.lastContactDate,
    interviewDate: application.interviewDate,
  };
}

export function AddApplicationModal({
  onCancel,
  onSave,
  returnFocusRef,
  fallbackFocusRef,
  initialApplication,
}: AddApplicationModalProps) {
  const [form, setForm] = useState(() =>
    initialApplication ? toFormValues(initialApplication) : initialForm,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionError, setSubmissionError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCancelRef = useRef(onCancel);
  const submittingRef = useRef(false);

  useEffect(() => {
    onCancelRef.current = onCancel;
  }, [onCancel]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const returnFocusTarget = returnFocusRef.current;
    const fallbackFocusTarget = fallbackFocusRef.current;
    document.body.style.overflow = "hidden";
    const firstInput = dialogRef.current?.querySelector<HTMLElement>(
      'input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
    );
    firstInput?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !submittingRef.current) {
        onCancelRef.current();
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
        return;
      }

      if (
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

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
      if (returnFocusTarget?.isConnected) {
        returnFocusTarget.focus();
      } else {
        fallbackFocusTarget?.focus();
      }
    };
  }, [fallbackFocusRef, returnFocusRef]);

  function updateField<K extends keyof typeof initialForm>(key: K, value: (typeof initialForm)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setSubmissionError("");
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  }

  function validate() {
    const nextErrors: FormErrors = {};
    if (!form.company.trim()) nextErrors.company = "Company name is required.";
    if (!form.jobTitle.trim()) nextErrors.jobTitle = "Job title is required.";
    if (!form.jobType) nextErrors.jobType = "Job type is required.";
    if (!form.status) nextErrors.status = "Status is required.";

    if (form.jobUrl.trim()) {
      try {
        const url = new URL(form.jobUrl.trim());
        if (url.protocol !== "http:" && url.protocol !== "https:") {
          nextErrors.jobUrl = "Enter a valid http:// or https:// URL.";
        }
      } catch {
        nextErrors.jobUrl = "Enter a valid http:// or https:// URL.";
      }
    }

    if (
      form.salaryAmount &&
      (!/^\d{1,12}(\.\d{1,2})?$/.test(form.salaryAmount.trim()) ||
        !Number.isFinite(Number(form.salaryAmount)) ||
        Number(form.salaryAmount) < 0)
    ) {
      nextErrors.salaryAmount = "Enter a non-negative amount with up to two decimal places.";
    }

    if (form.recruiterEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.recruiterEmail)) {
      nextErrors.recruiterEmail = "Enter a valid recruiter email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    if (!validate()) return;

    const application: ApplicationFormData = {
      company: form.company.trim(),
      jobTitle: form.jobTitle.trim(),
      jobType: form.jobType,
      location: form.location.trim(),
      workArrangement: form.workArrangement,
      status: form.status,
      dateApplied: form.dateApplied,
      jobUrl: form.jobUrl.trim(),
      salaryAmount: form.salaryAmount.trim(),
      salaryCurrency: form.salaryCurrency.trim() || "EUR",
      payPeriod: form.payPeriod,
      jobDescription: form.jobDescription.trim(),
      recruiterName: form.recruiterName.trim(),
      recruiterEmail: form.recruiterEmail.trim(),
      cvVersion: form.cvVersion.trim(),
      notes: form.notes.trim(),
      nextAction: form.nextAction.trim(),
      followUpDate: form.followUpDate,
      lastContactDate: form.lastContactDate,
      interviewDate: form.interviewDate,
    };

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmissionError("");
    try {
      const result = await onSave(application);
      if (!result.success) {
        setSubmissionError(result.message);
        submittingRef.current = false;
        setIsSubmitting(false);
      }
    } catch {
      setSubmissionError("We couldn't save the application. Please try again.");
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "mt-1.5 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-950 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";
  const labelClass = "block text-xs font-semibold text-slate-700";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 sm:items-center sm:p-6"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-application-title"
      tabIndex={-1}
      aria-busy={isSubmitting}
    >
      <div className="flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:max-w-4xl sm:rounded-3xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-950" id="add-application-title">
              {initialApplication ? "Edit Application" : "Add Application"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {initialApplication
                ? "Update this job opportunity."
                : "Create a new job opportunity record."}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            aria-label="Close add application form"
            className="flex size-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit} noValidate>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {submissionError && (
              <p
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                role="alert"
              >
                {submissionError}
              </p>
            )}
            <fieldset disabled={isSubmitting}>
              <legend className="text-sm font-semibold text-slate-950">Basic information</legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="company">Company name <span aria-hidden="true">*</span></label>
                  <input id="company" required value={form.company} onChange={(event) => updateField("company", event.target.value)} className={inputClass} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "company-error" : undefined} />
                  <FieldError id="company-error" message={errors.company} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="jobTitle">Job title <span aria-hidden="true">*</span></label>
                  <input id="jobTitle" required value={form.jobTitle} onChange={(event) => updateField("jobTitle", event.target.value)} className={inputClass} aria-invalid={Boolean(errors.jobTitle)} aria-describedby={errors.jobTitle ? "job-title-error" : undefined} />
                  <FieldError id="job-title-error" message={errors.jobTitle} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="jobType">Job type <span aria-hidden="true">*</span></label>
                  <select id="jobType" value={form.jobType} onChange={(event) => updateField("jobType", event.target.value as JobType)} className={inputClass}>
                    {jobTypes.map((jobType) => <option key={jobType} value={jobType}>{jobType}</option>)}
                  </select>
                  <FieldError id="job-type-error" message={errors.jobType} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="status">Status <span aria-hidden="true">*</span></label>
                  <select id="status" value={form.status} onChange={(event) => updateField("status", event.target.value as ApplicationStatus)} className={inputClass}>
                    {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                  <FieldError id="status-error" message={errors.status} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="location">Location</label>
                  <input id="location" value={form.location} onChange={(event) => updateField("location", event.target.value)} className={inputClass} placeholder="e.g. Berlin" />
                </div>
                <div>
                  <label className={labelClass} htmlFor="workArrangement">Work arrangement</label>
                  <select id="workArrangement" value={form.workArrangement} onChange={(event) => updateField("workArrangement", event.target.value as WorkArrangement)} className={inputClass}>
                    {arrangements.map((arrangement) => <option key={arrangement} value={arrangement}>{arrangement}</option>)}
                  </select>
                </div>
              </div>
            </fieldset>

            <fieldset
              className="mt-7 border-t border-slate-100 pt-6"
              disabled={isSubmitting}
            >
              <legend className="text-sm font-semibold text-slate-950">Application details</legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="jobUrl">Job URL</label>
                  <input id="jobUrl" type="url" value={form.jobUrl} onChange={(event) => updateField("jobUrl", event.target.value)} className={inputClass} placeholder="https://..." aria-invalid={Boolean(errors.jobUrl)} aria-describedby={errors.jobUrl ? "job-url-error" : undefined} />
                  <FieldError id="job-url-error" message={errors.jobUrl} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="dateApplied">Date applied</label>
                  <input id="dateApplied" type="date" value={form.dateApplied} onChange={(event) => updateField("dateApplied", event.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="salaryAmount">Salary amount</label>
                  <input id="salaryAmount" type="number" min="0" step="0.01" value={form.salaryAmount} onChange={(event) => updateField("salaryAmount", event.target.value)} className={inputClass} placeholder="e.g. 75000" aria-invalid={Boolean(errors.salaryAmount)} aria-describedby={errors.salaryAmount ? "salary-error" : undefined} />
                  <FieldError id="salary-error" message={errors.salaryAmount} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass} htmlFor="salaryCurrency">Currency</label>
                    <input id="salaryCurrency" value={form.salaryCurrency} onChange={(event) => updateField("salaryCurrency", event.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="payPeriod">Pay period</label>
                    <select id="payPeriod" value={form.payPeriod} onChange={(event) => updateField("payPeriod", event.target.value as PayPeriod | "")} className={inputClass}>
                      <option value="">Not set</option>
                      {payPeriods.map((period) => <option key={period} value={period}>{period}</option>)}
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="jobDescription">Job description</label>
                  <textarea id="jobDescription" rows={4} value={form.jobDescription} onChange={(event) => updateField("jobDescription", event.target.value)} className={`${inputClass} resize-y`} />
                </div>
              </div>
            </fieldset>

            <fieldset
              className="mt-7 border-t border-slate-100 pt-6"
              disabled={isSubmitting}
            >
              <legend className="text-sm font-semibold text-slate-950">Contact and follow-up</legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="recruiterName">Recruiter/contact name</label>
                  <input id="recruiterName" value={form.recruiterName} onChange={(event) => updateField("recruiterName", event.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="recruiterEmail">Recruiter email</label>
                  <input id="recruiterEmail" type="email" value={form.recruiterEmail} onChange={(event) => updateField("recruiterEmail", event.target.value)} className={inputClass} aria-invalid={Boolean(errors.recruiterEmail)} aria-describedby={errors.recruiterEmail ? "recruiter-email-error" : undefined} />
                  <FieldError id="recruiter-email-error" message={errors.recruiterEmail} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="cvVersion">CV version</label>
                  <input id="cvVersion" value={form.cvVersion} onChange={(event) => updateField("cvVersion", event.target.value)} className={inputClass} placeholder="e.g. CV-2026-Software" />
                </div>
                <div>
                  <label className={labelClass} htmlFor="nextAction">Next action</label>
                  <input id="nextAction" value={form.nextAction} onChange={(event) => updateField("nextAction", event.target.value)} className={inputClass} placeholder="e.g. Send application follow-up" />
                </div>
                <div>
                  <label className={labelClass} htmlFor="followUpDate">Follow-up date</label>
                  <input id="followUpDate" type="date" value={form.followUpDate} onChange={(event) => updateField("followUpDate", event.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="lastContactDate">Last contact date</label>
                  <input id="lastContactDate" type="date" value={form.lastContactDate} onChange={(event) => updateField("lastContactDate", event.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="interviewDate">Interview date</label>
                  <input id="interviewDate" type="date" value={form.interviewDate} onChange={(event) => updateField("interviewDate", event.target.value)} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="notes">Notes</label>
                  <textarea id="notes" rows={3} value={form.notes} onChange={(event) => updateField("notes", event.target.value)} className={`${inputClass} resize-y`} />
                </div>
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <button type="button" onClick={onCancel} disabled={isSubmitting} className="min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="min-h-11 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60">
              {isSubmitting
                ? "Saving..."
                : initialApplication
                  ? "Save Changes"
                  : "Save Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
