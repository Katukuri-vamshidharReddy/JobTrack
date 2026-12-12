# JobTrack Project Context

## Product

JobTrack is a personal job application tracking web application. The initial
version is single-user and provides a responsive desktop and mobile interface.
Its primary purpose is to help a person track job applications, their statuses,
important dates, and follow-up actions.

## Priorities and scope

### P0 — Core MVP

- Add, edit, and delete job applications.
- Search applications by company name and job title.
- Filter applications by status and job type.
- View a dashboard with statistics and recent applications.

An application will support these details:

- Company name, job title, job type, status, and application date.
- Job URL, location, work arrangement, salary, and job description.
- CV version, recruiter or contact, notes, next action, and follow-up date.
- Last contact date and interview date.

Salary must support an amount and currency, with an optional pay period.

An application in the **Saved / Interested** status must be allowed to have no
application date. Do not require an application date when saving an application
that has not yet been applied for.

### P1 — Reminders and history

- Follow-up reminders grouped as upcoming, due today, and overdue.
- Status history for applications.
- An email digest for reminders, sent using Resend.

Reminder logic must prevent duplicate notifications. It must also account for a
changed or cleared follow-up date: pending reminders for an old date must not be
sent, and reminders must reflect the current follow-up date.

### P2 — Future features

These features are outside the initial MVP:

- Gmail integration
- AI extraction
- CV matching
- Browser extension
- Mobile application

Automatic status detection is also outside the MVP; it has not been assigned a
priority.

### Statuses

- Saved / Interested
- Applied
- Assessment
- Interview
- Offer
- Rejected
- Withdrawn
- Position Closed

## Technical direction

- Next.js App Router, React, and TypeScript.
- Tailwind CSS and shadcn/ui for the interface.
- Supabase PostgreSQL for data and Supabase Authentication for authentication.
- Row Level Security (RLS) to protect user data.
- Next.js Server Actions and Route Handlers for server-side operations.
- Vercel for deployment.
- Resend for the P1 email digest.
- Europe/Berlin for reminder scheduling and date/time display.

These are planned choices, not implemented infrastructure.

### Date and time semantics

Distinguish calendar dates from exact points in time. Store and handle
calendar-only values, such as application and follow-up dates, as date-only
values so timezone conversion does not shift the displayed day. Use timestamps
for events or other values where the exact moment matters. Last contact and
interview values should be date-only when no time is captured; if a specific
time matters, represent that moment as a timestamp.

Use the Europe/Berlin timezone when scheduling reminders and displaying
date/time values. Apply the distinction consistently in storage, business
logic, and the interface.

## Architecture and data

JobTrack is planned as a modular monolith. Do not introduce microservices.

Planned database tables:

- `applications`
- `application_events`
- `user_preferences`

The product is single-user initially, with Supabase Authentication. Every
application must belong to its authenticated user. Enforce ownership in the
data model and with RLS policies so users can only access their own applications
and related records.

Include duplicate application detection using company, role, and URL. The
matching behavior should account for those details together; the exact matching
and user-facing handling can be established during implementation.
