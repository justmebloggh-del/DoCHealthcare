const variants: Record<string, string> = {
  active:      'bg-green-100 text-green-700 border-green-200',
  confirmed:   'bg-green-100 text-green-700 border-green-200',
  published:   'bg-green-100 text-green-700 border-green-200',
  approved:    'bg-green-100 text-green-700 border-green-200',
  pending:     'bg-amber-100 text-amber-700 border-amber-200',
  scheduled:   'bg-blue-100 text-blue-700 border-blue-200',
  draft:       'bg-gray-100 text-gray-600 border-gray-200',
  on_leave:    'bg-indigo-100 text-indigo-700 border-indigo-200',
  inactive:    'bg-gray-100 text-gray-500 border-gray-200',
  cancelled:   'bg-red-100 text-red-700 border-red-200',
  rejected:    'bg-red-100 text-red-700 border-red-200',
  suspended:   'bg-red-100 text-red-700 border-red-200',
  unread:      'bg-blue-100 text-blue-700 border-blue-200',
  read:        'bg-gray-100 text-gray-600 border-gray-200',
  replied:     'bg-green-100 text-green-700 border-green-200',
  super_admin: 'bg-purple-100 text-purple-700 border-purple-200',
  content_manager: 'bg-blue-100 text-blue-700 border-blue-200',
  patient_records_manager: 'bg-teal-100 text-teal-700 border-teal-200',
  front_desk_officer: 'bg-orange-100 text-orange-700 border-orange-200',
  read_only_auditor: 'bg-gray-100 text-gray-600 border-gray-200',
  dispatched: 'bg-blue-100 text-blue-700 border-blue-200',
  en_route: 'bg-indigo-100 text-indigo-700 border-indigo-200',
};

const labels: Record<string, string> = {
  active: 'Active',
  confirmed: 'Confirmed',
  published: 'Published',
  approved: 'Approved',
  pending: 'Pending',
  scheduled: 'Scheduled',
  draft: 'Draft',
  on_leave: 'On Leave',
  inactive: 'Inactive',
  cancelled: 'Cancelled',
  rejected: 'Rejected',
  suspended: 'Suspended',
  unread: 'Unread',
  read: 'Read',
  replied: 'Replied',
  super_admin: 'Super Admin',
  content_manager: 'Content Manager',
  patient_records_manager: 'Records Manager',
  front_desk_officer: 'Front Desk',
  read_only_auditor: 'Auditor',
  dispatched: 'Dispatched',
  en_route: 'En Route',
};

interface BadgePillProps {
  status: string;
  label?: string;
}

export default function BadgePill({ status, label }: BadgePillProps) {
  const cls = variants[status] ?? 'bg-gray-100 text-gray-600 border-gray-200';
  const text = label ?? labels[status] ?? status;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${cls}`}>
      {text}
    </span>
  );
}
