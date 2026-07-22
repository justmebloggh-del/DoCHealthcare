import { useState, ElementType } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Globe, Home, Info, Stethoscope, Building2, Image as ImageIcon,
  Star, HelpCircle, Newspaper, Tag, Film, Users, UserSquare2, CalendarDays,
  User, KeyRound, FileText, Calendar, ClipboardList, CalendarRange,
  UserPlus, CheckCircle2, XCircle, MessageSquare, Mail, BarChart3,
  Shield, Settings, ScrollText, ChevronDown, ChevronRight, PanelLeftClose, PanelLeftOpen,
  Ambulance, MapPin
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: ElementType;
}

interface NavSection {
  id: string;
  label: string;
  icon: ElementType;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    id: 'overview', label: 'Overview', icon: LayoutDashboard,
    items: [
      { id: 'dashboard', label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    ]
  },
  {
    id: 'website', label: 'Website Management', icon: Globe,
    items: [
      { id: 'homepage', label: 'Homepage', path: '/admin/website/homepage', icon: Home },
      { id: 'about', label: 'About Us', path: '/admin/website/about', icon: Info },
      { id: 'services', label: 'Services', path: '/admin/website/services', icon: Stethoscope },
      { id: 'departments', label: 'Departments', path: '/admin/website/departments', icon: Building2 },
      { id: 'gallery', label: 'Gallery', path: '/admin/website/gallery', icon: ImageIcon },
      { id: 'testimonials', label: 'Testimonials', path: '/admin/website/testimonials', icon: Star },
      { id: 'faqs', label: 'FAQs', path: '/admin/website/faqs', icon: HelpCircle },
      { id: 'campuses', label: 'Campuses', path: '/admin/campuses', icon: MapPin },
    ]
  },
  {
    id: 'news', label: 'News & Publications', icon: Newspaper,
    items: [
      { id: 'articles', label: 'Articles', path: '/admin/news', icon: Newspaper },
      { id: 'categories', label: 'Categories', path: '/admin/news/categories', icon: Tag },
      { id: 'media', label: 'Media Library', path: '/admin/news/media', icon: Film },
    ]
  },
  {
    id: 'staff', label: 'Staff Management', icon: Users,
    items: [
      { id: 'all-staff', label: 'All Staff', path: '/admin/staff', icon: Users },
      { id: 'team', label: 'Team Management', path: '/admin/team', icon: UserSquare2 },
      { id: 'schedules', label: 'Schedules', path: '/admin/staff/schedules', icon: CalendarDays },
    ]
  },
  {
    id: 'patients', label: 'Patient Management', icon: User,
    items: [
      { id: 'patient-records', label: 'Patient Records', path: '/admin/patients', icon: User },
      { id: 'portal-accounts', label: 'Portal Accounts', path: '/admin/patients/accounts', icon: KeyRound },
      { id: 'documents', label: 'Medical Documents', path: '/admin/patients/documents', icon: FileText },
    ]
  },
  {
    id: 'appointments', label: 'Appointments', icon: Calendar,
    items: [
      { id: 'all-appointments', label: 'All Appointments', path: '/admin/appointments', icon: Calendar },
      { id: 'requests', label: 'Requests', path: '/admin/appointments/requests', icon: ClipboardList },
      { id: 'calendar-view', label: 'Calendar View', path: '/admin/appointments/calendar', icon: CalendarRange },
    ]
  },
  {
    id: 'prereg', label: 'Pre-Registration', icon: UserPlus,
    items: [
      { id: 'prereg-new', label: 'New Registrations', path: '/admin/preregistrations', icon: UserPlus },
      { id: 'prereg-approved', label: 'Approved', path: '/admin/preregistrations/approved', icon: CheckCircle2 },
      { id: 'prereg-rejected', label: 'Rejected', path: '/admin/preregistrations/rejected', icon: XCircle },
    ]
  },
  {
    id: 'ambulance', label: 'Ambulance Requests', icon: Ambulance,
    items: [
      { id: 'ambulance-all', label: 'All Requests', path: '/admin/ambulance', icon: Ambulance },
    ]
  },
  {
    id: 'communication', label: 'Communication', icon: MessageSquare,
    items: [
      { id: 'messages', label: 'Contact Messages', path: '/admin/communication', icon: MessageSquare },
      { id: 'newsletter', label: 'Newsletter', path: '/admin/communication/newsletter', icon: Mail },
    ]
  },
  {
    id: 'reports', label: 'Reports & Analytics', icon: BarChart3,
    items: [
      { id: 'analytics', label: 'Analytics', path: '/admin/reports', icon: BarChart3 },
    ]
  },
  {
    id: 'system', label: 'System', icon: Shield,
    items: [
      { id: 'users', label: 'User Management', path: '/admin/users', icon: Shield },
      { id: 'settings', label: 'Settings', path: '/admin/settings', icon: Settings },
      { id: 'audit', label: 'Audit Logs', path: '/admin/audit', icon: ScrollText },
    ]
  },
];

