# JobTrack

JobTrack is a responsive web application for tracking personal job
applications. Sign in to manage applications, monitor their statuses and
important dates, and keep follow-up actions in one place. Application data is
stored in Supabase and scoped to the authenticated user.

## Implemented features

- Email and password sign-up and login, email confirmation callback, sign-out,
  and protected dashboard and application routes.
- Persistent application create, edit, and delete operations using Supabase
  PostgreSQL and server-side actions.
- Application details for company, job title, job type, status, application
  date, URL, location, work arrangement, salary, description, CV version,
  recruiter/contact information, notes, next action, follow-up date, last
  contact date, and interview date.
- Saved / Interested applications can omit an application date.
- Search by company and job title, with status and job-type filters.
- Dashboard statistics, recent applications, and upcoming, due-today, and
  overdue in-app follow-up reminders.
- Status history recorded by database triggers and displayed in application
  details.
- Responsive layouts for desktop and mobile.

Supported application statuses are Saved / Interested, Applied, Assessment,
Interview, Offer, Rejected, Withdrawn, and Position Closed.

## Technology

- Next.js 16.5.1 App Router, React 19.3.1, and TypeScript 5.x.
- Tailwind CSS 4.3.3 with `@tailwindcss/turbopack` 4.3.3.
- Supabase PostgreSQL and Auth via `@supabase/ssr` 0.12.0 and
  `@supabase/supabase-js` 2.109.0.
- Row Level Security (RLS), Next.js Server Actions, and a Route Handler for
  authentication callbacks.
- Vercel is the intended deployment platform.

## Prerequisites

- Node.js 20.19 or newer. Next.js 16 declares a minimum Node.js version of
  20.9.0.
- npm.
- A Supabase project.

## Local setup

1. Install dependencies from the repository root:

   ```sh
   npm ci
   ```

2. Create a local `.env.local` file and configure these variable names with the
   values from your Supabase project:

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

   `.env.local` is ignored by Git. Do not commit environment files.

3. Apply the database migration at
   [`supabase/migrations/0001_initial_schema.sql`](./supabase/migrations/0001_initial_schema.sql)
   to your Supabase project using your approved migration workflow. It creates
   the application, status-event, and user-preference tables, indexes,
   constraints, triggers, grants, and RLS policies.

4. Configure Supabase Auth:

   - Set the Site URL to the local app origin while developing, for example
     `http://localhost:3000`.
   - Allow the local email-confirmation callback URL
     `http://localhost:3000/auth/callback`.
   - For production, set the Site URL to your canonical HTTPS domain and allow
     `https://<your-domain>/auth/callback`. Add preview callback URLs only if
     sign-up and confirmation flows will be tested on Vercel previews.

   The sign-up action builds the callback URL from the request origin; the
   callback route exchanges the confirmation code for a session.

## Development and build commands

Start the local development server:

```sh
npm run dev
```

Run linting:

```sh
npm run lint
```

Create a production build and run it locally:

```sh
npm run build
npm run start
```

There is no automated test script configured in `package.json`.

## Project structure

```text
src/
  app/
    (auth)/              Login, sign-up, and authentication actions
    (protected)/         Dashboard, applications, shared protected layout
    auth/callback/       Supabase email-confirmation callback
    not-found.tsx        Branded not-found page
  components/
    applications/        Application list, forms, dialogs, and history
    auth/                Login and sign-up form
    dashboard/           Sidebar, statistics, recent applications, reminders
  lib/
    follow-up-reminders.ts
    supabase/             Supabase clients, data access, and mappers
  types/                  Application domain and database types
supabase/
  migrations/             Database schema and RLS migration
```

## Current limitations and planned features

- Follow-up reminders are displayed in the application; there are no email
  reminders or automated email digests.
- The reminder and date display timezone is currently fixed to Europe/Berlin;
  timezone preferences are not user-configurable in the UI.
- The database has a `user_preferences` table, but preferences are not yet
  managed through application settings.
- Gmail integration, AI extraction, CV matching, a browser extension, a mobile
  application, and automatic status detection are not implemented.
- The stored CV version is descriptive metadata; CV matching is not provided.
- No automated tests are configured. Run lint and build checks and perform
  manual smoke tests for the flows you plan to release.
