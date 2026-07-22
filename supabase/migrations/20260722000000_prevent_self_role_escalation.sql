-- Security fix: "profiles: update own" has no WITH CHECK, so any authenticated
-- user can currently change their own `role` or `status` via a direct
-- PostgREST call (e.g. PATCH /profiles?id=eq.<self> {"role":"super_admin"}),
-- self-escalating privileges without ever touching the admin UI.
--
-- Block that at the row level: nobody may change their own `role` or
-- `status`. Staff granting/revoking roles must do so on someone else's row,
-- which only the "profiles: super_admin update all" policy allows.

create function public.prevent_self_role_escalation()
returns trigger
language plpgsql
as $$
begin
  if auth.uid() = old.id
     and (new.role is distinct from old.role or new.status is distinct from old.status) then
    raise exception 'You cannot change your own role or status.';
  end if;
  return new;
end;
$$;

create trigger profiles_prevent_self_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_self_role_escalation();
