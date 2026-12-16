-- Text follow-ups (owner, December 16 2026; lib/sms.js, lib/smsRun.js, /admin/texts/). Twilio sends and receives the texts; these tables keep them.
-- Run this once: Supabase dashboard -> SQL Editor -> New query -> paste this whole file -> Run. It is safe to run again.
-- Run scripts/supabase-campaigns.sql first (the campaigns table gets the text steps). Like the leads table, every table here is private:
-- row level security on with no policies, and only the website's server (the secret key, service_role) can read and write.

-- Consent to calls and texts, recorded on the lead when the form showing the consent wording was sent (the version of that wording, e.g.
-- 2026-12-16), or by the team when the person agreed on the phone ("team: <date>"). Empty = no consent on file: no automated texts.
alter table public.leads add column if not exists contact_consent text;

-- A campaign's text series, sent after its last email (when the lead has consent and a phone number):
-- [{ "delay_days": 2, "body": "..." }, ...]; a step's delay is counted from the step before it (the first, from the last email)
alter table public.campaigns add column if not exists sms_steps jsonb not null default '[]'::jsonb;

-- One row per lead in a campaign's text series.
-- state: active, completed, stopped (status changed), replied (they texted back), opted_out (STOP), failed
create table if not exists public.sms_enrollments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  lead_id uuid not null references public.leads (id) on delete cascade,
  phone text not null,                        -- E.164, e.g. +13105551234
  step integer not null default 0,
  next_send_at timestamptz,
  last_sent_at timestamptz,
  state text not null default 'active',
  last_error text,
  unique (campaign_id, lead_id)
);
create index if not exists sms_enrollments_due_idx on public.sms_enrollments (state, next_send_at);

-- Every text in and out. direction: in, out. status: draft (a reply waiting for the team's OK), queued, sent, delivered, failed,
-- undelivered, received. kind: series (a campaign step), manual (typed by the team), ai (a Claude draft the team approved), inbound.
create table if not exists public.sms_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_id uuid references public.leads (id) on delete set null,
  phone text not null,                        -- the other person's number, E.164
  direction text not null,
  kind text not null default 'manual',
  body text not null,
  status text not null default 'queued',
  twilio_sid text,
  error text,
  campaign_id uuid references public.campaigns (id) on delete set null,
  step integer,
  sent_by text,                               -- the team member who sent or approved it
  read_at timestamptz                         -- inbound: when the team opened the thread
);
create index if not exists sms_messages_phone_idx on public.sms_messages (phone, created_at desc);
create index if not exists sms_messages_lead_idx on public.sms_messages (lead_id, created_at desc);
create index if not exists sms_messages_sid_idx on public.sms_messages (twilio_sid);

-- Numbers that texted STOP (or that the team blocked): never texted or called by automation again. START removes the row.
create table if not exists public.phone_suppressions (
  phone text primary key,                     -- E.164
  created_at timestamptz not null default now(),
  reason text
);

alter table public.sms_enrollments enable row level security;
alter table public.sms_messages enable row level security;
alter table public.phone_suppressions enable row level security;
revoke all on public.sms_enrollments, public.sms_messages, public.phone_suppressions from anon, authenticated;
grant select, insert, update, delete on public.sms_enrollments, public.sms_messages, public.phone_suppressions to service_role;
