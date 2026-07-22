-- Phase 2: Patient records & documents.
--
-- `patients` is a master patient index, deliberately independent of auth:
-- most real-world patients are walk-ins/phone bookings who never create a
-- portal login. `profile_id` optionally links a patient row to a self-service
-- `/portal` account, set by records staff (or, once registration flows link
-- automatically in a later phase, by the system).
--
-- Authorization for patients/medical_records/documents/Storage all funnels
-- through two SECURITY DEFINER helpers below so the "who can see this
-- patient's data" rule is defined exactly once.

create sequence public.patient_number_seq start 1001;

create table public.patients (
  id uuid primary key default gen_random_uuid(),
  patient_number text unique not null,
  profile_id uuid references public.profiles (id) on delete set null,
  full_name text not null,
  date_of_birth date,
  gender text check (gender is null or gender in ('male', 'female', 'other')),
  phone text,
  email text,
  address text,
  emergency_contact_name text,
  emergency_contact_phone text,
  blood_group text,
  assigned_doctor_id uuid references public.staff_profiles (id) on delete set null,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index patients_profile_id_idx on public.patients (profile_id);
create index patients_assigned_doctor_id_idx on public.patients (assigned_doctor_id);

create function public.set_patient_number()
returns trigger
language plpgsql
as $$
begin
  if new.patient_number is null or new.patient_number = '' then
    new.patient_number := 'PAT-' || nextval('public.patient_number_seq')::text;
  end if;
  return new;
end;
$$;

create trigger patients_set_patient_number
  before insert on public.patients
  for each row execute function public.set_patient_number();

create trigger patients_set_updated_at
  before update on public.patients
  for each row execute function public.handle_updated_at();

create table public.medical_records (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  recorded_by uuid references public.profiles (id) on delete set null,
  record_type text not null default 'note' check (record_type in ('note', 'diagnosis', 'prescription', 'lab_result', 'vitals')),
  title text not null,
  content text,
  structured_data jsonb,
  created_at timestamptz not null default now()
);

create index medical_records_patient_id_idx on public.medical_records (patient_id);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  uploaded_by uuid references public.profiles (id) on delete set null,
  file_name text not null,
  storage_path text not null,
  file_type text,
  category text not null default 'general' check (category in ('lab_result', 'prescription', 'scan', 'report', 'general')),
  created_at timestamptz not null default now()
);

create index documents_patient_id_idx on public.documents (patient_id);

-- ── Authorization primitives ─────────────────────────────────────────────
-- Read access: records staff (super_admin/patient_records_manager), the
-- patient's assigned doctor, or the patient themself (via linked profile_id).
create function public.can_access_patient(p_patient_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.patients p
    where p.id = p_patient_id
      and (
        exists (select 1 from public.profiles where id = auth.uid() and role in ('super_admin', 'patient_records_manager'))
        or p.assigned_doctor_id = auth.uid()
        or p.profile_id = auth.uid()
      )
  );
$$;

-- Write access to clinical content (medical_records/documents): records
-- staff or the assigned doctor — never the patient themself, and never
-- front_desk_officer/content_manager (out of their stated scope).
create function public.can_edit_patient_clinical(p_patient_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.patients p
    where p.id = p_patient_id
      and (
        exists (select 1 from public.profiles where id = auth.uid() and role in ('super_admin', 'patient_records_manager'))
        or p.assigned_doctor_id = auth.uid()
      )
  );
$$;

-- ── RLS: patients ────────────────────────────────────────────────────────
alter table public.patients enable row level security;

create policy "patients: read access"
  on public.patients for select
  using (public.can_access_patient(id));

create policy "patients: front_desk read"
  on public.patients for select
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'front_desk_officer'));

create policy "patients: records staff write"
  on public.patients for all
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('super_admin', 'patient_records_manager')))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role in ('super_admin', 'patient_records_manager')));

-- ── RLS: medical_records ─────────────────────────────────────────────────
-- Doctors may view and add entries for their assigned patients, but never
-- delete (only records staff can) — matches "Doctors should NOT delete
-- patient records".
alter table public.medical_records enable row level security;

create policy "medical_records: read access"
  on public.medical_records for select
  using (public.can_access_patient(patient_id));

create policy "medical_records: clinical insert"
  on public.medical_records for insert
  with check (public.can_edit_patient_clinical(patient_id));

create policy "medical_records: clinical update"
  on public.medical_records for update
  using (public.can_edit_patient_clinical(patient_id))
  with check (public.can_edit_patient_clinical(patient_id));

create policy "medical_records: records staff delete"
  on public.medical_records for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('super_admin', 'patient_records_manager')));

-- ── RLS: documents (metadata) ────────────────────────────────────────────
alter table public.documents enable row level security;

create policy "documents: read access"
  on public.documents for select
  using (public.can_access_patient(patient_id));

create policy "documents: clinical insert"
  on public.documents for insert
  with check (public.can_edit_patient_clinical(patient_id));

create policy "documents: records staff delete"
  on public.documents for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('super_admin', 'patient_records_manager')));

-- ── Storage: patient-documents bucket ────────────────────────────────────
-- Private bucket. Upload path convention (enforced by the app, not the DB):
-- "<patient_id>/<filename>" — storage.foldername(name)[1] is parsed as the
-- patient_id and run through the same can_access_patient/can_edit_patient_clinical
-- checks used for the `documents` table itself.
insert into storage.buckets (id, name, public)
values ('patient-documents', 'patient-documents', false)
on conflict (id) do nothing;

create policy "patient-documents: read access"
  on storage.objects for select
  using (
    bucket_id = 'patient-documents'
    and public.can_access_patient((storage.foldername(name))[1]::uuid)
  );

create policy "patient-documents: clinical upload"
  on storage.objects for insert
  with check (
    bucket_id = 'patient-documents'
    and public.can_edit_patient_clinical((storage.foldername(name))[1]::uuid)
  );

create policy "patient-documents: records staff delete"
  on storage.objects for delete
  using (
    bucket_id = 'patient-documents'
    and exists (select 1 from public.profiles where id = auth.uid() and role in ('super_admin', 'patient_records_manager'))
  );

-- ── Audit instrumentation ────────────────────────────────────────────────
-- Generic version of Phase 1's log_staff_profile_change/log_profile_role_change
-- — reusable across any table via tg_table_name, so new tables don't need
-- their own bespoke trigger function.
create function public.log_table_change()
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
    tg_table_name,
    coalesce(new.id, old.id)::text,
    case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) else null end,
    case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) else null end
  );
  return coalesce(new, old);
end;
$$;

create trigger patients_audit
  after insert or update or delete on public.patients
  for each row execute function public.log_table_change();

create trigger medical_records_audit
  after insert or update or delete on public.medical_records
  for each row execute function public.log_table_change();

create trigger documents_audit
  after insert or update or delete on public.documents
  for each row execute function public.log_table_change();
