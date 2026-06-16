export type Page = 'home' | 'about' | 'services' | 'doctors' | 'booking' | 'emergency' | 'contact' | 'portal' | 'blog';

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

export type UserRole = 'super_admin' | 'content_manager' | 'patient_records_manager' | 'patient';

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
