# Database Schema

Source of truth: `supabase/migrations/`, applied in filename order:
1. `20260616201834_foundation_auth_rbac.sql` — Foundation Phase
2. `20260722000000_prevent_self_role_escalation.sql` — security fix
3. `20260722010000_rbac_staff_management.sql` — Phase 1: RBAC + Staff Management
4. `20260722020000_patient_records_documents.sql` — Phase 2: Patient Records & Documents
5. `20260722030000_department_portals.sql` — Phase 3: Doctor / Nurse / Lab / Pharmacy Portals
6. `20260722040000_public_form_submissions.sql` — Phase 4 (partial): public form submissions → admin dashboard
7. `20260722050000_team_and_campuses.sql` — public "Team" page → real, admin-managed data

## `user_role` (enum)
`super_admin` | `content_manager` | `patient_records_manager` | `front_desk_officer` |
`read_only_auditor` | `patient`

This is the **admin-dashboard access tier** — it does not describe someone's job. A doctor
or nurse typically has `role = 'patient'` here (no `/admin` access) and their job info lives
in `staff_profiles.staff_category` instead (see below). `patient` is also the default role
for anyone who self-registers through `/portal/register` — nothing lets a self-service
signup claim any other role.

The admin UI's "Role Permission Matrix" (`src/admin/pages/users/UserManagement.tsx`) documents
the intended scope of each non-`super_admin` role (e.g. `front_desk_officer` → Pre-Regs +
Appointments only), but that scoping is enforced only by convention in this phase — RLS
currently only distinguishes `is_staff()` (any of the four staff roles) from everyone else,
plus the `super_admin`-only write policies called out below. Per-role UI/data scoping is a
natural follow-up once more modules (appointments, pre-registrations) are wired to real tables.

## `profiles`
One row per `auth.users` row (same `id`, FK with `on delete cascade`), auto-created by the
`handle_new_user()` trigger on signup.

| column | notes |
|---|---|
| `id` | PK, references `auth.users.id` |
| `full_name` | from signup metadata, defaults to `''` |
| `email` | copied from `auth.users.email` at signup time |
| `role` | `user_role`, defaults to `'patient'` |
| `phone` | nullable |
| `status` | `'active'` \| `'suspended'` |
| `created_at` / `updated_at` | `updated_at` auto-maintained by `profiles_set_updated_at` trigger |

**RLS:** a user can read/update their own row; staff (`is_staff()`) can read all rows; only
`super_admin` can update arbitrary rows. A `before update` trigger
(`prevent_self_role_escalation`, added in `20260722000000_prevent_self_role_escalation.sql`)
blocks a user from changing their own `role` or `status` — those columns can only be changed
on someone else's row, via the `super_admin update all` policy.

