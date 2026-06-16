// ─── Dashboard Stats ────────────────────────────────────────────────────────
export const mockStats = {
  totalPatients: 1_247,
  todayAppointments: 23,
  activeStaff: 48,
  preRegistrationsThisMonth: 89,
  monthlyRevenue: 45_280,
  pendingPreRegistrations: 14,
  newPatientsThisWeek: 31,
  availableBeds: 12,
};

// ─── Chart Data ─────────────────────────────────────────────────────────────
export const monthlyTrendData = [
  { month: 'Jan', patients: 820, appointments: 340 },
  { month: 'Feb', patients: 932, appointments: 410 },
  { month: 'Mar', patients: 1100, appointments: 520 },
  { month: 'Apr', patients: 987, appointments: 480 },
  { month: 'May', patients: 1050, appointments: 510 },
  { month: 'Jun', patients: 1247, appointments: 603 },
];

export const departmentLoadData = [
  { department: 'OPD', patients: 420 },
  { department: 'Laboratory', patients: 310 },
  { department: 'Pharmacy', patients: 390 },
  { department: 'Cardiology', patients: 185 },
  { department: 'Maternity', patients: 142 },
];

export const appointmentTypeData = [
  { name: 'OPD', value: 45, color: '#D6001C' },
  { name: 'Laboratory', value: 25, color: '#3B82F6' },
  { name: 'Specialist', value: 18, color: '#10B981' },
  { name: 'Emergency', value: 12, color: '#F59E0B' },
];

export const revenueData = [
  { month: 'Jan', revenue: 32_400 },
  { month: 'Feb', revenue: 38_100 },
  { month: 'Mar', revenue: 41_200 },
  { month: 'Apr', revenue: 36_800 },
  { month: 'May', revenue: 43_900 },
  { month: 'Jun', revenue: 45_280 },
];

// ─── Recent Activity ─────────────────────────────────────────────────────────
export const recentActivity = [
  { id: 1, type: 'appointment', message: 'Appointment confirmed for Emmanuel Boateng', time: '5 min ago' },
  { id: 2, type: 'registration', message: 'Pre-registration received from Kofi Adjei', time: '18 min ago' },
  { id: 3, type: 'patient', message: 'Patient record updated: Grace Nyarko', time: '42 min ago' },
  { id: 4, type: 'news', message: 'Article published: Antenatal Care Guide', time: '1 hr ago' },
  { id: 5, type: 'staff', message: 'Dr. Ama Owusu status updated to On Leave', time: '2 hrs ago' },
  { id: 6, type: 'system', message: 'System backup completed successfully', time: '3 hrs ago' },
];

// ─── Staff ───────────────────────────────────────────────────────────────────
export const mockStaff = [
  { id: 'STF-001', name: 'Dr. Kwame Asante', role: 'Cardiologist', department: 'Cardiology', status: 'active', phone: '+233 24 111 2233', email: 'k.asante@dochealthcare.com', joinDate: '2021-03-15' },
  { id: 'STF-002', name: 'Dr. Abena Mensah', role: 'OB/GYN', department: 'Maternity', status: 'active', phone: '+233 24 222 3344', email: 'a.mensah@dochealthcare.com', joinDate: '2020-07-01' },
  { id: 'STF-003', name: 'Nurse Efua Darko', role: 'Head Nurse', department: 'OPD', status: 'active', phone: '+233 24 333 4455', email: 'e.darko@dochealthcare.com', joinDate: '2019-11-20' },
  { id: 'STF-004', name: 'Dr. Kofi Boateng', role: 'Pathologist', department: 'Laboratory', status: 'active', phone: '+233 24 444 5566', email: 'k.boateng@dochealthcare.com', joinDate: '2022-01-10' },
  { id: 'STF-005', name: 'Dr. Ama Owusu', role: 'General Practitioner', department: 'OPD', status: 'on_leave', phone: '+233 24 555 6677', email: 'a.owusu@dochealthcare.com', joinDate: '2020-09-05' },
  { id: 'STF-006', name: 'Nurse Yaa Amoah', role: 'ICU Nurse', department: 'ICU', status: 'active', phone: '+233 24 666 7788', email: 'y.amoah@dochealthcare.com', joinDate: '2021-06-12' },
  { id: 'STF-007', name: 'Dr. Isaac Tetteh', role: 'Emergency Physician', department: 'Emergency', status: 'active', phone: '+233 24 777 8899', email: 'i.tetteh@dochealthcare.com', joinDate: '2023-02-28' },
  { id: 'STF-008', name: 'Nurse Akosua Frimpong', role: 'Pediatric Nurse', department: 'Maternity', status: 'inactive', phone: '+233 24 888 9900', email: 'a.frimpong@dochealthcare.com', joinDate: '2018-05-14' },
];

