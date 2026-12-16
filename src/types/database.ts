import type {
  ApplicationStatus,
  JobType,
  PayPeriod,
  WorkArrangement,
} from "@/types/application";

export type ApplicationRow = {
  id: string;
  user_id: string;
  company: string;
  job_title: string;
  job_type: JobType;
  location: string;
  work_arrangement: WorkArrangement;
  status: ApplicationStatus;
  date_applied: string | null;
  job_url: string;
  salary_amount: number | null;
  salary_currency: string;
  pay_period: PayPeriod | null;
  job_description: string;
  recruiter_name: string;
  recruiter_email: string;
  cv_version: string;
  notes: string;
  next_action: string;
  follow_up_date: string | null;
  last_contact_date: string | null;
  interview_date: string | null;
  created_at: string;
  updated_at: string;
};

export type ApplicationInsert = {
  id?: string;
  user_id: string;
  company: string;
  job_title: string;
  job_type?: JobType;
  location?: string;
  work_arrangement?: WorkArrangement;
  status?: ApplicationStatus;
  date_applied?: string | null;
  job_url?: string;
  salary_amount?: number | null;
  salary_currency?: string;
  pay_period?: PayPeriod | null;
  job_description?: string;
  recruiter_name?: string;
  recruiter_email?: string;
  cv_version?: string;
  notes?: string;
  next_action?: string;
  follow_up_date?: string | null;
  last_contact_date?: string | null;
  interview_date?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type ApplicationUpdate = {
  id?: string;
  user_id?: string;
  company?: string;
  job_title?: string;
  job_type?: JobType;
  location?: string;
  work_arrangement?: WorkArrangement;
  status?: ApplicationStatus;
  date_applied?: string | null;
  job_url?: string;
  salary_amount?: number | null;
  salary_currency?: string;
  pay_period?: PayPeriod | null;
  job_description?: string;
  recruiter_name?: string;
  recruiter_email?: string;
  cv_version?: string;
  notes?: string;
  next_action?: string;
  follow_up_date?: string | null;
  last_contact_date?: string | null;
  interview_date?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type ApplicationEventRow = {
  id: string;
  application_id: string;
  user_id: string;
  previous_status: ApplicationStatus | null;
  new_status: ApplicationStatus;
  occurred_at: string;
};

export type ApplicationEventInsert = {
  id?: string;
  application_id: string;
  user_id: string;
  previous_status?: ApplicationStatus | null;
  new_status: ApplicationStatus;
  occurred_at?: string;
};

export type ApplicationEventUpdate = {
  id?: string;
  application_id?: string;
  user_id?: string;
  previous_status?: ApplicationStatus | null;
  new_status?: ApplicationStatus;
  occurred_at?: string;
};

export type UserPreferenceRow = {
  user_id: string;
  timezone: string;
  created_at: string;
  updated_at: string;
};

export type UserPreferenceInsert = {
  user_id: string;
  timezone?: string;
  created_at?: string;
  updated_at?: string;
};

export type UserPreferenceUpdate = {
  user_id?: string;
  timezone?: string;
  created_at?: string;
  updated_at?: string;
};

export type Database = {
  public: {
    Tables: {
      applications: {
        Row: ApplicationRow;
        Insert: ApplicationInsert;
        Update: ApplicationUpdate;
        Relationships: [
          {
            foreignKeyName: "applications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      application_events: {
        Row: ApplicationEventRow;
        Insert: ApplicationEventInsert;
        Update: ApplicationEventUpdate;
        Relationships: [
          {
            foreignKeyName: "application_events_application_owner_fkey";
            columns: ["application_id", "user_id"];
            isOneToOne: false;
            referencedRelation: "applications";
            referencedColumns: ["id", "user_id"];
          },
          {
            foreignKeyName: "application_events_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      user_preferences: {
        Row: UserPreferenceRow;
        Insert: UserPreferenceInsert;
        Update: UserPreferenceUpdate;
        Relationships: [
          {
            foreignKeyName: "user_preferences_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
