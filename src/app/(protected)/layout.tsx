import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { ApplicationsProvider } from "@/components/applications/application-state-provider";
import {
  ApplicationDataReadError,
  AuthenticationRequiredError,
  getApplicationsWithStatusEvents,
} from "@/lib/supabase/applications";

function ProtectedLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading applications"
      className="min-h-screen bg-slate-50 px-4 py-10 text-center text-sm text-slate-600"
    >
      Loading your applications...
    </main>
  );
}

function ApplicationDataError() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <section
        aria-labelledby="application-data-error-heading"
        className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        role="alert"
      >
        <h1
          className="text-lg font-semibold text-slate-950"
          id="application-data-error-heading"
        >
          We could not load your application data
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Please refresh the page to try again.
        </p>
      </section>
    </main>
  );
}

type InitialApplicationStateResult =
  | {
      data: Awaited<ReturnType<typeof getApplicationsWithStatusEvents>>;
    }
  | {
      error: AuthenticationRequiredError | ApplicationDataReadError;
    };

async function loadInitialApplicationState(): Promise<InitialApplicationStateResult> {
  try {
    return { data: await getApplicationsWithStatusEvents() };
  } catch (error) {
    if (
      error instanceof AuthenticationRequiredError ||
      error instanceof ApplicationDataReadError
    ) {
      return { error };
    }

    throw error;
  }
}

async function AuthenticatedApplicationState({
  children,
}: {
  children: ReactNode;
}) {
  const result = await loadInitialApplicationState();

  if ("error" in result) {
    if (result.error instanceof AuthenticationRequiredError) {
      redirect("/login");
    }

    return <ApplicationDataError />;
  }

  const { applications, statusEvents, userId } = result.data;
  return (
    <ApplicationsProvider
      key={userId}
      initialApplications={applications}
      initialStatusEvents={statusEvents}
    >
      {children}
    </ApplicationsProvider>
  );
}

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<ProtectedLoading />}>
      <AuthenticatedApplicationState>
        {children}
      </AuthenticatedApplicationState>
    </Suspense>
  );
}
