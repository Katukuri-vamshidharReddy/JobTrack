"use client";

import { useEffect, useState } from "react";
import { useApplicationsContext } from "@/components/applications/application-state-provider";
import {
  deriveFollowUpReminders,
  type FollowUpReminder,
  type FollowUpReminderGroups,
} from "@/lib/follow-up-reminders";

const datePartsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const dateTimePartsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const toneStyles = {
  overdue: "bg-red-50 text-red-700",
  dueToday: "bg-amber-50 text-amber-800",
  upcoming: "bg-indigo-50 text-indigo-700",
};

const emptyReminderGroups: FollowUpReminderGroups = {
  overdue: [],
  dueToday: [],
  upcoming: [],
};

function getDateParts(formatter: Intl.DateTimeFormat, date: Date) {
  const parts = formatter.formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  return {
    year: value("year"),
    month: value("month"),
    day: value("day"),
    hour: value("hour"),
    minute: value("minute"),
    second: value("second"),
  };
}

function getBerlinCalendarDate(date: Date): string {
  const { year, month, day } = getDateParts(datePartsFormatter, date);
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getNextCalendarDate(date: string): string {
  let [year, month, day] = date.split("-").map(Number);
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

  day += 1;
  if (day > daysInMonth[month - 1]) {
    day = 1;
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }

  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function utcTimestamp(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
): number {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(hour, minute, second, 0);
  return date.getTime();
}

function getBerlinMidnightTimestamp(date: string): number {
  const [year, month, day] = date.split("-").map(Number);
  const targetAsUtc = utcTimestamp(year, month, day, 0, 0, 0);
  let timestamp = targetAsUtc;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = getDateParts(dateTimePartsFormatter, new Date(timestamp));
    const representedAsUtc = utcTimestamp(
      parts.year,
      parts.month,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
    );
    const adjustment = targetAsUtc - representedAsUtc;
    if (adjustment === 0) break;
    timestamp += adjustment;
  }

  return timestamp;
}

function formatFollowUpDate(date: string): string {
  const year = date.slice(0, 4);
  const month = Number(date.slice(5, 7));
  const day = date.slice(8, 10);
  return `${day} ${monthNames[month - 1]} ${year}`;
}

function ReminderGroup({
  title,
  emptyMessage,
  reminders,
  tone,
}: {
  title: string;
  emptyMessage: string;
  reminders: FollowUpReminder[];
  tone: keyof typeof toneStyles;
}) {
  const headingId = `followups-${tone}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="border-b border-slate-100 last:border-b-0"
    >
      <div className="px-5 pb-2 pt-4">
        <h3 className="text-sm font-semibold text-slate-900" id={headingId}>
          {title}
        </h3>
      </div>

      {reminders.length === 0 ? (
        <p className="px-5 pb-4 text-xs text-slate-500">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {reminders.map((reminder) => (
            <li
              className="flex items-start gap-3 px-5 py-4"
              key={reminder.identity}
            >
              <div
                aria-hidden="true"
                className={`flex size-11 shrink-0 flex-col items-center justify-center rounded-xl text-xs font-semibold ${toneStyles[tone]}`}
              >
                <span>{reminder.followUpDate.slice(8, 10)}</span>
                <span className="text-[10px] uppercase">
                  {monthNames[Number(reminder.followUpDate.slice(5, 7)) - 1]}
                </span>
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950">
                  {reminder.company}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-600">
                  {reminder.jobTitle}
                </p>
                <time
                  className="mt-1 block text-xs font-medium text-slate-600"
                  dateTime={reminder.followUpDate}
                >
                  {formatFollowUpDate(reminder.followUpDate)}
                </time>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {reminder.nextAction || "No next action specified."}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function UpcomingFollowups() {
  const { state } = useApplicationsContext();
  const [today, setToday] = useState("");

  useEffect(() => {
    let midnightTimer: ReturnType<typeof setTimeout> | null = null;

    function refreshToday() {
      setToday(getBerlinCalendarDate(new Date()));
    }

    function scheduleMidnightRefresh() {
      if (midnightTimer !== null) clearTimeout(midnightTimer);
      const now = new Date();
      const berlinToday = getBerlinCalendarDate(now);
      const nextDate = getNextCalendarDate(berlinToday);
      const delay = Math.max(
        1,
        getBerlinMidnightTimestamp(nextDate) - now.getTime(),
      );

      midnightTimer = setTimeout(() => {
        refreshToday();
        scheduleMidnightRefresh();
      }, delay);
    }

    function handleVisibilityChange() {
      if (document.visibilityState !== "visible") return;
      refreshToday();
      scheduleMidnightRefresh();
    }

    refreshToday();
    scheduleMidnightRefresh();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (midnightTimer !== null) clearTimeout(midnightTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const reminders = today
    ? deriveFollowUpReminders(state.applications, today)
    : emptyReminderGroups;

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white shadow-sm"
      aria-labelledby="followups-heading"
    >
      <div className="border-b border-slate-100 px-5 py-5">
        <h2 className="font-semibold text-slate-950" id="followups-heading">
          Upcoming Follow-ups
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Reminder dates use Europe/Berlin
        </p>
      </div>

      <ReminderGroup
        title="Overdue"
        emptyMessage="No overdue follow-ups."
        reminders={reminders.overdue}
        tone="overdue"
      />
      <ReminderGroup
        title="Due Today"
        emptyMessage="No follow-ups due today."
        reminders={reminders.dueToday}
        tone="dueToday"
      />
      <ReminderGroup
        title="Upcoming"
        emptyMessage="No upcoming follow-ups."
        reminders={reminders.upcoming}
        tone="upcoming"
      />
    </section>
  );
}
