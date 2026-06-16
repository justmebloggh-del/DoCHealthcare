# Database Schema — Foundation Phase

Source of truth: `supabase/migrations/20260616201834_foundation_auth_rbac.sql`.

## `user_role` (enum)
`super_admin` | `content_manager` | `patient_records_manager` | `patient`

The three staff roles come from the original spec. `patient` is the default role for anyone
who self-registers through `/portal/register` — nothing in this phase lets a self-service
signup claim a staff role.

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
`super_admin` can update arbitrary rows.

## `audit_log`
Schema only in this phase — no triggers write to it yet. Columns: `actor_id`, `action`,
`table_name`, `record_id`, `old_data`/`new_data` (jsonb), `created_at`. RLS: staff can read,
nobody can write via the client (writes will come from a later phase's instrumentation).

## Helper: `is_staff()`
`security definer` SQL function checking the caller's `profiles.role`. Used inside RLS
policies instead of a direct subquery on `profiles` to avoid RLS self-recursion.

## Promoting the first `super_admin`
There is no self-service or UI path to this role in this phase. After registering a normal
account through `/portal/register`, run in the Supabase Studio SQL editor:

```sql
update public.profiles set role = 'super_admin' where email = 'you@example.com';
```

## Not yet built (later phases)
- `news` (News Management)
- `staff`, `team_members` (Professional Staff / Our Team)
- `patient_details` (DOB, address, patient ID — extends `profiles` for the `patient` role)
- `pre_registrations` (the real `BookingView.tsx` form, currently client-only mock data)
- `documents`, `prescriptions`, `lab_results` (Patient Portal file/record management)
- `audit_log` write triggers (real instrumentation)
