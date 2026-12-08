-- Saved roof measurements (owner, December 8 2026, "like Nearmap"): the team's measuring workspace at /admin/measure/ saves a measured
-- address with its hand edits (outline, sections, solar areas, edge types, measurements) and notes, and can link it to a lead
-- (lib/roofMeasurements.js, components/admin/RoofWorkspace.jsx).
-- Run this once: Supabase dashboard -> SQL Editor -> New query -> paste this whole file -> Run. It is safe to run again.
-- Private like the leads table: row level security on with no policies, so only the website's server (the secret key) reads and writes it.

create table if not exists public.roof_measurements (
  id uuid primary key default gen_random_uuid(),
  name text,                                    -- a short name the team gives it ("Smith re-roof"), optional
  address text not null,
  lat double precision not null,                -- the building measured (where Google's roof data was asked for)
  lng double precision not null,
  lead_id uuid references public.leads (id) on delete set null,
  notes text,
  data jsonb not null default '{}'::jsonb,      -- the hand edits as map points (lib/roofShape.js editToMap)
  summary jsonb not null default '{}'::jsonb,   -- the numbers for the list: roof area, squares, pitch, likely material...
  created_by text,
  updated_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists roof_measurements_lead_idx on public.roof_measurements (lead_id);
create index if not exists roof_measurements_updated_idx on public.roof_measurements (updated_at desc);

alter table public.roof_measurements enable row level security;
revoke all on public.roof_measurements from anon, authenticated;
