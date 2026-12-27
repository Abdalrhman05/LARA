-- The four tables LARA keeps in Supabase. Run this once in the SQL editor of your project.
-- Row level security is on and no policy is added, so the public key cannot read them.
-- n8n reaches them through its own Supabase connection.

create table if not exists tasks (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  due_date     timestamptz,
  status       text not null default 'open' check (status in ('open', 'done')),
  completed_at timestamptz,
  created_at   timestamptz not null default now()
);

create table if not exists contacts (
  id         uuid primary key default gen_random_uuid(),
  full_name  text not null,
  nickname   text,
  email      text not null,
  notes      text,
  created_at timestamptz not null default now()
);

create table if not exists lara_memory (
  id         uuid primary key default gen_random_uuid(),
  topic      text,
  content    text not null,
  created_at timestamptz not null default now()
);

-- One row: how the owner likes to work. LARA reads it before she suggests a time.
create table if not exists assistant_settings (
  id                              uuid primary key default gen_random_uuid(),
  work_start_time                 time    not null default '09:00',
  work_end_time                   time    not null default '17:00',
  blackout_days                   text[]  not null default array['Friday'],
  meeting_duration_minutes        integer not null default 30,
  buffer_between_meetings_minutes integer not null default 15,
  max_meetings_per_day            integer not null default 3,
  min_notice_hours                integer not null default 2
);

insert into assistant_settings default values;

alter table tasks              enable row level security;
alter table contacts           enable row level security;
alter table lara_memory        enable row level security;
alter table assistant_settings enable row level security;