function isActive(path: string, currentPath: string): boolean {
  if (path === '/admin') return currentPath === '/admin' || currentPath === '/admin/';
  return currentPath.startsWith(path);
}

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const initialExpanded = navSections.reduce<Record<string, boolean>>((acc, s) => {
    acc[s.id] = s.items.some(item => isActive(item.path, location.pathname));
    return acc;
  }, {});

  const [expanded, setExpanded] = useState<Record<string, boolean>>(initialExpanded);

  function toggleSection(id: string) {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function go(path: string) {
    navigate(path);
  }

  return (
    <div className={`bg-[#0f172a] flex flex-col h-full transition-all duration-300 shrink-0 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Header */}
      <div className="flex items-center h-16 px-4 border-b border-white/10 gap-3 shrink-0">
        <a href="/" title="Go to homepage" className="flex items-center gap-3 min-w-0 flex-1 hover:opacity-80 transition-opacity">
          <img src="/images/doc-logo.png" alt="DOC" className="w-8 h-8 object-contain shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-white font-bold text-sm leading-none truncate">DOC Healthcare</p>
              <p className="text-gray-400 text-[10px] tracking-widest uppercase mt-0.5">← Homepage</p>
            </div>
          )}
        </a>
        <button
          onClick={onToggleCollapse}
          className="text-gray-400 hover:text-white transition-colors shrink-0 ml-auto"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-thin">
        {navSections.map(section => {
          const SectionIcon = section.icon;
          const isSectionActive = section.items.some(item => isActive(item.path, location.pathname));
          const isExpanded = expanded[section.id] ?? true;

          return (
            <div key={section.id} className="mb-1">
              {/* Section header */}
              {collapsed ? (
                <div
                  className={`mx-2 mb-0.5 flex items-center justify-center w-10 h-8 rounded-lg cursor-pointer transition-colors ${isSectionActive ? 'bg-[#D6001C]/20 text-[#D6001C]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                  title={section.label}
                  onClick={() => {
                    if (section.items.length === 1) go(section.items[0].path);
                    else onToggleCollapse();
                  }}
                >
                  <SectionIcon size={16} />
                </div>
              ) : (
                <button
                  onClick={() => toggleSection(section.id)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-colors ${isSectionActive ? 'text-gray-200' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  <span>{section.label}</span>
                  {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                </button>
              )}

              {/* Items (only when expanded or collapsed shows single items) */}
              {!collapsed && isExpanded && (
                <ul className="mt-0.5">
                  {section.items.map(item => {
                    const Icon = item.icon;
                    const active = isActive(item.path, location.pathname);
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => go(item.path)}
                          className={`w-full flex items-center gap-2.5 px-4 py-2 text-sm rounded-lg mx-1 transition-all cursor-pointer ${
                            active
                              ? 'bg-[#D6001C] text-white font-semibold'
                              : 'text-gray-400 hover:text-white hover:bg-white/8'
                          }`}
                          style={{ width: 'calc(100% - 8px)' }}
                        >
                          <Icon size={15} className="shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Collapsed: show individual item icons */}
              {collapsed && section.items.length > 1 && (
                <ul className="mt-0.5">
                  {section.items.map(item => {
                    const Icon = item.icon;
                    const active = isActive(item.path, location.pathname);
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => go(item.path)}
                          title={item.label}
                          className={`mx-2 mb-0.5 flex items-center justify-center w-10 h-8 rounded-lg transition-all ${
                            active
                              ? 'bg-[#D6001C] text-white'
                              : 'text-gray-500 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          <Icon size={15} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-3 shrink-0">
        <div className={`flex items-center gap-2 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-full bg-[#D6001C] flex items-center justify-center text-white text-xs font-bold shrink-0">
            DA
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-white text-xs font-semibold truncate">Demo Admin</p>
              <p className="text-gray-500 text-[10px] truncate">super_admin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
