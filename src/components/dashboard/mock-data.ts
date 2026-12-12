export type ApplicationStatus =
  | "Saved / Interested"
  | "Applied"
  | "Assessment"
  | "Interview"
  | "Offer"
  | "Rejected"
  | "Withdrawn"
  | "Position Closed";

export type RecentApplication = {
  company: string;
  jobTitle: string;
  location: string;
  status: ApplicationStatus;
  dateApplied: string;
};

export type Followup = {
  company: string;
  role: string;
  date: string;
  tone: "indigo" | "amber" | "emerald";
};

export type Kpi = {
  label: "Total Applications" | "Applied" | "Interviews" | "Offers";
  value: number;
  change: string;
  icon: "briefcase" | "send" | "calendar" | "award";
};

export const kpis: Kpi[] = [
  { label: "Total Applications", value: 24, change: "+4 this month", icon: "briefcase" },
  { label: "Applied", value: 15, change: "62% of total", icon: "send" },
  { label: "Interviews", value: 6, change: "3 upcoming", icon: "calendar" },
  { label: "Offers", value: 2, change: "Best: 1 accepted", icon: "award" },
];

export const recentApplications: RecentApplication[] = [
  {
    company: "SAP",
    jobTitle: "Senior AI Software Engineer",
    location: "Walldorf",
    status: "Interview",
    dateApplied: "2026-10-10",
  },
  {
    company: "Celonis",
    jobTitle: "Machine Learning Engineer",
    location: "Munich",
    status: "Applied",
    dateApplied: "2026-10-08",
  },
  {
    company: "Aleph Alpha",
    jobTitle: "AI Platform Engineer",
    location: "Heidelberg",
    status: "Assessment",
    dateApplied: "2026-10-05",
  },
  {
    company: "Siemens",
    jobTitle: "Software Engineer - Industrial AI",
    location: "Berlin",
    status: "Offer",
    dateApplied: "2026-09-28",
  },
  {
    company: "Mistral Berlin",
    jobTitle: "Frontend Software Engineer",
    location: "Berlin",
    status: "Saved / Interested",
    dateApplied: "",
  },
];

export const upcomingFollowups: Followup[] = [
  {
    company: "SAP",
    role: "Senior AI Software Engineer",
    date: "2026-10-16",
    tone: "indigo",
  },
  {
    company: "Celonis",
    role: "Machine Learning Engineer",
    date: "2026-10-18",
    tone: "amber",
  },
  {
    company: "Siemens",
    role: "Software Engineer - Industrial AI",
    date: "2026-10-21",
    tone: "emerald",
  },
];
