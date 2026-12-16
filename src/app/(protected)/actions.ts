"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type {
  ApplicationRecord,
  ApplicationStatus,
  ApplicationStatusEvent,
  JobType,
  PayPeriod,
  WorkArrangement,
} from "@/types/application";
import {
  applicationEventRowToStatusEvent,
  applicationFormToInsert,
  applicationFormToUpdate,
  applicationRowToRecord,
  type ApplicationFormData,
} from "@/lib/supabase/application-mappers";
import {
  AuthenticationRequiredError,
  getAuthenticatedClient,
} from "@/lib/supabase/applications";
import { createClient } from "@/lib/supabase/server";

export type SignOutActionState = {
  error?: string;
};

export async function signOutAction(
  previousState: SignOutActionState,
  formData: FormData,
): Promise<SignOutActionState> {
  void previousState;
  void formData;

  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: "We couldn't sign you out. Please try again." };
  }

  revalidatePath("/", "layout");
  redirect("/login");
}

type ApplicationActionFailure = {
  success: false;
  message: string;
};

export type ApplicationMutationResult =
  | ApplicationActionFailure
  | {
      success: true;
      application: ApplicationRecord;
      statusEvents: ApplicationStatusEvent[] | null;
    };

export type DeleteApplicationResult =
  | ApplicationActionFailure
  | {
      success: true;
      applicationId: string;
    };

type ApplicationActionClient =
  | {
      authenticated: true;
      supabase: Awaited<ReturnType<typeof createClient>>;
      userId: string;
    }
  | {
      authenticated: false;
      result: ApplicationActionFailure;
    };

async function getApplicationActionClient(): Promise<ApplicationActionClient> {
  try {
    const { supabase, userId } = await getAuthenticatedClient();
    return { authenticated: true, supabase, userId };
  } catch (error) {
    if (!(error instanceof AuthenticationRequiredError)) throw error;

    return {
      authenticated: false,
      result: {
        success: false,
        message: "Your session has expired. Sign in again and retry.",
      },
    };
  }
}

