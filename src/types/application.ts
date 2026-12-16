export type ApplicationStatus =
  | "Saved / Interested"
  | "Applied"
  | "Assessment"
  | "Interview"
  | "Offer"
  | "Rejected"
  | "Withdrawn"
  | "Position Closed";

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
