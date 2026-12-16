"use client";

import Link from "next/link";

type ProtectedErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function ProtectedError({
  retry,
}: ProtectedErrorProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section
        aria-labelledby="protected-error-heading"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        role="alert"
      >
        <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
          JT
        </div>
        <h1
          className="mt-5 text-xl font-semibold tracking-tight text-slate-950"
          id="protected-error-heading"
        >
          We couldn&apos;t load this page
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Something went wrong while loading your JobTrack workspace. Try again
          or use one of the links below.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            onClick={retry}
            type="button"
          >
            Try again
          </button>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            href="/"
          >
            Dashboard
          </Link>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            href="/applications"
          >
            Applications
          </Link>
        </div>
      </section>
    </main>
  );
}
