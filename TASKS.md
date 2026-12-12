# JobTrack Roadmap

All work below is planned and unchecked; no implementation has been completed.

## 1. Project foundation

- [ ] Confirm product requirements and technical decisions.
- [ ] Establish the Next.js App Router project structure and TypeScript conventions.
- [ ] Configure the planned Tailwind CSS and shadcn/ui foundation.
- [ ] Document environment variable names and local development prerequisites without committing secrets.

## 2. Frontend setup and UI

- [ ] Create the responsive application shell for desktop and mobile.
- [ ] Define shared UI patterns for navigation, forms, lists, and feedback states.
- [ ] Build application list, application form, and dashboard page layouts.
- [ ] Check core layouts and interactions at desktop and mobile sizes.

## 3. Supabase setup and authentication

- [ ] Configure Supabase project connectivity using local environment variables.
- [ ] Design the `applications`, `application_events`, and `user_preferences` tables.
- [ ] Configure authentication for the initial single-user product.
- [ ] Add and verify Row Level Security policies for user-owned data.

## 4. Application CRUD — P0

- [ ] Implement create, read, update, and delete operations for applications.
- [ ] Support all MVP application fields and status values.
- [ ] Support salary amount, currency, and optional pay period.
- [ ] Allow Saved / Interested applications without an application date.
- [ ] Validate application input and add duplicate detection using company, role, and URL.
- [ ] Add focused tests for application validation and business rules.

## 5. Dashboard, search and filters — P0

- [ ] Show dashboard statistics and recent applications.
- [ ] Search applications by company name and job title.
- [ ] Filter applications by status and job type.
- [ ] Verify empty, loading, and error states for dashboard and application views.

## 6. Status history and follow-up reminders — P1

- [ ] Record application status changes in `application_events`.
- [ ] Display the status history for an application.
- [ ] Show upcoming, due-today, and overdue follow-up reminders.
- [ ] Distinguish date-only values from timestamps and apply Europe/Berlin for reminder scheduling and date/time display.
- [ ] Prevent duplicate reminder notifications.
- [ ] Ensure changed or cleared follow-up dates invalidate reminders for the old date.

## 7. Email digest — P1

- [ ] Configure Resend for email delivery without exposing credentials.
- [ ] Define and implement an email digest for follow-up reminders.
- [ ] Test digest scheduling, duplicate prevention, and changed-date behavior safely.

## 8. Testing, security and deployment

- [ ] Add and run tests for important business logic and user flows.
- [ ] Review authorization, input validation, and RLS behavior.
- [ ] Verify responsive behavior and production build.
- [ ] Configure Vercel deployment and production environment variables.
- [ ] Document deployment and operational checks.

## P2 — Future features (outside the MVP)

- [ ] Explore Gmail integration.
- [ ] Explore AI extraction.
- [ ] Explore CV matching.
- [ ] Explore a browser extension.
- [ ] Explore a mobile application.
