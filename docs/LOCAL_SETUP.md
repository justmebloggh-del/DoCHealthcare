# Local Setup — Foundation Phase

## Prerequisites
- Node.js + npm (already required for this project)
- Docker Desktop running (the Supabase CLI runs Postgres/Auth/Storage/Studio in containers)

## 1. Install dependencies
```
npm install
```
This pulls in `@supabase/supabase-js`, `react-router-dom`, and the `supabase` CLI
(installed as a project-local dev dependency, run via `npx supabase`).

## 2. Start the local Supabase stack
```
npx supabase start
```
First run pulls several Docker images and can take a few minutes. When it finishes it prints
something like:
```
         API URL: http://127.0.0.1:54321
     GraphQL URL: http://127.0.0.1:54321/graphql/v1
  S3 Storage URL: http://127.0.0.1:54321/storage/v1/s3
          DB URL: postgresql://postgres:postgres@127.0.0.1:54322/postgres
      Studio URL: http://127.0.0.1:54323
    Inbucket URL: http://127.0.0.1:54324
        anon key: eyJ...
service_role key: eyJ...
```
This also applies every migration in `supabase/migrations/` automatically, including
`20260616201834_foundation_auth_rbac.sql`.

If it's already running, `npx supabase status` reprints the same values.

## 3. Configure environment
```
cp .env.example .env.local
```
Edit `.env.local` and replace `VITE_SUPABASE_ANON_KEY` with the `anon key` printed above
(the default `VITE_SUPABASE_URL` of `http://127.0.0.1:54321` is already correct for local dev).

## 4. Run the app
```
npm run dev
```
- `http://localhost:3000/` — unchanged marketing site (legacy fake "Portal" nav item still works exactly as before).
- `http://localhost:3000/portal/register` — create a real patient account.
- `http://localhost:3000/portal/login` — sign in.
- `http://localhost:3000/admin/login` — staff sign in (see below to create your first admin).

## 5. Promote your first super_admin
Register a normal account at `/portal/register`, then open Studio (`http://127.0.0.1:54323`) →
SQL Editor, and run:
```sql
update public.profiles set role = 'super_admin' where email = 'you@example.com';
```
Sign out and back in at `/admin/login` with that account.

## Stopping the stack
```
npx supabase stop
```
Data persists across `start`/`stop`. To wipe local data entirely: `npx supabase stop --no-backup`.
