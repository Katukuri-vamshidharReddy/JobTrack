import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The JobTrack page you requested could not be found.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section
        aria-labelledby="not-found-heading"
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8"
      >
        <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
          JT
        </div>
        <p className="mt-6 text-sm font-semibold text-indigo-700">404</p>
        <h1
          className="mt-2 text-2xl font-semibold tracking-tight text-slate-950"
          id="not-found-heading"
        >
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          The page may have moved or the address may be incorrect.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            href="/"
          >
            Go to dashboard
          </Link>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            href="/applications"
          >
            View applications
          </Link>
        </div>
      </section>
    </main>
  );
}
