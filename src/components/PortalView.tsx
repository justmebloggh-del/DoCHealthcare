import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  HeartPulse,
  Stethoscope,
  ShieldCheck,
  Calculator,
  ArrowRight,
  Lock,
  type LucideIcon,
} from 'lucide-react';

interface PortalCard {
  icon: LucideIcon;
  title: string;
  description: string;
  path: string | null;
  accent: string;
}

const portals: PortalCard[] = [
  {
    icon: HeartPulse,
    title: 'Patient Portal',
    description: 'View your medical records, download documents and prescriptions, and track your assigned doctor.',
    path: '/portal/login',
    accent: 'text-[#D6001C] bg-red-50',
  },
  {
    icon: Stethoscope,
    title: 'Staff Portal',
    description: 'For doctors, nurses, laboratory, and pharmacy staff — view your patient queue and clinical records.',
    path: '/staff/login',
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    icon: ShieldCheck,
    title: 'Administration Portal',
    description: 'Hospital management, staff records, patient administration, and system-wide reporting.',
    path: '/admin/login',
    accent: 'text-purple-600 bg-purple-50',
  },
  {
    icon: Calculator,
    title: 'Accounts Portal',
    description: 'Billing, invoicing, and financial reporting for the Accounts department.',
    path: null,
    accent: 'text-slate-500 bg-slate-100',
  },
];

export default function PortalView() {
  const navigate = useNavigate();

  return (
    <div className="font-sans py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto space-y-3 mb-14"
      >
        <span className="text-xs font-extrabold text-amber-950 uppercase tracking-widest bg-amber-400 px-3.5 py-1 rounded-full border border-amber-500 inline-block">
          DOC Healthcare Portal
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
          Welcome to the Hospital Portal
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          Access all hospital services securely, in one place. Choose your portal below to sign in.
        </p>
      </motion.div>

      {/* Portal Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {portals.map((portal, idx) => {
          const Icon = portal.icon;
          const isComingSoon = !portal.path;
          return (
            <motion.div
              key={portal.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => portal.path && navigate(portal.path)}
              className={`relative bg-white rounded-3xl border border-slate-100 p-7 shadow-sm transition-all duration-300 ${
                isComingSoon
                  ? 'opacity-70 cursor-not-allowed'
                  : 'hover:shadow-xl hover:-translate-y-1 hover:border-[#D6001C]/30 cursor-pointer group'
              }`}
            >
              {isComingSoon && (
                <span className="absolute top-5 right-5 text-[9px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full">
                  Coming Soon
                </span>
              )}

              <div className={`w-14 h-14 rounded-2xl ${portal.accent} flex items-center justify-center mb-5 ${!isComingSoon && 'group-hover:scale-105'} transition-transform`}>
                <Icon size={26} />
              </div>

              <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">{portal.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mt-2 mb-6">{portal.description}</p>

              {!isComingSoon && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D6001C] uppercase tracking-wider">
                  <span>Sign In</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Trust strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-12 flex items-center justify-center gap-2 text-xs text-slate-400 font-semibold"
      >
        <Lock size={13} className="text-slate-400" />
        <span>Every portal is protected by role-based access control and encrypted sign-in.</span>
      </motion.div>

    </div>
  );
}
