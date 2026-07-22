export type Page = 'home' | 'about' | 'services' | 'doctors' | 'booking' | 'emergency' | 'contact' | 'portal' | 'blog' | 'careers';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  image: string; // url or key
  availability: string[]; // e.g., ['Mon', 'Wed', 'Fri']
  timeSlot: string; // e.g., "09:00 AM - 02:00 PM"
  bio: string;
  experienceYears: number;
  location: string;
}

export interface Department {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  iconName: string; // Lucide icon identifier
  servicesOffered: string[];
  headOfDepartment: string;
  contactEmergency: string;
}

export interface AppointmentInput {
  fullName: string;
  phone: string;
  email: string;
  departmentId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  symptoms: string;
}

export interface Appointment extends AppointmentInput {
  id: string;
  createdAt: string;
  status: 'Confirmed' | 'Pending' | 'Rescheduled';
}

export interface AmbulanceRequestInput {
  fullName: string;
  phone: string;
  location: string;
  landmark: string;
  emergencyType: string;
  notes?: string;
}

export interface AmbulanceRequest extends AmbulanceRequestInput {
  id: string;
  requestedAt: string;
  status: 'Dispatched' | 'Pending' | 'En Route' | 'Completed';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  role?: string;
}

export interface ContactMessageInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  author: string;
  image: string; // url key
}

export type UserRole =
  | 'super_admin'
  | 'content_manager'
  | 'patient_records_manager'
  | 'front_desk_officer'
  | 'read_only_auditor'
  | 'patient';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  phone: string | null;
  status: 'active' | 'suspended';
  created_at: string;
  updated_at: string;
}

export type StaffCategory =
  | 'doctor'
  | 'nurse'
  | 'pharmacist'
  | 'lab_technician'
  | 'radiologist'
  | 'receptionist'
  | 'account_officer'
  | 'hr_personnel'
  | 'management'
  | 'other';

export interface StaffDepartment {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface StaffProfile {
  id: string;
  employee_id: string;
  department_id: string | null;
  job_title: string;
  staff_category: StaffCategory;
  hired_at: string | null;
  created_at: string;
  updated_at: string;
  // joined at query time
  profile?: Profile;
  department?: StaffDepartment;
}

export interface PatientRecord {
  id: string;
  patient_number: string;
  profile_id: string | null;
  full_name: string;
  date_of_birth: string | null;
  gender: 'male' | 'female' | 'other' | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  blood_group: string | null;
  assigned_doctor_id: string | null;
  assigned_nurse_id: string | null;
  status: 'active' | 'inactive';
  created_by: string | null;
  created_at: string;
  updated_at: string;
  // joined at query time
  assigned_doctor?: StaffProfile;
  assigned_nurse?: StaffProfile;
}

export type MedicalRecordType = 'note' | 'diagnosis' | 'prescription' | 'lab_result' | 'vitals';
export type MedicalRecordStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface MedicalRecord {
  id: string;
  patient_id: string;
  recorded_by: string | null;
  record_type: MedicalRecordType;
  title: string;
  content: string | null;
  structured_data: Record<string, unknown> | null;
  status: MedicalRecordStatus | null;
  created_at: string;
  recorder?: Profile;
  patient?: PatientRecord;
}

export type DocumentCategory = 'lab_result' | 'prescription' | 'scan' | 'report' | 'general';

export interface PatientDocument {
  id: string;
  patient_id: string;
  uploaded_by: string | null;
  file_name: string;
  storage_path: string;
  file_type: string | null;
  category: DocumentCategory;
  created_at: string;
  uploader?: Profile;
}

// Public form submissions (src/lib/publicForms.ts inserts these; the admin
// dashboard reads them). Distinct from the local-only Appointment/
// AmbulanceRequest types above, which just type the "success ticket" shown
// to the visitor immediately after submitting — these are the real DB rows.

export interface EnquiryRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  created_at: string;
}

export interface PreRegistrationRow {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  department: string | null;
  doctor: string | null;
  requested_date: string | null;
  time_slot: string | null;
  reason: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface AmbulanceRequestRow {
  id: string;
  full_name: string;
  phone: string;
  location: string;
  landmark: string | null;
  emergency_type: string;
  notes: string | null;
  status: 'pending' | 'dispatched' | 'en_route' | 'completed';
  created_at: string;
}

// Public "Team" page content — admin-managed via src/admin/pages/team and
// src/admin/pages/campuses, publicly readable by anyone (no auth required),
// distinct from the internal `staff_profiles` (RBAC/HR) system.

export interface Campus {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  full_name: string;
  specialty: string;
  qualification: string | null;
  bio: string | null;
  photo_path: string | null;
  availability: string[];
  time_slot: string | null;
  experience_years: number | null;
  campus_id: string | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
  campus?: Campus;
}
