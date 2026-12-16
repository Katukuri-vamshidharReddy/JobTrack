import type {
  ApplicationRecord,
  ApplicationStatusEvent,
} from "@/types/application";
import { applicationEventRowToStatusEvent, applicationRowToRecord } from "./application-mappers";
import { createClient } from "./server";

export type AuthenticatedClient = {
  supabase: Awaited<ReturnType<typeof createClient>>;
  userId: string;
};

export class AuthenticationRequiredError extends Error {
  constructor() {
    super("A verified Supabase session is required.");
    this.name = "AuthenticationRequiredError";
  }
}

export class ApplicationDataReadError extends Error {
  readonly resource: "applications" | "application status history";

  constructor(
    resource: "applications" | "application status history",
    databaseError: unknown,
  ) {
    super(`Unable to load ${resource}.`);
    this.name = "ApplicationDataReadError";
    this.resource = resource;
    this.databaseError = databaseError;
  }

  readonly databaseError: unknown;
}

export type ApplicationsWithStatusEvents = {
  applications: ApplicationRecord[];
  statusEvents: ApplicationStatusEvent[];
  userId: string;
};

export async function getAuthenticatedClient(): Promise<AuthenticatedClient> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (error || typeof userId !== "string" || userId.length === 0) {
    throw new AuthenticationRequiredError();
  }

  return { supabase, userId };
}

async function readApplications({
  supabase,
  userId,
}: AuthenticatedClient): Promise<ApplicationRecord[]> {
  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new ApplicationDataReadError("applications", error);
  }

  return data.map(applicationRowToRecord);
}

async function readApplicationStatusEvents({
  supabase,
  userId,
}: AuthenticatedClient): Promise<ApplicationStatusEvent[]> {
  const { data, error } = await supabase
    .from("application_events")
    .select("*")
    .eq("user_id", userId)
    .order("occurred_at", { ascending: true });

  if (error) {
    throw new ApplicationDataReadError("application status history", error);
  }

  return data.map(applicationEventRowToStatusEvent);
}

export async function getApplications(): Promise<ApplicationRecord[]> {
  return readApplications(await getAuthenticatedClient());
}

export async function getApplicationStatusEvents(): Promise<
  ApplicationStatusEvent[]
> {
  return readApplicationStatusEvents(await getAuthenticatedClient());
}

export async function getApplicationsWithStatusEvents(): Promise<ApplicationsWithStatusEvents> {
  const authenticatedClient = await getAuthenticatedClient();
  const [applications, statusEvents] = await Promise.all([
    readApplications(authenticatedClient),
    readApplicationStatusEvents(authenticatedClient),
  ]);

  return {
    applications,
    statusEvents,
    userId: authenticatedClient.userId,
  };
}