// ─── Patients ─────────────────────────────────────────────────────────────────
export const mockPatients = [
  { id: 'PAT-1001', name: 'Emmanuel Boateng', dob: '1985-04-12', phone: '+233 24 712 3456', email: 'e.boateng@email.com', lastVisit: '2026-06-12', status: 'active', balance: 0 },
  { id: 'PAT-1002', name: 'Grace Nyarko', dob: '1972-09-28', phone: '+233 24 823 4567', email: 'g.nyarko@email.com', lastVisit: '2026-06-10', status: 'active', balance: 120 },
  { id: 'PAT-1003', name: 'Kweku Asante', dob: '1990-01-15', phone: '+233 24 934 5678', email: 'k.asante@email.com', lastVisit: '2026-06-08', status: 'active', balance: 0 },
  { id: 'PAT-1004', name: 'Akua Mensah', dob: '2005-07-03', phone: '+233 24 145 6789', email: 'akua.m@email.com', lastVisit: '2026-06-05', status: 'active', balance: 50 },
  { id: 'PAT-1005', name: 'Yaw Ofori', dob: '1960-11-22', phone: '+233 24 256 7890', email: 'y.ofori@email.com', lastVisit: '2026-05-28', status: 'inactive', balance: 0 },
  { id: 'PAT-1006', name: 'Ama Sarpong', dob: '1995-03-17', phone: '+233 24 367 8901', email: 'a.sarpong@email.com', lastVisit: '2026-06-14', status: 'active', balance: 0 },
  { id: 'PAT-1007', name: 'Fiifi Aidoo', dob: '1988-12-05', phone: '+233 24 478 9012', email: '', lastVisit: '2026-06-01', status: 'active', balance: 250 },
  { id: 'PAT-1008', name: 'Maame Brew', dob: '1998-06-20', phone: '+233 24 589 0123', email: 'm.brew@email.com', lastVisit: '2026-06-13', status: 'active', balance: 0 },
];

// ─── Appointments ─────────────────────────────────────────────────────────────
export const mockAppointments = [
  { id: 'APT-001', patient: 'Emmanuel Boateng', patientId: 'PAT-1001', doctor: 'Dr. Kwame Asante', date: '2026-06-16', time: '09:00', type: 'Cardiology Consultation', status: 'confirmed' },
  { id: 'APT-002', patient: 'Grace Nyarko', patientId: 'PAT-1002', doctor: 'Dr. Abena Mensah', date: '2026-06-16', time: '10:30', type: 'Antenatal Check', status: 'confirmed' },
  { id: 'APT-003', patient: 'Kweku Asante', patientId: 'PAT-1003', doctor: 'Dr. Kofi Boateng', date: '2026-06-16', time: '11:00', type: 'Lab Results Review', status: 'pending' },
  { id: 'APT-004', patient: 'Akua Mensah', patientId: 'PAT-1004', doctor: 'Dr. Ama Owusu', date: '2026-06-16', time: '13:00', type: 'General Consultation', status: 'confirmed' },
  { id: 'APT-005', patient: 'Yaw Ofori', patientId: 'PAT-1005', doctor: 'Dr. Kwame Asante', date: '2026-06-16', time: '14:30', type: 'ECG Follow-up', status: 'cancelled' },
  { id: 'APT-006', patient: 'Ama Sarpong', patientId: 'PAT-1006', doctor: 'Dr. Ama Owusu', date: '2026-06-17', time: '09:30', type: 'General Consultation', status: 'pending' },
  { id: 'APT-007', patient: 'Fiifi Aidoo', patientId: 'PAT-1007', doctor: 'Dr. Kofi Boateng', date: '2026-06-17', time: '10:00', type: 'Full Blood Panel', status: 'confirmed' },
  { id: 'APT-008', patient: 'Maame Brew', patientId: 'PAT-1008', doctor: 'Dr. Abena Mensah', date: '2026-06-17', time: '11:30', type: 'Prenatal Screening', status: 'pending' },
];

