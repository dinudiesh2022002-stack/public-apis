-- =====================================================================
-- Clinic Appointment Automation — database setup
-- Paste this whole file into Supabase → SQL Editor → "Run".
-- Safe to run once on a NEW project.
-- =====================================================================

-- ---------- 1. Staff profiles (one row per login) ----------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text not null,
  full_name   text not null default '',
  role        text not null default 'staff' check (role in ('admin', 'staff')),
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

-- When a user is created in Supabase Auth, create their profile.
-- The VERY FIRST user automatically becomes the admin (clinic owner).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    case
      when not exists (select 1 from public.profiles) then 'admin'
      when new.raw_app_meta_data ->> 'role' = 'admin' then 'admin'
      else 'staff'
    end
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper checks used by the security rules below.
create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and active and role in ('admin', 'staff')
  );
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and active and role = 'admin'
  );
$$;

-- ---------- 2. Appointment enquiries ----------
create table public.inquiries (
  id                   uuid primary key default gen_random_uuid(),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  full_name            text not null check (char_length(full_name) between 2 and 80),
  phone                text not null check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  email                text check (email is null or char_length(email) <= 120),
  service              text not null check (char_length(service) <= 80),
  preferred_date       date,
  preferred_time       text check (preferred_time is null or char_length(preferred_time) <= 40),
  contact_method       text not null check (contact_method in ('phone', 'email', 'whatsapp')),
  is_new_patient       boolean not null default true,
  feedback_ok          boolean not null default false,
  source               text not null default 'website' check (source in ('website', 'staff')),
  status               text not null default 'new'
                         check (status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  appointment_at       timestamptz,
  contacted_at         timestamptz,
  completed_at         timestamptz,
  followup_nudged_at   timestamptz,
  reminder_sent_at     timestamptz,
  review_requested_at  timestamptz
);

create index inquiries_status_created_idx on public.inquiries (status, created_at desc);
create index inquiries_phone_created_idx on public.inquiries (phone, created_at desc);
create index inquiries_appointment_idx on public.inquiries (appointment_at) where status = 'confirmed';

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger inquiries_touch before update on public.inquiries
  for each row execute function public.touch_updated_at();

-- ---------- 3. Activity history (status changes, notes) ----------
create table public.inquiry_events (
  id          uuid primary key default gen_random_uuid(),
  inquiry_id  uuid not null references public.inquiries (id) on delete cascade,
  created_at  timestamptz not null default now(),
  actor_name  text,
  kind        text not null check (kind in ('created', 'status', 'note', 'message')),
  message     text not null check (char_length(message) <= 1000)
);
create index inquiry_events_inquiry_idx on public.inquiry_events (inquiry_id, created_at desc);

-- ---------- 4. Log of every email / WhatsApp sent ----------
create table public.message_log (
  id          uuid primary key default gen_random_uuid(),
  inquiry_id  uuid references public.inquiries (id) on delete cascade,
  created_at  timestamptz not null default now(),
  channel     text not null check (channel in ('email', 'whatsapp')),
  recipient   text not null,
  purpose     text not null,
  status      text not null check (status in ('sent', 'failed', 'skipped')),
  detail      text
);
create index message_log_inquiry_idx on public.message_log (inquiry_id, created_at desc);

-- =====================================================================
-- 5. SECURITY RULES (Row Level Security)
--    • Public visitors: NO direct access to any table.
--      (The website server saves form submissions with the secret key.)
--    • Staff: can view and update enquiries, add notes.
--    • Admin: everything staff can do + delete enquiries.
-- =====================================================================
alter table public.profiles       enable row level security;
alter table public.inquiries      enable row level security;
alter table public.inquiry_events enable row level security;
alter table public.message_log    enable row level security;

revoke all on public.profiles, public.inquiries, public.inquiry_events, public.message_log from anon;

-- profiles: staff can see the team list; changes only via the server (admin screens).
create policy "staff read profiles" on public.profiles
  for select to authenticated using (public.is_staff() or id = (select auth.uid()));

-- inquiries
create policy "staff read inquiries" on public.inquiries
  for select to authenticated using (public.is_staff());
create policy "staff add inquiries" on public.inquiries
  for insert to authenticated with check (public.is_staff() and source = 'staff');
create policy "staff update inquiries" on public.inquiries
  for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "admin delete inquiries" on public.inquiries
  for delete to authenticated using (public.is_admin());

-- events
create policy "staff read events" on public.inquiry_events
  for select to authenticated using (public.is_staff());
create policy "staff add events" on public.inquiry_events
  for insert to authenticated with check (public.is_staff());

-- message log (written by the server only)
create policy "staff read messages" on public.message_log
  for select to authenticated using (public.is_staff());
