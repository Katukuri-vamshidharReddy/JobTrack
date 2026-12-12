# JobTrack

JobTrack is a planned personal job application tracking web application. Its
initial release is intended for a single user, with a responsive desktop and
mobile interface for tracking applications, statuses, important dates, and
follow-up actions.

## Priorities and scope

### P0 — Core MVP

- Creating, editing, and deleting job applications.
- Application details such as company, role, job type, status, relevant dates,
  contact information, notes, and next actions.
- Salary amount and currency, with an optional pay period.
- Applications in Saved / Interested status without an application date.
- Search by company and job title, and filters by status and job type.
- A dashboard with statistics and recent applications.

### P1 — Reminders and history

- Follow-up reminders for upcoming, due-today, and overdue actions.
- Application status history.
- An email digest for reminders.

Reminder logic must prevent duplicate notifications and account for changed or
cleared follow-up dates so reminders for an old date are not sent.

### P2 — Future features

Gmail integration, AI extraction, CV matching, a browser extension, and a
mobile application are outside the initial MVP. Automatic status detection is
also outside the MVP and has not been assigned a priority.

See [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) for the full field list, status
values, architecture, and scope boundaries.

## Planned stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS and shadcn/ui
- Supabase PostgreSQL and authentication, with Row Level Security
- Next.js Server Actions and Route Handlers
- Vercel deployment
- Resend email digest for P1 reminders
- Europe/Berlin for reminder scheduling and date/time display

Calendar-only values should be represented as date-only values, while exact
moments should use timestamps. The Europe/Berlin timezone applies to reminder
scheduling and date/time display.

## Development status

The initial Next.js, React, TypeScript, and Tailwind CSS foundation is in place
with a responsive placeholder page. Application workflows, authentication,
database infrastructure, and reminders have not been implemented. The roadmap
is tracked in [TASKS.md](./TASKS.md); all tasks remain unchecked.

## Local development

Prerequisites: Node.js 20.19 or newer and npm.

From the repository root, install dependencies and start the development
server:

```sh
npm install
npm run dev
```

Run the available checks with `npm run lint` and `npm run build`. The current
placeholder does not require environment variables; setup for future services
will be documented when those integrations are implemented.

## Future features

Gmail integration, AI extraction, CV matching, a browser extension, automatic
status detection, and a mobile application are explicitly outside the MVP.
