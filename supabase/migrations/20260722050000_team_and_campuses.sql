-- Public "Team" page (src/components/DoctorsView.tsx) → real, admin-managed data.
--
-- `campuses` and `team_members` are public marketing content — like `departments`
-- (Phase 1) they're a *different* system from the internal `staff_profiles`
-- (RBAC/HR data): a team member shown on the public site doesn't need a login
-- or an employee record, and a `staff_profiles` doctor doesn't automatically
-- appear here. Distinct from `patients`/`medical_records`/`documents` too —
-- nothing here is clinical or private, so unlike every table since Phase 2,
-- these are readable by anyone, not just staff.

create table public.campuses (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  address text,
  phone text,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger campuses_set_updated_at
  before update on public.campuses
  for each row execute function public.handle_updated_at();

create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  specialty text not null,
  qualification text,
  bio text,
  photo_path text,
  availability text[] not null default '{}',
  time_slot text,
  experience_years int,
  campus_id uuid references public.campuses (id) on delete set null,
  is_active boolean not null default true,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index team_members_campus_id_idx on public.team_members (campus_id);

create trigger team_members_set_updated_at
  before update on public.team_members
  for each row execute function public.handle_updated_at();

-- Content management tier: same role scope as UserManagement.tsx's role
-- matrix already describes for content_manager ("Website CMS + News only").
create function public.is_content_staff()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('super_admin', 'content_manager')
  );
$$;

alter table public.campuses enable row level security;
alter table public.team_members enable row level security;

create policy "campuses: public read" on public.campuses for select using (true);
create policy "campuses: content staff write" on public.campuses for all
  using (public.is_content_staff()) with check (public.is_content_staff());

create policy "team_members: public read" on public.team_members for select using (true);
create policy "team_members: content staff write" on public.team_members for all
  using (public.is_content_staff()) with check (public.is_content_staff());

create trigger campuses_audit
  after insert or update or delete on public.campuses
  for each row execute function public.log_table_change();

create trigger team_members_audit
  after insert or update or delete on public.team_members
  for each row execute function public.log_table_change();

-- ── Storage: team-photos bucket ──────────────────────────────────────────
-- Public (unlike patient-documents): team photos are marketing content meant
-- for every site visitor, served via getPublicUrl() rather than signed URLs.
-- Restricted to jpg/png at the bucket level, not just client-side validation.
insert into storage.buckets (id, name, public, allowed_mime_types, file_size_limit)
values ('team-photos', 'team-photos', true, array['image/jpeg', 'image/png'], 5242880)
on conflict (id) do nothing;

create policy "team-photos: public read" on storage.objects for select
  using (bucket_id = 'team-photos');

create policy "team-photos: content staff upload" on storage.objects for insert
  with check (bucket_id = 'team-photos' and public.is_content_staff());

create policy "team-photos: content staff update" on storage.objects for update
  using (bucket_id = 'team-photos' and public.is_content_staff())
  with check (bucket_id = 'team-photos' and public.is_content_staff());

create policy "team-photos: content staff delete" on storage.objects for delete
  using (bucket_id = 'team-photos' and public.is_content_staff());

-- ── Seed: the two campuses already referenced across the site (HOSPITAL_INFO.locations
-- in src/data.ts) and the four team members currently hardcoded in the same file, so the
-- public Team page keeps working immediately after this migration — admin can then edit,
-- add photos, or add more of either from the new admin pages.
insert into public.campuses (name, address, phone, display_order) values
  ('Teshie Beach Road Campus', 'Teshie Beach Road, Teshie, Ghana', '+233 55 734 7892', 1),
  ('Roman Junction OPD Hub', 'Teshie Roman Junction & Beach Road, Accra, Ghana', '+233 55 734 7892', 2);

insert into public.team_members (full_name, specialty, qualification, bio, availability, time_slot, experience_years, campus_id, display_order)
values
  (
    'Dr. Sarah Jenkins', 'Maternity, Gynecology & Obstetrics',
    'MD, Board-Certified OB/GYN (Johns Hopkins University)',
    'Dr. Sarah Jenkins has dedicated over 15 years to maternity care, advanced fetal monitoring, and low-stress delivery suites. She operates extensive screenings for high-risk pregnancies and reproductive endocrine disorders with compassionate care.',
    array['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], '08:00 AM - 04:00 PM', 15,
    (select id from public.campuses where name = 'Teshie Beach Road Campus'), 1
  ),
  (
    'Dr. Michael Vance', 'Chief of Surgery & Orthopedics',
    'MD, FACS, Orthopedic Surgery Fellow (Stanford Medicine)',
    'Dr. Michael Vance pioneered minimally invasive arthroscopy systems at our surgical wing. He is passionate about active patient rehabilitation, general surgical excellence, and teaching hands-on medical scan tech.',
    array['Monday', 'Wednesday', 'Friday'], '09:00 AM - 03:00 PM', 18,
    (select id from public.campuses where name = 'Teshie Beach Road Campus'), 2
  ),
  (
    'Dr. Alistair Reed', 'Cardio-Rhythm & Outpatient Specialist',
    'MD, FACP (Harvard Medical School)',
    'Dr. Alistair Reed guides our continuous heart care clinics. He specializes in lightweight, wearable 7-day Holter tracking, catching silent cardiac arrhythmias, blood pressure spikes, and helping patients make clean, heart-mindful lifestyle changes.',
    array['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], '10:00 AM - 05:00 PM', 14,
    (select id from public.campuses where name = 'Roman Junction OPD Hub'), 3
  ),
  (
    'Dr. Elena Rostova', 'Clinical Pathologist & Laboratory Director',
    'MD, PhD in Molecular Pathology (Cambridge Hospital)',
    'Dr. Elena Rostova oversees all molecular diagnostics, pathology analysis, and hormone screenings. She is a core advocate for early screening systems, providing accurate HPV DNA profiling and diagnostic cancer markers.',
    array['Tuesday', 'Thursday', 'Saturday'], '09:00 AM - 02:00 PM', 12,
    (select id from public.campuses where name = 'Teshie Beach Road Campus'), 4
  );
