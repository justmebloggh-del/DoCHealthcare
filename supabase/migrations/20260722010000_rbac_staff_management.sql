-- Phase 1: RBAC + Staff Management.
-- Extends the foundation auth/profiles schema with:
--   - two more admin-tier roles (front_desk_officer, read_only_auditor) that
--     the admin UI's role matrix already documented but the enum didn't have
--   - a departments directory
--   - staff_profiles: the clinical/operational staff record (job title,
--     department, employee id), distinct from `profiles.role` which gates
--     admin-dashboard access tiers, not job function
--   - audit_log write triggers for staff/profile changes (schema-only until now)

-- ── Admin-tier roles ─────────────────────────────────────────────────────
-- Safe: only adding labels, not using them elsewhere in this migration
-- (new enum values can't be referenced in the same transaction they're added).
alter type public.user_role add value if not exists 'front_desk_officer';
alter type public.user_role add value if not exists 'read_only_auditor';

-- ── Departments ──────────────────────────────────────────────────────────
create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger departments_set_updated_at
  before update on public.departments
  for each row execute function public.handle_updated_at();

alter table public.departments enable row level security;

create policy "departments: staff read"
  on public.departments for select
  using (public.is_staff());

create policy "departments: super_admin write"
  on public.departments for all
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'super_admin'))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'super_admin'));

insert into public.departments (name) values
  ('Outpatient Department'),
  ('Inpatient Department'),
  ('Emergency Services'),
  ('Maternity & Obstetrics'),
  ('Surgical Department'),
  ('Pathology & Laboratory'),
  ('Clinical Pharmacy'),
  ('Medical Equipment & Consumables'),
  ('Gynaecology Clinic'),
  ('Radiology'),
  ('Accounts & Finance'),
  ('Human Resources'),
  ('Administration & Management'),
  ('Front Desk & Reception')
on conflict (name) do nothing;

-- ── Staff profiles ───────────────────────────────────────────────────────
-- `staff_category` is the job function (drives which future staff portal a
-- person lands in). It is independent of `profiles.role`, which is purely
-- the admin-dashboard access tier and defaults to 'patient' for most staff
-- (a nurse doesn't need /admin access; a records officer might).
create type public.staff_category as enum (
  'doctor',
  'nurse',
  'pharmacist',
  'lab_technician',
  'radiologist',
  'receptionist',
  'account_officer',
  'hr_personnel',
  'management',
  'other'
);

create table public.staff_profiles (
  id uuid primary key references public.profiles (id) on delete cascade,
  employee_id text not null unique,
  department_id uuid references public.departments (id) on delete set null,
  job_title text not null default '',
  staff_category public.staff_category not null default 'other',
  hired_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger staff_profiles_set_updated_at
  before update on public.staff_profiles
  for each row execute function public.handle_updated_at();

alter table public.staff_profiles enable row level security;

create policy "staff_profiles: read own"
  on public.staff_profiles for select
  using (id = auth.uid());

create policy "staff_profiles: staff read all"
  on public.staff_profiles for select
  using (public.is_staff());

create policy "staff_profiles: super_admin write"
  on public.staff_profiles for all
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'super_admin'))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'super_admin'));

-- ── Audit instrumentation ────────────────────────────────────────────────
-- security definer + owned by the migration role (postgres), which bypasses
-- RLS — the same reason is_staff() works from inside other tables' policies.
create function public.log_staff_profile_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.audit_log (actor_id, action, table_name, record_id, old_data, new_data)
  values (
    auth.uid(),
    tg_op,
    'staff_profiles',
    coalesce(new.id, old.id)::text,
    case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) else null end,
    case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) else null end
  );
  return coalesce(new, old);
end;
$$;

create trigger staff_profiles_audit
  after insert or update or delete on public.staff_profiles
  for each row execute function public.log_staff_profile_change();

create function public.log_profile_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role or new.status is distinct from old.status then
    insert into public.audit_log (actor_id, action, table_name, record_id, old_data, new_data)
    values (
      auth.uid(),
      'UPDATE',
      'profiles',
      new.id::text,
      jsonb_build_object('role', old.role, 'status', old.status),
      jsonb_build_object('role', new.role, 'status', new.status)
    );
  end if;
  return new;
end;
$$;

create trigger profiles_audit_role_change
  after update on public.profiles
  for each row execute function public.log_profile_role_change();