// ─── Pre-Registrations ────────────────────────────────────────────────────────
export const mockPreRegistrations = [
  { id: 'PRE-001', name: 'Kofi Adjei', phone: '+233 24 812 3456', email: 'k.adjei@email.com', requestedDate: '2026-06-18', reason: 'Chest pain and shortness of breath', status: 'pending', submittedAt: '2026-06-14T09:23:00' },
  { id: 'PRE-002', name: 'Maame Brew', phone: '+233 24 923 4567', email: 'm.brew@email.com', requestedDate: '2026-06-17', reason: 'Routine antenatal check', status: 'approved', submittedAt: '2026-06-13T14:45:00' },
  { id: 'PRE-003', name: 'Fiifi Aidoo', phone: '+233 24 134 5678', email: '', requestedDate: '2026-06-17', reason: 'Blood test / lab work', status: 'pending', submittedAt: '2026-06-13T11:10:00' },
  { id: 'PRE-004', name: 'Abena Tetteh', phone: '+233 24 245 6789', email: 'a.tetteh@email.com', requestedDate: '2026-06-16', reason: 'Hypertension follow-up', status: 'approved', submittedAt: '2026-06-12T08:55:00' },
  { id: 'PRE-005', name: 'Nana Appiah', phone: '+233 24 356 7890', email: '', requestedDate: '2026-06-16', reason: 'Diabetic check', status: 'rejected', submittedAt: '2026-06-11T16:30:00' },
  { id: 'PRE-006', name: 'Abosede Kumi', phone: '+233 24 467 8901', email: 'a.kumi@email.com', requestedDate: '2026-06-19', reason: 'Child immunization', status: 'pending', submittedAt: '2026-06-14T13:20:00' },
  { id: 'PRE-007', name: 'Kwabena Osei', phone: '+233 24 578 0123', email: 'k.osei@email.com', requestedDate: '2026-06-20', reason: 'Post-surgery wound check', status: 'pending', submittedAt: '2026-06-15T07:45:00' },
];

// ─── News Articles ────────────────────────────────────────────────────────────
export const mockNewsArticles = [
  { id: 'ART-001', title: 'DOC Healthcare Expands Cardiac Unit with New ECG Equipment', category: 'Clinic Updates', author: 'Dr. Kwame Asante', status: 'published', publishDate: '2026-06-10', views: 234 },
  { id: 'ART-002', title: 'Understanding Hypertension: A Complete Guide for Ghanaians', category: 'Health Education', author: 'Dr. Ama Owusu', status: 'published', publishDate: '2026-06-05', views: 512 },
  { id: 'ART-003', title: 'Free Diabetes Screening Camp — June 28, 2026', category: 'Community Events', author: 'Admin', status: 'scheduled', publishDate: '2026-06-20', views: 0 },
  { id: 'ART-004', title: 'New Laboratory Services: Full Blood Panel Now Available', category: 'Clinic Updates', author: 'Dr. Kofi Boateng', status: 'draft', publishDate: null, views: 0 },
  { id: 'ART-005', title: 'Antenatal Care: What Every Mother Should Know', category: 'Health Education', author: 'Dr. Abena Mensah', status: 'published', publishDate: '2026-05-28', views: 678 },
  { id: 'ART-006', title: 'Recognizing Malaria Symptoms Early', category: 'Health Education', author: 'Dr. Isaac Tetteh', status: 'published', publishDate: '2026-05-15', views: 891 },
];

