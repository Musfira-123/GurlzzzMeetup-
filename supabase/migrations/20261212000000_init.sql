-- =============================================================================
-- Girls Who Build — Karachi
-- Initial schema: applications + admin reviewers.
--
-- Security model
--   * Anyone (anon) may INSERT a new application, but may never read, update or
--     delete. Review fields cannot be set on insert.
--   * Only users listed in public.admin_users can read and manage applications.
-- =============================================================================

create extension if not exists citext;

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.application_status as enum (
    'new',          -- just submitted
    'reviewing',    -- being evaluated
    'shortlisted',  -- strong candidate for the meetup
    'invited',      -- invitation sent
    'waitlisted',   -- good fit, no seat this round
    'declined'      -- not a fit for this meetup
  );
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- Admins
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "admins can see their own row" on public.admin_users;
create policy "admins can see their own row"
  on public.admin_users for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Applications
-- ---------------------------------------------------------------------------
create table if not exists public.applications (
  id                   uuid primary key default gen_random_uuid(),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),

  -- About the applicant
  full_name            text   not null check (char_length(full_name) between 2 and 120),
  email                citext not null check (char_length(email) between 5 and 254),
  phone                text   not null check (char_length(phone) between 7 and 30),
  occupation           text   not null check (char_length(occupation) between 2 and 1000),
  linkedin_url         text            check (linkedin_url is null or linkedin_url ~* '^https://([a-z]{2,3}\.)?linkedin\.com/'),

  -- Interests and ideas
  interests            text[] not null check (cardinality(interests) between 1 and 10),
  built_before         text   not null check (char_length(built_before) between 2 and 1000),
  problem              text   not null check (char_length(problem) between 20 and 1200),
  goals                text   not null check (char_length(goals) between 20 and 1200),

  -- Review (admin only)
  status               public.application_status not null default 'new',
  rating               smallint check (rating between 1 and 5),
  admin_notes          text,
  reviewed_at          timestamptz,
  reviewed_by          uuid references auth.users (id) on delete set null
);

create unique index if not exists applications_email_key   on public.applications (email);
create index        if not exists applications_status_idx  on public.applications (status);
create index        if not exists applications_created_idx on public.applications (created_at desc);

-- keep updated_at fresh
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists applications_touch_updated_at on public.applications;
create trigger applications_touch_updated_at
  before update on public.applications
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.applications enable row level security;

drop policy if exists "anyone can apply" on public.applications;
create policy "anyone can apply"
  on public.applications for insert
  to anon, authenticated
  with check (
    status = 'new'
    and rating is null
    and admin_notes is null
    and reviewed_at is null
    and reviewed_by is null
  );

drop policy if exists "admins can read applications" on public.applications;
create policy "admins can read applications"
  on public.applications for select
  to authenticated
  using ((select public.is_admin()));

drop policy if exists "admins can update applications" on public.applications;
create policy "admins can update applications"
  on public.applications for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "admins can delete applications" on public.applications;
create policy "admins can delete applications"
  on public.applications for delete
  to authenticated
  using ((select public.is_admin()));

-- Only expose the columns the public form needs for inserting.
revoke all on public.applications from anon;
grant insert (
  full_name, email, phone, occupation, linkedin_url,
  interests, built_before, problem, goals
) on public.applications to anon;

grant select, insert, update, delete on public.applications to authenticated;
grant select on public.admin_users to authenticated;
