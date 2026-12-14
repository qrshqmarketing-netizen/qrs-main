-- Site polls and the "Why I'm here" welcome pop-up (owner, December 14 2026). Visitors answer without logging in; the website's server saves
-- each answer and each pop-up click, and the dashboard (/admin/polls/) shows the totals. lib/polls.js reads and writes these tables.
-- Run this once: Supabase dashboard -> SQL Editor -> New query -> paste this whole file -> Run. It is safe to run again.
-- Like the leads table, these tables are private: row level security on with no policies, so only the website's server (the secret key,
-- service_role) can read and write them. Nothing here stores an IP address, a name or an email: a visitor is a random id kept in their browser.

-- A poll the team writes in the dashboard.
--   options: [{ "id": "a1b2", "label": "Roof repair" }, ...] (2 to 8)
--   placement: 'articles' (a card at the end of every blog article) or 'site' (a small card that slides in on any page after some scrolling)
--   path_prefix: optional, e.g. '/residential-roofing/' to ask only on those pages
create table if not exists public.polls (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  description text,
  options jsonb not null default '[]'::jsonb,
  multiple boolean not null default false,     -- more than one answer allowed
  allow_other boolean not null default false,  -- an "Other" box for a few words
  show_results boolean not null default true,  -- show the percentages after answering
  placement text not null default 'articles' check (placement in ('articles', 'site')),
  path_prefix text,
  active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists polls_active_idx on public.polls (active, placement) where active;

-- One answer per visitor per poll (the unique index), so a refresh or a second click doesn't count twice
create table if not exists public.poll_responses (
  id bigint generated always as identity primary key,
  poll_id uuid not null references public.polls (id) on delete cascade,
  choices text[] not null default '{}',        -- option ids
  other_text text,
  path text,                                   -- the page it was answered on
  visitor text not null,                       -- random id from the visitor's browser
  created_at timestamptz not null default now()
);
create unique index if not exists poll_responses_one_per_visitor on public.poll_responses (poll_id, visitor);
create index if not exists poll_responses_poll_created_idx on public.poll_responses (poll_id, created_at desc);

-- Clicks and views of the site's own pop-ups. kind: 'welcome_shown', 'welcome_click' (value: emergency, repair, replace, inspect) or 'welcome_dismiss'.
create table if not exists public.site_events (
  id bigint generated always as identity primary key,
  kind text not null,
  value text,
  path text,
  visitor text,
  created_at timestamptz not null default now()
);
create index if not exists site_events_kind_created_idx on public.site_events (kind, created_at desc);

alter table public.polls enable row level security;
alter table public.poll_responses enable row level security;
alter table public.site_events enable row level security;

-- Totals for the dashboard, counted in the database instead of downloading every row
create or replace function public.poll_choice_counts(p_poll uuid)
returns table (choice text, answers bigint)
language sql stable
set search_path = ''
as $$
  select c as choice, count(*) as answers
  from public.poll_responses r, unnest(r.choices) as c
  where r.poll_id = p_poll
  group by c;
$$;

create or replace function public.poll_response_totals()
returns table (poll_id uuid, responses bigint, last_answer timestamptz)
language sql stable
set search_path = ''
as $$
  select r.poll_id, count(*), max(r.created_at) from public.poll_responses r group by r.poll_id;
$$;

create or replace function public.site_event_counts(p_kind_prefix text, p_since timestamptz)
returns table (kind text, value text, events bigint, visitors bigint)
language sql stable
set search_path = ''
as $$
  select e.kind, coalesce(e.value, ''), count(*), count(distinct e.visitor)
  from public.site_events e
  where e.kind like p_kind_prefix || '%' and e.created_at >= p_since
  group by e.kind, coalesce(e.value, '');
$$;

create or replace function public.site_event_pages(p_kind text, p_since timestamptz)
returns table (path text, value text, events bigint)
language sql stable
set search_path = ''
as $$
  select coalesce(e.path, ''), coalesce(e.value, ''), count(*)
  from public.site_events e
  where e.kind = p_kind and e.created_at >= p_since
  group by 1, 2
  order by 3 desc
  limit 200;
$$;

-- Only the website's server may call them
revoke all on function public.poll_choice_counts(uuid) from public, anon, authenticated;
revoke all on function public.poll_response_totals() from public, anon, authenticated;
revoke all on function public.site_event_counts(text, timestamptz) from public, anon, authenticated;
revoke all on function public.site_event_pages(text, timestamptz) from public, anon, authenticated;
grant execute on function public.poll_choice_counts(uuid) to service_role;
grant execute on function public.poll_response_totals() to service_role;
grant execute on function public.site_event_counts(text, timestamptz) to service_role;
grant execute on function public.site_event_pages(text, timestamptz) to service_role;
