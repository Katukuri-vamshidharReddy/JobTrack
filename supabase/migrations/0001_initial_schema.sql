CREATE TABLE public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  company TEXT NOT NULL CHECK (btrim(company) <> ''),
  job_title TEXT NOT NULL CHECK (btrim(job_title) <> ''),
  job_type TEXT NOT NULL DEFAULT 'Full-time'
    CHECK (job_type IN ('Full-time', 'Part-time', 'Contract', 'Internship')),
  location TEXT NOT NULL DEFAULT '',
  work_arrangement TEXT NOT NULL DEFAULT 'On-site'
    CHECK (work_arrangement IN ('On-site', 'Hybrid', 'Remote')),
  status TEXT NOT NULL DEFAULT 'Saved / Interested'
    CHECK (
      status IN (
        'Saved / Interested',
        'Applied',
        'Assessment',
        'Interview',
        'Offer',
        'Rejected',
        'Withdrawn',
        'Position Closed'
      )
    ),
  date_applied DATE,
  job_url TEXT NOT NULL DEFAULT '',
  salary_amount NUMERIC(14, 2)
    CHECK (salary_amount IS NULL OR salary_amount >= 0),
  salary_currency TEXT NOT NULL DEFAULT 'EUR',
  pay_period TEXT
    CHECK (pay_period IS NULL OR pay_period IN ('hourly', 'monthly', 'yearly')),
  job_description TEXT NOT NULL DEFAULT '',
  recruiter_name TEXT NOT NULL DEFAULT '',
  recruiter_email TEXT NOT NULL DEFAULT '',
  cv_version TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  next_action TEXT NOT NULL DEFAULT '',
  follow_up_date DATE,
  last_contact_date DATE,
  interview_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT applications_id_user_id_key UNIQUE (id, user_id)
);

CREATE TABLE public.application_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL,
  user_id UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  previous_status TEXT
    CHECK (
      previous_status IS NULL
      OR previous_status IN (
        'Saved / Interested',
        'Applied',
        'Assessment',
        'Interview',
        'Offer',
        'Rejected',
        'Withdrawn',
        'Position Closed'
      )
    ),
  new_status TEXT NOT NULL
    CHECK (
      new_status IN (
        'Saved / Interested',
        'Applied',
        'Assessment',
        'Interview',
        'Offer',
        'Rejected',
        'Withdrawn',
        'Position Closed'
      )
    ),
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT application_events_application_owner_fkey
    FOREIGN KEY (application_id, user_id)
    REFERENCES public.applications (id, user_id)
    ON DELETE CASCADE
);

CREATE TABLE public.user_preferences (
  user_id UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  timezone TEXT NOT NULL DEFAULT 'Europe/Berlin'
    CHECK (btrim(timezone) <> ''),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX applications_user_status_idx
  ON public.applications (user_id, status);

CREATE INDEX applications_user_follow_up_date_idx
  ON public.applications (user_id, follow_up_date)
  WHERE follow_up_date IS NOT NULL;

CREATE INDEX application_events_application_occurred_at_idx
  ON public.application_events (application_id, occurred_at DESC);

CREATE INDEX application_events_user_occurred_at_idx
  ON public.application_events (user_id, occurred_at DESC);

CREATE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER applications_set_updated_at
BEFORE UPDATE ON public.applications
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER user_preferences_set_updated_at
BEFORE UPDATE ON public.user_preferences
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE FUNCTION public.record_application_status_event()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.application_events (
      application_id,
      user_id,
      previous_status,
      new_status
    )
    VALUES (
      NEW.id,
      NEW.user_id,
      NULL,
      NEW.status
    );
  ELSE
    INSERT INTO public.application_events (
      application_id,
      user_id,
      previous_status,
      new_status
    )
    VALUES (
      NEW.id,
      NEW.user_id,
      OLD.status,
      NEW.status
    );
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER applications_record_initial_status
AFTER INSERT ON public.applications
FOR EACH ROW
EXECUTE FUNCTION public.record_application_status_event();

CREATE TRIGGER applications_record_status_change
AFTER UPDATE OF status ON public.applications
FOR EACH ROW
WHEN (OLD.status IS DISTINCT FROM NEW.status)
EXECUTE FUNCTION public.record_application_status_event();

REVOKE ALL PRIVILEGES ON FUNCTION public.set_updated_at()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL PRIVILEGES ON FUNCTION public.record_application_status_event()
  FROM PUBLIC, anon, authenticated;

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY applications_select_own
  ON public.applications
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY applications_insert_own
  ON public.applications
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY applications_update_own
  ON public.applications
  FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY applications_delete_own
  ON public.applications
  FOR DELETE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY application_events_select_own
  ON public.application_events
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY user_preferences_select_own
  ON public.user_preferences
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY user_preferences_insert_own
  ON public.user_preferences
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY user_preferences_update_own
  ON public.user_preferences
  FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY user_preferences_delete_own
  ON public.user_preferences
  FOR DELETE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

REVOKE ALL PRIVILEGES ON TABLE public.applications
  FROM PUBLIC, anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public.application_events
  FROM PUBLIC, anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public.user_preferences
  FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE
  ON TABLE public.applications TO authenticated;
GRANT SELECT
  ON TABLE public.application_events TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE
  ON TABLE public.user_preferences TO authenticated;
