-- Phase 4 (partial): public-facing forms → admin dashboard.
--
-- Three tables backing the marketing site's contact/booking/emergency forms.
-- Unlike every table so far, these are written by *anonymous, unauthenticated
-- visitors* — a site visitor filling out the contact form has no Supabase
-- session at all. RLS reflects that: INSERT is open to anyone, but SELECT/
-- UPDATE/DELETE requires staff, so nobody can read or tamper with other
-- people's submissions.
--
-- department/doctor are stored as plain text, not FKs to `departments`/
-- `staff_profiles` — the marketing site's DEPARTMENTS/DOCTORS (src/data.ts)
-- are static promotional content with their own string ids ("outpatient",
-- "dr-sarah-jenkins"), a deliberately separate system from the internal
-- org/RBAC tables built in Phase 1. Forcing a real FK here would either
-- require reconciling two unrelated id systems or silently fail inserts
-- when a marketing doctor has no corresponding staff_profiles row.

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'unread' check (status in ('unread', 'read', 'replied')),
  created_at timestamptz not null default now()
);

create table public.pre_registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  department text,
  doctor text,
  requested_date date,
  time_slot text,
  reason text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create table public.ambulance_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  location text not null,
  landmark text,
  emergency_type text not null,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'dispatched', 'en_route', 'completed')),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
alter table public.pre_registrations enable row level security;
alter table public.ambulance_requests enable row level security;

create policy "enquiries: public submit" on public.enquiries for insert with check (true);
create policy "enquiries: staff read" on public.enquiries for select using (public.is_staff());
create policy "enquiries: staff update" on public.enquiries for update using (public.is_staff()) with check (public.is_staff());
create policy "enquiries: super_admin delete" on public.enquiries for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'super_admin'));

create policy "pre_registrations: public submit" on public.pre_registrations for insert with check (true);
create policy "pre_registrations: staff read" on public.pre_registrations for select using (public.is_staff());
create policy "pre_registrations: staff update" on public.pre_registrations for update using (public.is_staff()) with check (public.is_staff());
create policy "pre_registrations: super_admin delete" on public.pre_registrations for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'super_admin'));

create policy "ambulance_requests: public submit" on public.ambulance_requests for insert with check (true);
create policy "ambulance_requests: staff read" on public.ambulance_requests for select using (public.is_staff());
create policy "ambulance_requests: staff update" on public.ambulance_requests for update using (public.is_staff()) with check (public.is_staff());
create policy "ambulance_requests: super_admin delete" on public.ambulance_requests for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'super_admin'));

-- Reuses Phase 2's generic audit trigger. actor_id will be null for these
-- (anonymous inserts have no auth.uid()), which is expected and fine —
-- audit_log.actor_id is nullable for exactly this reason.
create trigger enquiries_audit
  after insert or update or delete on public.enquiries
  for each row execute function public.log_table_change();

create trigger pre_registrations_audit
  after insert or update or delete on public.pre_registrations
  for each row execute function public.log_table_change();

create trigger ambulance_requests_audit
  after insert or update or delete on public.ambulance_requests
  for each row execute function public.log_table_change();
