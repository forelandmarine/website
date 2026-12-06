-- On-board site survey portal (/site-survey/[token]).
-- A crew-facing checklist of equipment to read and photograph during a site
-- visit. The data is held here for review only; nothing is pushed to any
-- third-party PMS. Access is by the survey's unguessable token through the
-- server routes (service role), so the tables carry RLS with no policies.

create table if not exists fm_site_surveys (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  vessel_name text,
  access_token uuid not null unique default gen_random_uuid(),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists fm_site_survey_items (
  id uuid primary key default gen_random_uuid(),
  survey_id uuid not null references fm_site_surveys(id) on delete cascade,
  ref text not null,
  ord int not null default 0,
  pri text not null default 'A' check (pri in ('A', 'B', 'P')),
  name text not null,
  held_model text not null default '',
  held_serial text not null default '',
  held_deck text not null default '',
  held_space text not null default '',
  todo text not null default '',
  why text not null default '',
  photo_held boolean not null default false,
  in_register boolean not null default true,
  -- readings recorded on board
  maker text not null default '',
  model text not null default '',
  serial text not null default '',
  deck text not null default '',
  space text not null default '',
  frame text not null default '',
  notes text not null default '',
  status text not null default 'open' check (status in ('open', 'done', 'notseen')),
  updated_at timestamptz,
  updated_by text not null default '',
  unique (survey_id, ref)
);
create index if not exists fm_site_survey_items_survey on fm_site_survey_items (survey_id, ord);

create table if not exists fm_site_survey_photos (
  id uuid primary key default gen_random_uuid(),
  survey_id uuid not null references fm_site_surveys(id) on delete cascade,
  item_id uuid not null references fm_site_survey_items(id) on delete cascade,
  kind text not null default 'nameplate' check (kind in ('nameplate', 'general')),
  path text not null,
  display_path text,
  file_name text not null default '',
  size_bytes bigint,
  taken_by text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists fm_site_survey_photos_item on fm_site_survey_photos (item_id);

create table if not exists fm_site_survey_decisions (
  id uuid primary key default gen_random_uuid(),
  survey_id uuid not null references fm_site_surveys(id) on delete cascade,
  ord int not null default 0,
  area text not null default '',
  question text not null,
  answer text not null default '',
  settled boolean not null default false,
  updated_at timestamptz,
  updated_by text not null default ''
);
create index if not exists fm_site_survey_decisions_survey on fm_site_survey_decisions (survey_id, ord);

alter table fm_site_surveys enable row level security;
alter table fm_site_survey_items enable row level security;
alter table fm_site_survey_photos enable row level security;
alter table fm_site_survey_decisions enable row level security;

-- Owner and staff can read everything from the admin.
create policy fm_site_surveys_staff_read on fm_site_surveys for select to authenticated
  using (exists (select 1 from fm_profiles p where p.id = auth.uid() and p.active and p.role in ('owner', 'staff')));
create policy fm_site_survey_items_staff_read on fm_site_survey_items for select to authenticated
  using (exists (select 1 from fm_profiles p where p.id = auth.uid() and p.active and p.role in ('owner', 'staff')));
create policy fm_site_survey_photos_staff_read on fm_site_survey_photos for select to authenticated
  using (exists (select 1 from fm_profiles p where p.id = auth.uid() and p.active and p.role in ('owner', 'staff')));
create policy fm_site_survey_decisions_staff_read on fm_site_survey_decisions for select to authenticated
  using (exists (select 1 from fm_profiles p where p.id = auth.uid() and p.active and p.role in ('owner', 'staff')));

-- Private photo bucket; originals as taken plus a 1600 px display copy.
insert into storage.buckets (id, name, public)
values ('fm-site-survey-photos', 'fm-site-survey-photos', false)
on conflict (id) do nothing;

-- Per-item outstanding questions (spares, documents) and the answers recorded
-- on board; 'S' items carry spares and documents only.
alter table fm_site_survey_items add column if not exists questions jsonb not null default '[]'::jsonb;
alter table fm_site_survey_items add column if not exists answers jsonb not null default '{}'::jsonb;
alter table fm_site_survey_items drop constraint if exists fm_site_survey_items_pri_check;
alter table fm_site_survey_items add constraint fm_site_survey_items_pri_check check (pri in ('A', 'B', 'P', 'S'));