## `audit_log`
Schema only in this phase — no triggers write to it yet. Columns: `actor_id`, `action`,
`table_name`, `record_id`, `old_data`/`new_data` (jsonb), `created_at`. RLS: staff can read,
nobody can write via the client (writes will come from a later phase's instrumentation).

## Helper: `is_staff()`
`security definer` SQL function checking the caller's `profiles.role`. Used inside RLS
policies instead of a direct subquery on `profiles` to avoid RLS self-recursion.

## `departments`
Internal org/HR directory (Cardiology, Accounts & Finance, HR, …) — distinct from the
marketing "services" list in `src/data.ts`'s `DEPARTMENTS` constant, which is public website
copy, not a database table. Seeded with a starter set matching the site's clinical services
plus admin/ops departments. **RLS:** staff can read; only `super_admin` can write.

## `staff_category` (enum)
`doctor` | `nurse` | `pharmacist` | `lab_technician` | `radiologist` | `receptionist` |
`account_officer` | `hr_personnel` | `management` | `other`

The job-function dimension, independent of `user_role`. Drives which future staff portal
(Phase 3) a person lands in.

## `staff_profiles`
One row per staff member, extending `profiles` (same `id`, FK `on delete cascade`). Not every
`profiles` row has one — only people entered via Staff Management.

| column | notes |
|---|---|
| `id` | PK, references `profiles.id` |
| `employee_id` | unique, admin-assigned |
| `department_id` | nullable FK to `departments`, `on delete set null` |
| `job_title` | free text (e.g. "Cardiologist", "Head Nurse") |
| `staff_category` | `staff_category` enum |
| `hired_at` | nullable date |

**RLS:** a staff member can read their own row; any staff role can read all rows (directory
lookup); only `super_admin` can insert/update/delete.

## Creating staff/admin accounts
There is no direct-insert path from the client — `auth.users` rows can only be created via
the Supabase Admin API, which requires the service-role key and must never run in the
browser. `supabase/functions/admin-create-staff/index.ts` is an Edge Function that:
1. verifies the caller's own JWT and confirms `profiles.role = 'super_admin'`,
2. invites the new user by email (`auth.admin.inviteUserByEmail`) — they set their own
   password via the emailed link; no temporary password is ever generated or shown,
3. sets their `profiles.role` (admin-dashboard tier) and, if `employee_id`/`job_title`/
   `staff_category` were provided, inserts a matching `staff_profiles` row.

Called from both `StaffManagement.tsx` (clinical/operational staff, with a staff_profiles
row) and `UserManagement.tsx` (admin-dashboard-only accounts, e.g. front desk — no
staff_profiles row). Deploy with `npx supabase functions deploy admin-create-staff --linked`.

## Audit logging
`staff_profiles` (insert/update/delete) and `profiles.role`/`profiles.status` changes are now
logged automatically via `security definer` triggers (`log_staff_profile_change`,
`log_profile_role_change`), which bypass RLS the same way `is_staff()` does. The
`admin-create-staff` function also writes its own `audit_log` row directly, since account
creation runs under the service-role key where `auth.uid()` — and therefore the trigger's
`actor_id` — would otherwise be null.

Phase 2 introduces a generic version, `log_table_change()`, driven by `tg_table_name` so new
tables don't need their own bespoke trigger function — used for `patients`, `medical_records`,
and `documents`. (Phase 1's two tables keep their original bespoke triggers; not worth
migrating just to unify naming.)

## `patients`
The master patient index — deliberately **independent of auth**. Most patients (walk-ins,
phone bookings) never create a `/portal` login, so this is not an extension of `profiles` the
way `staff_profiles` is. `profile_id` is a nullable FK to `profiles.id`, set by records staff
to link a patient row to a self-service portal account once one exists. `patient_number` is
auto-generated (`PAT-1001`, …) by a `before insert` trigger if not supplied.

| column | notes |
|---|---|
| `id` | PK |
| `patient_number` | unique, auto-generated |
| `profile_id` | nullable FK to `profiles.id`, `on delete set null` — the linked portal login, if any |
| `assigned_doctor_id` | nullable FK to `staff_profiles.id`, `on delete set null` |
| `assigned_nurse_id` | nullable FK to `staff_profiles.id`, `on delete set null` — added in Phase 3 |
| `status` | `'active'` \| `'inactive'` |
| demographic fields | `full_name`, `date_of_birth`, `gender`, `phone`, `email`, `address`, `emergency_contact_name`, `emergency_contact_phone`, `blood_group` |

**RLS:** see the authorization primitives below. `front_desk_officer` also gets blanket read
access (needed to look up patients for booking) via a separate policy — write access is
`super_admin`/`patient_records_manager` only.

## `medical_records` and `documents`
Clinical content, both scoped to a `patient_id`. `medical_records.record_type` is one of
`note` | `diagnosis` | `prescription` | `lab_result` | `vitals`. `documents` stores file
metadata (`storage_path` points into the `patient-documents` Storage bucket, not a public
URL) with `category` one of `lab_result` | `prescription` | `scan` | `report` | `general`.

**RLS on both:** read via `can_access_patient`, insert/update via `can_edit_patient_clinical`.
Delete is `super_admin`/`patient_records_manager` only on both — a doctor can add records for
their assigned patients but never delete, matching "doctors should not delete patient
records." Patients themselves get read-only access to their own linked patient's records.

## Authorization primitives: `can_access_patient()` / `can_edit_patient_clinical()`
Both `security definer`, both take a `patient_id` and answer "can the calling user...":
- `can_access_patient` — **read**: true for records staff (`super_admin`/`patient_records_manager`),
  the patient's `assigned_doctor_id`, or the patient themself (`patients.profile_id = auth.uid()`).
- `can_edit_patient_clinical` — **write** clinical content: records staff or the assigned
  doctor — never the patient, never `front_desk_officer`/`content_manager`.

These two functions are the single source of truth for "who can see/edit this patient's
data" — reused across `patients`, `medical_records`, `documents`, and the `patient-documents`
Storage bucket's policies (below), so the rule is defined once, not four times.

## Storage: `patient-documents` bucket
Private bucket (not publicly readable — files are only reachable via short-lived signed URLs,
e.g. `supabase.storage.from('patient-documents').createSignedUrl(path, 60)`). Upload path
convention, enforced by the app: **`<patient_id>/<filename>`** — `storage.objects` RLS
policies parse `storage.foldername(name)[1]` as the `patient_id` and run it through the same
`can_access_patient`/`can_edit_patient_clinical` checks used for the `documents` table.
Deleting a storage object is `super_admin`/`patient_records_manager` only.

## Phase 3: doctor/nurse/lab/pharmacy portals
Doctors and nurses are **assignment-scoped** (`patients.assigned_doctor_id` /
`assigned_nurse_id`) — same shape as Phase 2. Lab and pharmacy staff are deliberately
**record-type-scoped instead**: a lab_technician can act on any `lab_result` record for any
patient, not just "their" patients, matching how a hospital lab actually serves the whole
patient population. Folding that into `can_access_patient`/`can_edit_patient_clinical` would
over-grant them access to unrelated record types (diagnoses, nursing notes) for every
patient, so it's deliberately kept as separate, narrower policies instead.

`medical_records.status` (`'pending'` | `'in_progress'` | `'completed'` | `'cancelled'`,
nullable) tracks request/fulfillment for `lab_result` and `prescription` rows — a doctor
"requesting" a test is just inserting a `lab_result` record with `status = 'pending'`; the
lab dashboard picks it up, fills in `content`, and moves it to `'completed'`. `note`/
`diagnosis`/`vitals` rows leave `status` null (not a request/fulfillment workflow).

**RLS additions:**
- `can_access_patient()` (Phase 2, `create or replace`d) now also includes
  `assigned_nurse_id = auth.uid()` — existing policies that reference it pick this up
  automatically, no policy changes needed.
- New helper `has_staff_category(category)` — `security definer`, checks the caller's
  `staff_profiles.staff_category`. Backs all the lab/pharmacy policies below.
- Nurses: `insert` only, only `record_type in ('vitals', 'note')`, only on their assigned
  patient — "nurses cannot modify medical diagnoses." No nurse update/delete policy; they add
  new entries rather than edit past ones.
- Lab: `select`/`insert`/`update` on `medical_records` where `record_type = 'lab_result'`,
  and `select`/`insert` on `documents`/`patient-documents` storage where `category =
  'lab_result'` — regardless of patient assignment.
- Pharmacy: `select`/`insert`/`update` on `medical_records` where `record_type =
  'prescription'` — regardless of patient assignment. No document/storage access (not in
  their stated scope — "maintain medicine records" is handled via `medical_records.status`
  and `content`, not file uploads).
- `patients: lab and pharmacy read` — blanket read access for basic patient identity lookup
  (avoiding mixed-up specimens/medications), mirroring the existing `front_desk_officer`
  policy — not full clinical access, which stays record-type-scoped above.

## Staff portal (`/staff`)
One shared login (`src/staff/StaffPortalApp.tsx`, `StaffLogin.tsx`) for all four roles —
matches the "staff portal dynamically changes based on role" design rather than four separate
login pages. After sign-in, `AuthProvider` (now also loading the caller's `staff_profiles`
row alongside `profiles`) routes to `DoctorDashboard` / `NurseDashboard` / `LabDashboard` /
`PharmacyDashboard` based on `staff_profiles.staff_category`. Doctor/Nurse dashboards list
assigned patients and share a `PatientRecordPanel` component (records + document
upload/download) parameterized by which `record_type`s that role may add. Lab/Pharmacy
dashboards are queue views (all pending/in-progress records of their type, across all
patients) rather than per-patient charts, matching their record-type-scoped access.

A signed-in user with no `staff_profiles` row (e.g. a `patient`-role account, or an
admin-only account from `UserManagement.tsx` with no staff record) sees a clear "not set up
as staff" message rather than an error.

## Phase 4 (partial): public form submissions → admin dashboard
Three tables backing the marketing site's contact/booking/emergency forms — `enquiries`
(Contact page), `pre_registrations` (Booking page's full form, plus the Home page's mini
booking widget), and `ambulance_requests` (Emergency page). Unlike every other table so far,
these are written by **anonymous, unauthenticated visitors** — a site visitor filling out the
contact form has no Supabase session at all.

**RLS:** `insert` is open to anyone (`with check (true)`); `select`/`update` requires
`is_staff()`; `delete` is `super_admin` only. This is a deliberately different shape from
every other table — a public-write, staff-read "mailbox" pattern — because there's no
`auth.uid()` to scope by for an anonymous submitter. `audit_log.actor_id` is null for these
inserts (expected — the column is nullable for exactly this reason), but staff status changes
(approve/reject, mark read/replied, dispatch progression) are attributed normally.

`department`/`doctor` on `pre_registrations` are **plain text, not foreign keys** to
`departments`/`staff_profiles`. The marketing site's `DEPARTMENTS`/`DOCTORS` (`src/data.ts`)
are static promotional content with their own string ids (`"outpatient"`,
`"dr-sarah-jenkins"`) — a deliberately separate system from the internal org/RBAC tables. The
frontend resolves the marketing id to a display name before submitting
(`src/lib/publicForms.ts`), rather than forcing a fragile cross-reference between two
unrelated id systems.

`ambulance_requests.status` progresses `pending` → `dispatched` → `en_route` → `completed`
via the new Ambulance Requests admin page (`/admin/ambulance`). Importantly, **a logged
request is not a guaranteed dispatch** — the public confirmation screen (`EmergencyView.tsx`)
was rewritten to stop implying real-time GPS tracking or an assigned paramedic (it never
actually had either; that was fine as pure mock UI, but became misleading once a real,
possibly-unmonitored-in-the-moment queue sits behind it) and instead pushes urgent cases
toward the phone hotline, which is the only channel with a guaranteed live human.

`src/lib/publicForms.ts` centralizes the three insert calls (`submitEnquiry`,
`submitPreRegistration`, `submitAmbulanceRequest`) used by `ContactView.tsx`,
`BookingView.tsx`, `HomeView.tsx`'s mini booking widget, and `EmergencyView.tsx`.

## `campuses` and `team_members`
Backs the public "Team" page (`src/components/DoctorsView.tsx`) and the homepage's team
preview. Distinct from **both** other "location/staff-shaped" systems already in the schema:
not `HOSPITAL_INFO.locations` (static marketing copy in `src/data.ts`, still used by
Header/Footer/Contact/Booking/etc. — deliberately not replaced everywhere, see below), and
not `staff_profiles` (internal RBAC/HR data — a team member shown publicly doesn't need a
login or employee record, and a `staff_profiles` doctor doesn't automatically appear here).

**RLS:** unlike every table since Phase 2, these are `select`-open to anyone (`using (true)`)
— team member names/photos/bios are public marketing content, not clinical or private data.
Write access (`insert`/`update`/`delete`) is `is_content_staff()` (`super_admin` or
`content_manager` — matches the role matrix's existing "Content Manager: Website CMS + News
only" description).

`team_members.is_active` lets admin hide a member from the public page without deleting their
row (e.g. someone on leave). The public query filters `is_active = true`; the admin
`TeamManagement.tsx` page shows everyone, with a Hide/Show toggle.

**Storage:** `team-photos` bucket is **public** (unlike the private `patient-documents`
bucket from Phase 2) — photos are served via `getPublicUrl()`, no signed URLs needed. Restricted
to `image/jpeg`/`image/png` and 5MB at the bucket level (`allowed_mime_types`/
`file_size_limit`), not just client-side validation, so the "jpg and png only" constraint
holds even if someone bypasses the admin UI. Upload path convention: `<team_member_id>/<filename>`.
Read is open to everyone; write is `is_content_staff()`.

**Seeded** with the two campuses and four doctors that were previously hardcoded in
`src/data.ts` (`HOSPITAL_INFO.locations` / `DOCTORS`), so the Team page keeps working
immediately after migration — no photos are seeded (none existed to migrate), so those four
show the fallback icon until an admin uploads one.

**Deliberately not touched this round:** `BookingView.tsx`'s doctor-selection dropdown and
`HOSPITAL_INFO.locations` (used by Header, Footer, ContactView's campus map, PortalView,
BlogView) still read the static `src/data.ts` arrays, not `team_members`/`campuses`. A doctor
added via the new Team Management admin page will appear on the public Team page and homepage
preview, but **won't** appear in the booking form's doctor picker, and a campus added via the
new Campuses admin page won't appear in the site's contact/footer phone numbers or map. Fully
unifying those is a natural follow-up but a materially bigger change (the booking form's
department-matching logic and the `pre_registrations` insert both currently key off the
static arrays; several components read `HOSPITAL_INFO.locations` synchronously with no
loading state, which an async DB fetch would need to account for).

## Promoting the first `super_admin`
There is no self-service or UI path to this role in this phase. After registering a normal
account through `/portal/register`, run in the Supabase Studio SQL editor:

```sql
update public.profiles set role = 'super_admin' where email = 'you@example.com';
```

## Not yet built (later phases)
- `news` (News Management)
- `invoices`, `payments`, `billing` (Accounts Department portal)
- `notifications` (internal staff-to-staff messaging/announcements — distinct from the public
  `enquiries` inbox, which is built)
- `AppointmentManagement.tsx` still on mock data — approving a `pre_registrations` row doesn't
  yet create a real `appointments` row; that table doesn't exist yet
- Unifying `BookingView.tsx`'s doctor picker and `HOSPITAL_INFO.locations` (Header, Footer,
  ContactView, PortalView, BlogView) with the new `team_members`/`campuses` tables — see the
  "Deliberately not touched this round" note above
- Email delivery (Communications.tsx's "Email Notifications"/"Newsletter" tabs are still
  placeholders — needs a provider like Resend/SendGrid)
- Radiology, receptionist, account_officer, hr_personnel, and management dashboards under
  `/staff` — only doctor/nurse/lab/pharmacist are built so far; other `staff_category` values
  see a generic "no dashboard yet" placeholder
- Auto-linking a `/portal/register` signup to an existing `patients` row by matching email
  (currently a manual staff action — see the "Portal Accounts" tab in Patient Management)
- Per-role UI/data scoping within `/admin` (currently any staff role sees the full nav)
- Multiple nurses per patient (currently a single `assigned_nurse_id`, same limitation as
  `assigned_doctor_id`)
