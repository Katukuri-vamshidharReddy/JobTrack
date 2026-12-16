# JobTrack

**A full-stack job application tracker to organize, manage, and monitor your job search in one place.**

<p align="center">
  <a href="https://job-track-phi-blue.vercel.app">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20JobTrack-2563eb?style=for-the-badge" alt="Live Demo"/>
  </a>
  <a href="https://github.com/Katukuri-vamshidharReddy/JobTrack">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub Repository"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.1-black?style=flat-square&logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4.3.3-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase" alt="Supabase"/>
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?style=flat-square&logo=vercel" alt="Vercel"/>
</p>

---

## Overview

JobTrack is a responsive full-stack web application designed to help job seekers organize and manage their job applications from a centralized dashboard.

Instead of tracking applications across spreadsheets, notes, and emails, JobTrack provides a single place to record application details, monitor progress, maintain status history, and manage follow-up actions.

The application uses Supabase Authentication and PostgreSQL for persistent, user-specific data storage, with Row Level Security (RLS) enforcing data access boundaries.

**Live Application:** https://job-track-phi-blue.vercel.app

## Features

### Authentication and Security
- Email and password sign-up and login.
- Email confirmation through an authentication callback.
- Sign-out and protected application routes.
- Server-side authentication and authorization.
- User-specific database access using PostgreSQL Row Level Security.

### Job Application Management
- Create, view, edit, and delete applications.
- Track company name, job title, job type, and application status.
- Store job URLs, descriptions, locations, and work arrangements.
- Record salary amount, currency, and pay period.
- Store recruiter and contact information.
- Maintain CV version details and personal notes.
- Track application date, last-contact date, interview date, and follow-up date.
- Allow Saved / Interested applications without an application date.

### Dashboard and Application Tracking
- Dashboard statistics and application summaries.
- Recently added applications.
- Search by company name and job title.
- Filter by application status and job type.
- Visual status indicators.
- Application status history automatically recorded through database triggers.

### Follow-up Reminders
- Upcoming follow-up reminders.
- Due-today reminders.
- Overdue follow-up reminders.
- Reminders derived from application follow-up dates.
- Terminal application statuses excluded from active reminders.

### Responsive Interface
- Responsive desktop and mobile layouts.
- Application details dialogs.
- Form validation and user feedback.
- Branded error and not-found pages.

## Application Statuses

JobTrack supports eight application statuses:

| Status | Description |
|---|---|
| Saved / Interested | Job opportunity saved for later |
| Applied | Application submitted |
| Assessment | Assessment or technical test stage |
| Interview | Interview process |
| Offer | Offer received |
| Rejected | Application rejected |
| Withdrawn | Application withdrawn |
| Position Closed | Position no longer available |

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 16.5.1, React 19.3.1 |
| Language | TypeScript 5.x |
| Styling | Tailwind CSS 4.3.3 |
| Backend | Next.js Server Actions and Route Handlers |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Security | PostgreSQL Row Level Security |
| Supabase Integration | @supabase/ssr 0.12.0, @supabase/supabase-js 2.109.0 |
| Deployment | Vercel |
| Version Control | Git and GitHub |

## Architecture

JobTrack follows the Next.js App Router architecture.

- **Presentation layer:** React components and Tailwind CSS.
- **Application layer:** Next.js Server Actions handle authenticated application operations.
- **Authentication layer:** Supabase Auth manages user authentication and sessions.
- **Data layer:** Supabase PostgreSQL stores applications and status history.
- **Security layer:** PostgreSQL RLS policies enforce user-level data isolation.
- **Deployment layer:** Vercel hosts the production application.

Application status history is recorded through PostgreSQL database triggers rather than client-side inserts.

## Database Schema

The database schema is maintained through SQL migrations.

The initial migration is located at:

`supabase/migrations/0001_initial_schema.sql`

It creates the following tables:

| Table | Purpose |
|---|---|
| `applications` | Stores job application records |
| `application_events` | Maintains application status history |
| `user_preferences` | Stores user preference data |

The migration also defines indexes, constraints, triggers, grants, and Row Level Security policies.

## Getting Started

### Prerequisites

- Node.js 20.19 or newer.
- npm.
- A Supabase project.

### 1. Clone the repository

```bash
git clone https://github.com/Katukuri-vamshidharReddy/JobTrack.git
cd JobTrack
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your own Supabase project credentials.

**Security note:** Never commit `.env.local`, database passwords, service-role keys, or other private credentials to GitHub.

### 4. Configure the database

Apply the SQL migration:

`supabase/migrations/0001_initial_schema.sql`

Use the Supabase SQL Editor or your approved migration workflow.

This migration creates the required database tables, indexes, constraints, triggers, grants, and RLS policies.

### 5. Configure Supabase Authentication

In your Supabase project, open:

**Authentication → URL Configuration**

For local development, configure:

**Site URL**
```text
http://localhost:3000
```

**Redirect URL**
```text
http://localhost:3000/auth/callback
```

For production, configure your deployment domain as the Site URL and allow:

```text
https://your-domain.com/auth/callback
```

The sign-up action builds the callback URL from the request origin, and the callback route exchanges the confirmation code for an authenticated session.

### 6. Start the development server

```bash
npm run dev
```

Open the application at:

http://localhost:3000

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |

There is currently no automated test script configured in `package.json`.

## Project Structure

```text
JobTrack/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── actions.ts
│   │   ├── (protected)/
│   │   │   ├── applications/
│   │   │   ├── actions.ts
│   │   │   ├── error.tsx
│   │   │   └── page.tsx
│   │   ├── auth/
│   │   │   └── callback/
│   │   ├── error.tsx
│   │   ├── layout.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── applications/
│   │   ├── auth/
│   │   └── dashboard/
│   ├── lib/
│   │   ├── follow-up-reminders.ts
│   │   └── supabase/
│   ├── types/
│   └── proxy.ts
├── supabase/
│   └── migrations/
│       └── 0001_initial_schema.sql
├── public/
├── .gitignore
├── package.json
├── package-lock.json
├── next.config.ts
└── README.md
```

## Deployment

JobTrack is deployed on Vercel and connected to its GitHub repository.

**Production URL:** https://job-track-phi-blue.vercel.app

To deploy your own instance:

1. Import the GitHub repository into Vercel.
2. Configure `NEXT_PUBLIC_SUPABASE_URL`.
3. Configure `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
4. Apply the database migration to your Supabase project.
5. Configure the production Site URL and authentication callback.
6. Deploy the application.

## Current Limitations

The following features are not currently implemented:

- Automated email reminders and email digests.
- Gmail integration.
- AI-powered job description extraction.
- CV matching and automated candidate scoring.
- Browser extension.
- Native mobile application.
- Automatic application status detection.
- User-configurable timezone preferences.
- Application settings interface.
- Automated test suite.

Additional notes:

- Follow-up reminders are displayed inside the application; they do not send email notifications.
- Reminder and date display timezone is currently fixed to Europe/Berlin.
- The `user_preferences` table exists, but preferences are not yet managed through the application settings interface.
- CV version is stored as descriptive metadata; CV matching is not provided.

## Future Improvements

Potential future enhancements include:

- Automated email notifications.
- AI-assisted job description analysis.
- CV-to-job description matching.
- Advanced application analytics.
- Configurable reminder preferences.
- Automated testing and continuous integration.

## Contributing

Suggestions, bug reports, and contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run linting and production build checks.
5. Submit a pull request describing your changes.

## License

No license has currently been added. All rights are reserved by the repository owner unless a license is added.

---

**Built with Next.js, TypeScript, Supabase, and PostgreSQL.**
