import type {
  ApplicationRecord,
  ApplicationStatusEvent,
} from "@/types/application";
import type {
  ApplicationInsert,
  ApplicationRow,
  ApplicationEventRow,
  ApplicationUpdate,
} from "@/types/database";

export type ApplicationFormData = Omit<ApplicationRecord, "id">;
export type ApplicationInsertData = Omit<
  ApplicationInsert,
  "id" | "user_id" | "created_at" | "updated_at"
>;
export type ApplicationUpdateData = Omit<
  ApplicationUpdate,
  "id" | "user_id" | "created_at" | "updated_at"
>;

function nullableDate(value: string) {
  return value === "" ? null : value;
}

function nullableSalaryAmount(value: string) {
  if (!value.trim()) return null;

  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0 || amount > 999999999999.99) {
    throw new RangeError(
      "Salary amount must be a non-negative NUMERIC(14, 2) value.",
    );
  }

  return amount;
}

function toDatabaseApplicationFields(form: ApplicationFormData) {
  return {
    company: form.company,
    job_title: form.jobTitle,
    job_type: form.jobType,
    location: form.location,
    work_arrangement: form.workArrangement,
    status: form.status,
    date_applied: nullableDate(form.dateApplied),
    job_url: form.jobUrl,
    salary_amount: nullableSalaryAmount(form.salaryAmount),
    salary_currency: form.salaryCurrency,
    pay_period: form.payPeriod || null,
    job_description: form.jobDescription,
    recruiter_name: form.recruiterName,
    recruiter_email: form.recruiterEmail,
    cv_version: form.cvVersion,
    notes: form.notes,
    next_action: form.nextAction,
    follow_up_date: nullableDate(form.followUpDate),
    last_contact_date: nullableDate(form.lastContactDate),
    interview_date: nullableDate(form.interviewDate),
  };
}

export function applicationRowToRecord(
  row: ApplicationRow,
): ApplicationRecord {
  return {
    id: row.id,
    company: row.company,
    jobTitle: row.job_title,
    jobType: row.job_type,
    location: row.location,
    workArrangement: row.work_arrangement,
    status: row.status,
    dateApplied: row.date_applied ?? "",
    jobUrl: row.job_url,
    salaryAmount: row.salary_amount === null ? "" : String(row.salary_amount),
    salaryCurrency: row.salary_currency,
    payPeriod: row.pay_period ?? "",
    jobDescription: row.job_description,
    recruiterName: row.recruiter_name,
    recruiterEmail: row.recruiter_email,
    cvVersion: row.cv_version,
    notes: row.notes,
    nextAction: row.next_action,
    followUpDate: row.follow_up_date ?? "",
    lastContactDate: row.last_contact_date ?? "",
    interviewDate: row.interview_date ?? "",
  };
}

export function applicationFormToInsert(
  form: ApplicationFormData,
): ApplicationInsertData {
  return toDatabaseApplicationFields(form);
}

export function applicationFormToUpdate(
  form: ApplicationFormData,
): ApplicationUpdateData {
  return toDatabaseApplicationFields(form);
}

export function applicationEventRowToStatusEvent(
  row: ApplicationEventRow,
): ApplicationStatusEvent {
  return {
    id: row.id,
    applicationId: row.application_id,
    previousStatus: row.previous_status,
    newStatus: row.new_status,
    occurredAt: row.occurred_at,
  };
}