// ─── Admin Users ──────────────────────────────────────────────────────────────
export const mockAdminUsers = [
  { id: 'USR-001', name: 'Dr. Samuel Ofori', email: 'admin@dochealthcare.com', role: 'super_admin', status: 'active', lastLogin: '2026-06-16T08:12:00', createdAt: '2020-01-10' },
  { id: 'USR-002', name: 'Abena Mensah', email: 'content@dochealthcare.com', role: 'content_manager', status: 'active', lastLogin: '2026-06-15T14:30:00', createdAt: '2022-03-20' },
  { id: 'USR-003', name: 'Kofi Records', email: 'records@dochealthcare.com', role: 'patient_records_manager', status: 'active', lastLogin: '2026-06-16T07:55:00', createdAt: '2023-06-01' },
  { id: 'USR-004', name: 'Yaa Frontdesk', email: 'frontdesk@dochealthcare.com', role: 'front_desk_officer', status: 'active', lastLogin: '2026-06-15T09:10:00', createdAt: '2024-01-15' },
  { id: 'USR-005', name: 'Isaac Auditor', email: 'audit@dochealthcare.com', role: 'read_only_auditor', status: 'suspended', lastLogin: '2026-05-20T11:22:00', createdAt: '2023-11-01' },
];

// ─── Audit Logs ───────────────────────────────────────────────────────────────
export const mockAuditLogs = [
  { id: 'LOG-001', user: 'admin@dochealthcare.com', action: 'UPDATE', resource: 'profiles', detail: 'Changed role for USR-003', ip: '197.186.40.12', timestamp: '2026-06-16T08:15:23' },
  { id: 'LOG-002', user: 'records@dochealthcare.com', action: 'CREATE', resource: 'patients', detail: 'New patient record PAT-1008 created', ip: '197.186.40.15', timestamp: '2026-06-16T07:58:44' },
  { id: 'LOG-003', user: 'content@dochealthcare.com', action: 'PUBLISH', resource: 'news_articles', detail: 'Published article ART-001', ip: '197.186.40.18', timestamp: '2026-06-16T07:30:11' },
  { id: 'LOG-004', user: 'frontdesk@dochealthcare.com', action: 'APPROVE', resource: 'pre_registrations', detail: 'Approved PRE-002', ip: '197.186.40.20', timestamp: '2026-06-15T16:44:07' },
  { id: 'LOG-005', user: 'admin@dochealthcare.com', action: 'DELETE', resource: 'news_articles', detail: 'Draft article deleted', ip: '197.186.40.12', timestamp: '2026-06-15T14:22:55' },
  { id: 'LOG-006', user: 'records@dochealthcare.com', action: 'VIEW', resource: 'patient_documents', detail: 'Accessed lab report for PAT-1001', ip: '197.186.40.15', timestamp: '2026-06-15T13:10:33' },
  { id: 'LOG-007', user: 'admin@dochealthcare.com', action: 'SUSPEND', resource: 'profiles', detail: 'Suspended user USR-005', ip: '197.186.40.12', timestamp: '2026-06-15T11:05:19' },
  { id: 'LOG-008', user: 'content@dochealthcare.com', action: 'CREATE', resource: 'news_articles', detail: 'Draft created: Free Diabetes Screening Camp', ip: '197.186.40.18', timestamp: '2026-06-14T15:38:52' },
];

// ─── Contact Messages ─────────────────────────────────────────────────────────
export const mockMessages = [
  { id: 'MSG-001', name: 'Kweku Boadu', email: 'kweku@email.com', phone: '+233 24 112 3344', subject: 'Appointment inquiry', message: 'I would like to schedule an appointment for an ECG test.', status: 'unread', receivedAt: '2026-06-15T10:22:00' },
  { id: 'MSG-002', name: 'Abena Serwaa', email: 'a.serwaa@email.com', phone: '', subject: 'Lab results delay', message: 'My lab results from last week are still not ready. Please advise.', status: 'read', receivedAt: '2026-06-14T14:55:00' },
  { id: 'MSG-003', name: 'Yaw Mensah', email: '', phone: '+233 24 334 5566', subject: 'Pharmacy delivery', message: 'Can I get my monthly medications delivered to Teshie Roman Junction?', status: 'replied', receivedAt: '2026-06-13T09:10:00' },
  { id: 'MSG-004', name: 'Ama Acheampong', email: 'ama@email.com', phone: '+233 24 556 7788', subject: 'General consultation', message: 'What are the consultation fees for a new patient?', status: 'unread', receivedAt: '2026-06-16T07:30:00' },
];