const applicationStatuses: ApplicationStatus[] = [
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
const workArrangements: WorkArrangement[] = ["On-site", "Hybrid", "Remote"];
const payPeriods: PayPeriod[] = ["hourly", "monthly", "yearly"];

function isOneOf<T extends string>(
  value: unknown,
  options: readonly T[],
): value is T {
  return typeof value === "string" && options.includes(value as T);
}

function isDateOnly(value: string) {
  if (value === "") return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const parsed = new Date(`${value}T00:00:00.000Z`);
  return (
    Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

function isValidApplicationId(value: unknown): value is string {
  if (typeof value !== "string") return false;

  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  );
}

function validateApplicationFormData(
  input: unknown,
): ApplicationFormData | null {
  if (typeof input !== "object" || input === null) return null;

  const form = input as Record<string, unknown>;
  const stringFields = [
    "company",
    "jobTitle",
    "location",
    "dateApplied",
    "jobUrl",
    "salaryAmount",
    "salaryCurrency",
    "payPeriod",
    "jobDescription",
    "recruiterName",
    "recruiterEmail",
    "cvVersion",
    "notes",
    "nextAction",
    "followUpDate",
    "lastContactDate",
    "interviewDate",
  ] as const;

  if (
    stringFields.some((field) => typeof form[field] !== "string") ||
    !isOneOf(form.jobType, jobTypes) ||
    !isOneOf(form.workArrangement, workArrangements) ||
    !isOneOf(form.status, applicationStatuses) ||
    !(form.payPeriod === "" || isOneOf(form.payPeriod, payPeriods))
  ) {
    return null;
  }

  const values = form as unknown as ApplicationFormData;
  if (!values.company.trim() || !values.jobTitle.trim()) return null;

  if (
    !isDateOnly(values.dateApplied) ||
    !isDateOnly(values.followUpDate) ||
    !isDateOnly(values.lastContactDate) ||
    !isDateOnly(values.interviewDate)
  ) {
    return null;
  }

  if (values.jobUrl.trim()) {
    try {
      const url = new URL(values.jobUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    } catch {
      return null;
    }
  }

  if (
    values.recruiterEmail.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.recruiterEmail.trim())
  ) {
    return null;
  }

  if (values.salaryAmount.trim()) {
    if (!/^\d{1,12}(\.\d{1,2})?$/.test(values.salaryAmount.trim())) {
      return null;
    }
    const salaryAmount = Number(values.salaryAmount);
    if (!Number.isFinite(salaryAmount) || salaryAmount > 999999999999.99) {
      return null;
    }
  }

  return {
    ...values,
    company: values.company.trim(),
    jobTitle: values.jobTitle.trim(),
    location: values.location.trim(),
    jobUrl: values.jobUrl.trim(),
    salaryAmount: values.salaryAmount.trim(),
    salaryCurrency: values.salaryCurrency.trim() || "EUR",
    jobDescription: values.jobDescription.trim(),
    recruiterName: values.recruiterName.trim(),
    recruiterEmail: values.recruiterEmail.trim(),
    cvVersion: values.cvVersion.trim(),
    notes: values.notes.trim(),
    nextAction: values.nextAction.trim(),
  };
}

async function getApplicationEvents(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  applicationId: string,
): Promise<ApplicationStatusEvent[] | null> {
  const { data, error } = await supabase
    .from("application_events")
    .select("*")
    .eq("user_id", userId)
    .eq("application_id", applicationId)
    .order("occurred_at", { ascending: true });

  if (error) return null;
  return data.map(applicationEventRowToStatusEvent);
}

export async function createApplicationAction(
  input: ApplicationFormData,
): Promise<ApplicationMutationResult> {
  const actionClient = await getApplicationActionClient();
  if (!actionClient.authenticated) return actionClient.result;

  const { supabase, userId } = actionClient;
  const form = validateApplicationFormData(input);
  if (!form) {
    return {
      success: false,
      message: "Check the application details and try again.",
    };
  }

  const { data, error } = await supabase
    .from("applications")
    .insert({
      ...applicationFormToInsert(form),
      user_id: userId,
    })
    .select("*")
    .single();

  if (error) {
    return {
      success: false,
      message: "We couldn't save this application. Please try again.",
    };
  }

  const application = applicationRowToRecord(data);
  const statusEvents = await getApplicationEvents(
    supabase,
    userId,
    application.id,
  );

  return { success: true, application, statusEvents };
}

export async function updateApplicationAction(
  applicationId: string,
  input: ApplicationFormData,
): Promise<ApplicationMutationResult> {
  const actionClient = await getApplicationActionClient();
  if (!actionClient.authenticated) return actionClient.result;

  const { supabase, userId } = actionClient;
  const form = validateApplicationFormData(input);
  if (!isValidApplicationId(applicationId) || !form) {
    return {
      success: false,
      message: "Check the application details and try again.",
    };
  }

  const { data, error } = await supabase
    .from("applications")
    .update(applicationFormToUpdate(form))
    .eq("id", applicationId)
    .eq("user_id", userId)
    .select("*")
    .maybeSingle();

  if (error) {
    return {
      success: false,
      message: "We couldn't update this application. Please try again.",
    };
  }
  if (!data) {
    return {
      success: false,
      message: "This application could not be found or is no longer available.",
    };
  }

  const application = applicationRowToRecord(data);
  const statusEvents = await getApplicationEvents(
    supabase,
    userId,
    application.id,
  );

  return { success: true, application, statusEvents };
}

export async function deleteApplicationAction(
  applicationId: string,
): Promise<DeleteApplicationResult> {
  const actionClient = await getApplicationActionClient();
  if (!actionClient.authenticated) return actionClient.result;

  const { supabase, userId } = actionClient;
  if (!isValidApplicationId(applicationId)) {
    return {
      success: false,
      message: "This application could not be found or is no longer available.",
    };
  }

  const { data, error } = await supabase
    .from("applications")
    .delete()
    .eq("id", applicationId)
    .eq("user_id", userId)
    .select("id")
    .maybeSingle();

  if (error) {
    return {
      success: false,
      message: "We couldn't delete this application. Please try again.",
    };
  }
  if (!data) {
    return {
      success: false,
      message: "This application could not be found or is no longer available.",
    };
  }

  return { success: true, applicationId: data.id };
}
