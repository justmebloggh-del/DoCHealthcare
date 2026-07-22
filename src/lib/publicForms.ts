import { supabase } from './supabaseClient';

// Thin wrappers around the anonymous-insert-only tables backing the public
// site's forms (see supabase/migrations/20260722040000_public_form_submissions.sql).
// Each returns an error message string on failure, or null on success — the
// calling component decides how to surface it.

export async function submitEnquiry(input: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): Promise<string | null> {
  const { error } = await supabase.from('enquiries').insert({
    name: input.name,
    email: input.email,
    phone: input.phone || null,
    subject: input.subject,
    message: input.message,
  });
  return error?.message ?? null;
}

export async function submitPreRegistration(input: {
  fullName: string;
  phone: string;
  email?: string;
  department?: string;
  doctor?: string;
  requestedDate?: string;
  timeSlot?: string;
  reason?: string;
}): Promise<string | null> {
  const { error } = await supabase.from('pre_registrations').insert({
    full_name: input.fullName,
    phone: input.phone,
    email: input.email || null,
    department: input.department || null,
    doctor: input.doctor || null,
    requested_date: input.requestedDate || null,
    time_slot: input.timeSlot || null,
    reason: input.reason || null,
  });
  return error?.message ?? null;
}

export async function submitAmbulanceRequest(input: {
  fullName: string;
  phone: string;
  location: string;
  landmark?: string;
  emergencyType: string;
  notes?: string;
}): Promise<string | null> {
  const { error } = await supabase.from('ambulance_requests').insert({
    full_name: input.fullName,
    phone: input.phone,
    location: input.location,
    landmark: input.landmark || null,
    emergency_type: input.emergencyType,
    notes: input.notes || null,
  });
  return error?.message ?? null;
}
