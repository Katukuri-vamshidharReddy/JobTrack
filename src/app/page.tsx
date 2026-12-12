export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
              J
            </span>
            <span className="text-lg font-semibold tracking-tight">JobTrack</span>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Project foundation
          </span>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <section aria-labelledby="welcome-heading">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-700">
            Your job search workspace
          </p>
          <h1
            className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
            id="welcome-heading"
          >
            Keep every opportunity moving.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            JobTrack helps you keep job applications, important dates, and
            follow-up actions organized in one place.
          </p>
        </section>

        <section
          aria-labelledby="preview-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">Dashboard preview</p>
              <h2 className="mt-1 text-xl font-semibold" id="preview-heading">
                Your applications
              </h2>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
              Coming soon
            </span>
          </div>

          <p className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm leading-6 text-slate-600">
            Application tracking is not connected yet. This space will show your
            applications and next steps as the project develops.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-medium text-slate-800">Applications</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Track each opportunity
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-medium text-slate-800">Follow-ups</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Keep important dates in view
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-medium text-slate-800">Next steps</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Stay on top of what comes next
              </p>
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-slate-500 sm:px-6 lg:px-8">
          A simple foundation for a more organized job search.
        </p>
      </footer>
    </main>
  );
}
