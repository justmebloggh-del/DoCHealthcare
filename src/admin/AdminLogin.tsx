import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Shield, Eye, EyeOff, Activity, Users, Newspaper, ClipboardList } from 'lucide-react';
import { useAuth } from '../lib/AuthProvider';

const DEMO_EMAIL = 'admin@dochealthcare.com';
const DEMO_PASSWORD = 'DOCAdmin2024';

interface AdminLoginProps {
  onDemoSuccess?: () => void;
}

export default function AdminLogin({ onDemoSuccess }: AdminLoginProps) {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      onDemoSuccess?.();
      navigate('/admin');
      return;
    }

    const { error } = await signIn(email, password);
    setSubmitting(false);
    if (error) {
      setError(error);
      return;
    }
    navigate('/admin');
  }

  function fillDemo() {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0f172a] flex-col justify-between p-12 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="absolute border border-white rounded-full" style={{ width: (i + 1) * 120, height: (i + 1) * 120, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          ))}
        </div>

        {/* Logo */}
        <Link to="/" title="Go to homepage" className="relative z-10 flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src="/images/doc-logo.png" alt="DOC Healthcare" className="w-10 h-10 object-contain" />
          <div>
            <p className="text-white font-bold text-sm leading-none">DOC Healthcare</p>
            <p className="text-gray-400 text-[11px] tracking-widest uppercase mt-0.5">Admin Portal</p>
          </div>
        </Link>

        {/* Main copy */}
        <div className="relative z-10 space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight">
              Hospital Management<br />
              <span className="text-[#D6001C]">Command Centre</span>
            </h1>
            <p className="text-gray-400 mt-4 leading-relaxed text-sm">
              Manage patients, staff, appointments, news, and clinical operations from one unified dashboard.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Users, label: 'Staff Management' },
              { icon: Activity, label: 'Live Analytics' },
              { icon: Newspaper, label: 'Content CMS' },
              { icon: ClipboardList, label: 'Pre-Registration' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5">
                <Icon size={16} className="text-[#D6001C] shrink-0" />
                <span className="text-gray-300 text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#D6001C]/10 border border-[#D6001C]/20 text-[#D6001C] text-xs font-bold px-3 py-1.5 rounded-full">
            <Shield size={12} />
            <span>RBAC · Encrypted · Audit-Logged</span>
          </div>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          {/* Mobile logo */}
          <Link to="/" title="Go to homepage" className="lg:hidden flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
            <img src="/images/doc-logo.png" alt="DOC Healthcare" className="w-8 h-8 object-contain" />
            <span className="font-bold text-gray-900 text-sm">DOC Healthcare Admin</span>
          </Link>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">Sign in to your account</h2>
            <p className="text-sm text-gray-500 mt-1">Authorised staff only</p>
          </div>

          {/* Demo credentials box */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
            <p className="text-xs font-bold text-amber-800 uppercase tracking-wider">Demo Access</p>
            <div className="grid grid-cols-2 gap-2 text-xs text-amber-700">
              <div><span className="font-medium">Email: </span><span className="font-mono">{DEMO_EMAIL}</span></div>
              <div><span className="font-medium">Password: </span><span className="font-mono">{DEMO_PASSWORD}</span></div>
            </div>
            <button type="button" onClick={fillDemo} className="text-xs font-bold text-amber-800 underline underline-offset-2 hover:text-amber-900">
              Auto-fill demo credentials →
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Email address</label>
              <input
                type="email"
                required
                placeholder="staff@dochealthcare.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D6001C]/30 focus:border-[#D6001C] bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 pr-10 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D6001C]/30 focus:border-[#D6001C] bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-[#D6001C] hover:bg-[#b91c1c] text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm"
            >
              {submitting ? (
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <LogIn size={16} />
              )}
              {submitting ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400">
            DOC Healthcare Portal &bull; Teshie, Accra, Ghana
          </p>
        </div>
      </div>
    </div>
  );
}
