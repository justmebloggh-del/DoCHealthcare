// Creates a staff/admin auth account + profile, and optionally a
// staff_profiles row (clinical/operational staff directory entry).
//
// Callable only by an authenticated super_admin (checked below via their own
// JWT, before the service-role key is used for anything). The new account
// holder is invited by email and sets their own password via the emailed
// link — this function never generates or returns a temporary password.
//
// employee_id/job_title/staff_category are optional: omit all three to
// create a pure admin-dashboard account (e.g. a front desk officer) with no
// clinical staff directory entry. Provide all three to also register a
// staff_profiles row (used by src/admin/pages/staff/StaffManagement.tsx).

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

type AdminRole =
  | 'super_admin'
  | 'content_manager'
  | 'patient_records_manager'
  | 'front_desk_officer'
  | 'read_only_auditor';

interface CreateStaffPayload {
  full_name: string;
  email: string;
  phone?: string;
  employee_id?: string;
  department_id?: string | null;
  job_title?: string;
  staff_category?: string;
  admin_role?: AdminRole;
}

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return json({ error: 'Missing Authorization header' }, 401);
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    // Scoped to the caller's own JWT — used only to confirm who they are.
    const callerClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: userErr } = await callerClient.auth.getUser();
    if (userErr || !user) {
      return json({ error: 'Invalid session' }, 401);
    }

    // Service-role client bypasses RLS — only used after the super_admin
    // check immediately below, and never on behalf of an unverified caller.
    const adminClient = createClient(supabaseUrl, serviceKey);

    const { data: callerProfile, error: profileErr } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profileErr || callerProfile?.role !== 'super_admin') {
      return json({ error: 'Only super_admin may create staff accounts' }, 403);
    }

    const payload = (await req.json()) as CreateStaffPayload;
    if (!payload.email || !payload.full_name) {
      return json({ error: 'Missing required fields: email, full_name' }, 400);
    }

    const wantsStaffProfile = Boolean(payload.employee_id || payload.job_title || payload.staff_category);
    if (wantsStaffProfile && !(payload.employee_id && payload.job_title && payload.staff_category)) {
      return json({ error: 'employee_id, job_title, and staff_category must all be provided together' }, 400);
    }

    const { data: invited, error: inviteErr } = await adminClient.auth.admin.inviteUserByEmail(
      payload.email,
      { data: { full_name: payload.full_name } },
    );
    if (inviteErr || !invited.user) {
      return json({ error: inviteErr?.message ?? 'Failed to invite user' }, 400);
    }

    const newUserId = invited.user.id;

    // handle_new_user() already created a 'patient'-role profiles row —
    // fill in the real name/phone/admin-tier role now.
    const { error: updateProfileErr } = await adminClient
      .from('profiles')
      .update({
        full_name: payload.full_name,
        phone: payload.phone ?? null,
        role: payload.admin_role ?? 'patient',
      })
      .eq('id', newUserId);
    if (updateProfileErr) {
      return json({ error: updateProfileErr.message }, 400);
    }

    if (wantsStaffProfile) {
      const { error: staffErr } = await adminClient
        .from('staff_profiles')
        .insert({
          id: newUserId,
          employee_id: payload.employee_id,
          department_id: payload.department_id ?? null,
          job_title: payload.job_title,
          staff_category: payload.staff_category,
        });
      if (staffErr) {
        return json({ error: staffErr.message }, 400);
      }
    }

    // When a staff_profiles row is created, its insert trigger also logs an
    // audit_log row, but with a null actor_id (this ran under the
    // service-role key, which has no auth.uid()). Record the real actor
    // explicitly here — this also covers the profiles-only (no staff record)
    // path, which has no other audit trail at all.
    await adminClient.from('audit_log').insert({
      actor_id: user.id,
      action: 'CREATE',
      table_name: wantsStaffProfile ? 'staff_profiles' : 'profiles',
      record_id: newUserId,
      new_data: {
        email: payload.email,
        admin_role: payload.admin_role ?? 'patient',
        employee_id: payload.employee_id ?? null,
        job_title: payload.job_title ?? null,
        via: 'admin-create-staff',
      },
    });

    return json({ id: newUserId }, 201);
  } catch (e) {
    return json({ error: (e as Error).message }, 500);
  }
});
