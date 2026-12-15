import type {
  ApplicationRecord,
  ApplicationStatus,
} from "@/components/dashboard/mock-data";

export type FollowUpReminderClassification =
  | "upcoming"
  | "dueToday"
  | "overdue";

export type FollowUpReminder = {
  applicationId: string;
  followUpDate: string;
  company: string;
  jobTitle: string;
  nextAction: string;
  identity: string;
  classification: FollowUpReminderClassification;
};

export type FollowUpReminderGroups = {
  upcoming: FollowUpReminder[];
  dueToday: FollowUpReminder[];
  overdue: FollowUpReminder[];
};

const ineligibleStatuses: ApplicationStatus[] = [
  "Rejected",
  "Withdrawn",
  "Position Closed",
];

function isValidDateOnly(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return false;

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return day >= 1 && day <= daysInMonth[month - 1];
}

export function deriveFollowUpReminders(
  applications: ApplicationRecord[],
  today: string,
): FollowUpReminderGroups {
  if (!isValidDateOnly(today)) {
    throw new RangeError("Today's date must be a valid YYYY-MM-DD calendar date.");
  }

  const groups: FollowUpReminderGroups = {
    upcoming: [],
    dueToday: [],
    overdue: [],
  };

  for (const application of applications) {
    const { followUpDate } = application;
    if (
      !followUpDate ||
      !isValidDateOnly(followUpDate) ||
      ineligibleStatuses.includes(application.status)
    ) {
      continue;
    }

    const classification: FollowUpReminderClassification =
      followUpDate > today
        ? "upcoming"
        : followUpDate === today
          ? "dueToday"
          : "overdue";

    groups[classification].push({
      applicationId: application.id,
      followUpDate,
      company: application.company,
      jobTitle: application.jobTitle,
      nextAction: application.nextAction,
      identity: `${application.id}:${followUpDate}`,
      classification,
    });
  }

  groups.upcoming.sort((first, second) =>
    first.followUpDate.localeCompare(second.followUpDate),
  );
  groups.overdue.sort((first, second) =>
    first.followUpDate.localeCompare(second.followUpDate),
  );

  return groups;
}
