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

export type JobType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Internship";

export type WorkArrangement = "On-site" | "Hybrid" | "Remote";
export type PayPeriod = "hourly" | "monthly" | "yearly";

export type ApplicationRecord = {
  id: string;
  company: string;
  jobTitle: string;
  jobType: JobType;
  location: string;
  workArrangement: WorkArrangement;
  status: ApplicationStatus;
  dateApplied: string;
  jobUrl: string;
  salaryAmount: string;
  salaryCurrency: string;
  payPeriod: PayPeriod | "";
  jobDescription: string;
  recruiterName: string;
  recruiterEmail: string;
  cvVersion: string;
  notes: string;
  nextAction: string;
  followUpDate: string;
  lastContactDate: string;
  interviewDate: string;
};

export type ApplicationStatusEvent = {
  id: string;
  applicationId: string;
  previousStatus: ApplicationStatus | null;
  newStatus: ApplicationStatus;
  occurredAt: string;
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

export const applicationRecords: ApplicationRecord[] = [
  {
    id: "app-1",
    company: "SAP",
    jobTitle: "Senior AI Software Engineer",
    jobType: "Full-time",
    location: "Walldorf",
    workArrangement: "Hybrid",
    status: "Interview",
    dateApplied: "2026-10-10",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
  {
    id: "app-2",
    company: "Celonis",
    jobTitle: "Machine Learning Engineer",
    jobType: "Full-time",
    location: "Munich",
    workArrangement: "Hybrid",
    status: "Applied",
    dateApplied: "2026-10-08",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
  {
    id: "app-3",
    company: "Aleph Alpha",
    jobTitle: "AI Platform Engineer",
    jobType: "Full-time",
    location: "Heidelberg",
    workArrangement: "On-site",
    status: "Assessment",
    dateApplied: "2026-10-05",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
  {
    id: "app-4",
    company: "Siemens",
    jobTitle: "Software Engineer - Industrial AI",
    jobType: "Full-time",
    location: "Berlin",
    workArrangement: "Remote",
    status: "Offer",
    dateApplied: "2026-09-28",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
  {
    id: "app-5",
    company: "Mistral Berlin",
    jobTitle: "Frontend Software Engineer",
    jobType: "Full-time",
    location: "Berlin",
    workArrangement: "Hybrid",
    status: "Saved / Interested",
    dateApplied: "",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
  {
    id: "app-6",
    company: "N26",
    jobTitle: "Backend Engineer, Data Platform",
    jobType: "Contract",
    location: "Berlin",
    workArrangement: "Remote",
    status: "Rejected",
    dateApplied: "2026-09-18",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
  {
    id: "app-7",
    company: "Mercedes-Benz",
    jobTitle: "AI Research Intern",
    jobType: "Internship",
    location: "Stuttgart",
    workArrangement: "On-site",
    status: "Applied",
    dateApplied: "2026-09-12",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
  {
    id: "app-8",
    company: "Personio",
    jobTitle: "Senior Product Engineer",
    jobType: "Full-time",
    location: "Munich",
    workArrangement: "Hybrid",
    status: "Withdrawn",
    dateApplied: "2026-09-04",
    jobUrl: "",
    salaryAmount: "",
    salaryCurrency: "EUR",
    payPeriod: "",
    jobDescription: "",
    recruiterName: "",
    recruiterEmail: "",
    cvVersion: "",
    notes: "",
    nextAction: "",
    followUpDate: "",
    lastContactDate: "",
    interviewDate: "",
  },
];
