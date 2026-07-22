import { Link } from 'react-router-dom';
import { ShieldCheck, type LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

const heroImage = '/images/opd-hero-background.jpg';

interface PortalAuthLayoutProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  features: { icon: LucideIcon; label: string }[];
  children: React.ReactNode;
}

export default function PortalAuthLayout({ eyebrow, title, subtitle, features, children }: PortalAuthLayoutProps) {
  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/95 to-[#3d0009]" />
        <div className="absolute inset-0 opacity-[0.07]">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="absolute border border-white rounded-full"
              style={{ width: (i + 1) * 130, height: (i + 1) * 130, top: '30%', left: '15%', transform: 'translate(-50%, -50%)' }}
            />
          ))}
        </div>

        <Link to="/" className="relative z-10 flex items-center gap-3 hover:opacity-80 transition-opacity w-fit">
          <img src="/images/doc-logo.png" alt="DOC Healthcare" className="w-10 h-10 object-contain" />
          <div>
            <p className="text-white font-bold text-sm leading-none">DOC Healthcare</p>
            <p className="text-slate-400 text-[11px] tracking-widest uppercase mt-0.5">Patient Portal</p>
          </div>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 space-y-7"
        >
          <div>
            <span className="text-[11px] font-extrabold text-[#ff5470] uppercase tracking-widest">{eyebrow}</span>
            <h1 className="text-4xl font-black text-white leading-tight mt-2">{title}</h1>
            <p className="text-slate-300 mt-4 leading-relaxed text-sm max-w-sm">{subtitle}</p>
          </div>

          <div className="space-y-3">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-xs">
                <div className="w-8 h-8 rounded-lg bg-[#D6001C]/20 flex items-center justify-center shrink-0">
                  <Icon size={15} className="text-[#ff5470]" />
                </div>
                <span className="text-slate-200 text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-slate-300 text-xs font-bold px-3 py-1.5 rounded-full">
            <ShieldCheck size={12} className="text-[#ff5470]" />
            <span>Private &amp; Secure &bull; Your Records, Your Control</span>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8 w-fit hover:opacity-80 transition-opacity">
            <img src="/images/doc-logo.png" alt="DOC Healthcare" className="w-8 h-8 object-contain" />
            <span className="font-bold text-slate-900 text-sm">DOC Healthcare Portal</span>
          </Link>

          {children}
        </motion.div>
      </div>
    </div>
  );
}
