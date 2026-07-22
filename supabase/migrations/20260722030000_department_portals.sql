-- Phase 3: Doctor / Nurse / Lab / Pharmacy portals.
--
-- Unlike doctors and nurses (scoped to their assigned patients), lab and
-- pharmacy staff serve the whole patient population and are scoped by
-- *record type* instead: any lab_technician can see/fulfill any lab_result
-- record regardless of who's assigned; any pharmacist can see/fulfill any
-- prescription. That's a deliberately different shape from
-- can_access_patient/can_edit_patient_clinical (Phase 2), so it gets its own
-- narrower policies rather than being folded into those two functions —
-- folding it in would over-grant lab/pharmacy staff access to every other
-- record type (diagnoses, nursing notes) for every patient, which is out of
-- their stated scope.

alter table public.patients
  add column assigned_nurse_id uuid references public.staff_profiles (id) on delete set null;

create index patients_assigned_nurse_id_idx on public.patients (assigned_nurse_id);

alter table public.medical_records
  add column status text check (status is null or status in ('pending', 'in_progress', 'completed', 'cancelled'));

-- can_access_patient (Phase 2) already covers records staff, assigned
-- doctor, and the patient themself. Add the assigned nurse to the same read
-- gate — CREATE OR REPLACE keeps the existing policies that reference it
-- working unchanged.
create or replace function public.can_access_patient(p_patient_id uuid)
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
        or p.assigned_nurse_id = auth.uid()
        or p.profile_id = auth.uid()
      )
  );
$$;

create function public.has_staff_category(p_category public.staff_category)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.staff_profiles
    where id = auth.uid() and staff_category = p_category
  );
$$;

-- ── Nurses: vitals/notes only, on their assigned patients ────────────────
-- Deliberately excludes 'diagnosis'/'prescription'/'lab_result' — "nurses
-- cannot modify medical diagnoses." No update/delete policy: nurses add new
-- entries rather than edit past ones.
create policy "medical_records: nurse insert vitals and notes"
  on public.medical_records for insert
  with check (
    record_type in ('vitals', 'note')
    and exists (select 1 from public.patients p where p.id = patient_id and p.assigned_nurse_id = auth.uid())
  );

-- ── Lab: any lab_result, any patient ──────────────────────────────────────
create policy "medical_records: lab read lab_results"
  on public.medical_records for select
  using (record_type = 'lab_result' and public.has_staff_category('lab_technician'));

create policy "medical_records: lab write lab_results"
  on public.medical_records for insert
  with check (record_type = 'lab_result' and public.has_staff_category('lab_technician'));

create policy "medical_records: lab update lab_results"
  on public.medical_records for update
  using (record_type = 'lab_result' and public.has_staff_category('lab_technician'))
  with check (record_type = 'lab_result' and public.has_staff_category('lab_technician'));

create policy "documents: lab read lab_result docs"
  on public.documents for select
  using (category = 'lab_result' and public.has_staff_category('lab_technician'));

create policy "documents: lab upload lab_result docs"
  on public.documents for insert
  with check (category = 'lab_result' and public.has_staff_category('lab_technician'));

-- ── Pharmacy: any prescription, any patient ───────────────────────────────
create policy "medical_records: pharmacy read prescriptions"
  on public.medical_records for select
  using (record_type = 'prescription' and public.has_staff_category('pharmacist'));

create policy "medical_records: pharmacy write prescriptions"
  on public.medical_records for insert
  with check (record_type = 'prescription' and public.has_staff_category('pharmacist'));

create policy "medical_records: pharmacy update prescriptions"
  on public.medical_records for update
  using (record_type = 'prescription' and public.has_staff_category('pharmacist'))
  with check (record_type = 'prescription' and public.has_staff_category('pharmacist'));

-- ── Patient lookup for lab/pharmacy ────────────────────────────────────────
-- They need basic patient identity (name, patient_number) to avoid mixing up
-- specimens/medications — mirrors the existing front_desk_officer blanket-read
-- policy, not full clinical access (that stays record-type-scoped above).
create policy "patients: lab and pharmacy read"
  on public.patients for select
  using (public.has_staff_category('lab_technician') or public.has_staff_category('pharmacist'));

-- ── Storage: lab result files ─────────────────────────────────────────────
create policy "patient-documents: lab read lab_result files"
  on storage.objects for select
  using (
    bucket_id = 'patient-documents'
    and public.has_staff_category('lab_technician')
    and exists (
      select 1 from public.documents d
      where d.storage_path = name and d.category = 'lab_result'
    )
  );

create policy "patient-documents: lab upload lab_result files"
  on storage.objects for insert
  with check (
    bucket_id = 'patient-documents'
    and public.has_staff_category('lab_technician')
  );
