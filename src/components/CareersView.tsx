import { HOSPITAL_INFO } from '../data';
import {
  Briefcase,
  HeartHandshake,
  GraduationCap,
  TrendingUp,
  Stethoscope,
  Syringe,
  Pill,
  FlaskConical,
  Radio,
  Users,
  Calculator,
  UserCog,
  Mail,
  ArrowRight,
} from 'lucide-react';

const whyJoinUs = [
  {
    icon: HeartHandshake,
    title: 'Patient-Centered Culture',
    desc: 'Work alongside teams who treat every patient with the same care they\'d want for their own family.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    desc: 'Access to our Clinical Scan Academy and ongoing hands-on training across departments.',
  },
  {
    icon: TrendingUp,
    title: 'Room to Grow',
    desc: 'A fast-growing multi-campus facility with real paths from entry-level roles into specialist and leadership positions.',
  },
];

const departments = [
  { icon: Stethoscope, label: 'Doctors & Physicians' },
  { icon: Syringe, label: 'Nurses & Midwives' },
  { icon: Pill, label: 'Pharmacists' },
  { icon: FlaskConical, label: 'Laboratory Technicians' },
  { icon: Radio, label: 'Radiology & Imaging' },
  { icon: Users, label: 'Front Desk & Reception' },
  { icon: Calculator, label: 'Accounts & Finance' },
  { icon: UserCog, label: 'HR & Administration' },
];

export default function CareersView() {
  const subject = encodeURIComponent('Job Application — DOC Healthcare');
  const body = encodeURIComponent(
    'Hello DOC Healthcare team,\n\nI would like to apply for a role in the following department: [department]\n\nPlease find my CV and cover letter attached.\n\nThank you,\n[Your name]'
  );

  return (
    <div className="font-sans py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-amber-950 uppercase tracking-widest bg-amber-400 px-3 py-1 rounded-full border border-amber-500 inline-block">
          Careers
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-905 dark:text-white tracking-tight">
          Build Your Career at DOC Healthcare
        </h2>
        <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
          We're always looking for compassionate, skilled people across clinical and administrative departments in Teshie, Accra. If that sounds like you, we'd love to hear from you.
        </p>
      </div>

      {/* Why join us */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {whyJoinUs.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-6 rounded-2.5xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Icon size={20} />
            </div>
            <h4 className="font-bold text-sm text-slate-905 dark:text-white uppercase tracking-wider">{title}</h4>
            <p className="text-xs text-amber-500 dark:text-amber-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      {/* Departments hiring */}
      <section className="bg-slate-50 dark:bg-slate-950/40 rounded-3xl p-6 md:p-10 border border-slate-100 dark:border-slate-805 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
            <Briefcase size={12} />
            Departments We Hire For
          </span>
          <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
            We accept applications on a rolling basis across the areas below — even without a specific posted vacancy, strong candidates are always welcome to apply.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {departments.map(({ icon: Icon, label }) => (
            <div key={label} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 rounded-2xl p-4 flex flex-col items-center text-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Icon size={18} />
              </div>
              <span className="text-[11px] font-bold text-slate-705 dark:text-slate-300 leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Apply CTA */}
      <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 rounded-3xl p-6 md:p-10 text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto">
          <Mail className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-950 dark:text-white">Ready to Apply?</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
          Send your CV and a short cover letter telling us which department you're interested in. Our HR team reviews every application.
        </p>
        <a
          href={`mailto:${HOSPITAL_INFO.email}?subject=${subject}&body=${body}`}
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors"
        >
          <span>Email Your Application</span>
          <ArrowRight size={14} />
        </a>
        <p className="text-[11px] text-slate-400">{HOSPITAL_INFO.email}</p>
      </section>

    </div>
  );
}
