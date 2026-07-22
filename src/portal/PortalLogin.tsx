import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, FileText, Pill, Stethoscope } from 'lucide-react';
import { useAuth } from '../lib/AuthProvider';
import PortalAuthLayout from './PortalAuthLayout';
import PortalInput from './components/PortalInput';

const features = [
  { icon: Stethoscope, label: 'View your medical records & visit history' },
  { icon: FileText, label: 'Download lab results, reports & documents' },
  { icon: Pill, label: 'Track prescriptions and your assigned doctor' },
];

export default function PortalLogin() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const { error } = await signIn(email, password);
    setSubmitting(false);
    if (error) {
      setError(error);
      return;
    }
    navigate('/portal');
  }

  return (
    <PortalAuthLayout
      eyebrow="Patient Portal"
      title={<>Your Health,<br /><span className="text-[#ff5470]">One Login Away</span></>}
      subtitle="Sign in to view your records, download documents, and stay connected with your DOC Healthcare care team."
      features={features}
    >
      <div className="space-y-1 mb-7">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Welcome back</h2>
        <p className="text-sm text-slate-400">Sign in to your patient account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</div>
        )}

        <PortalInput icon={Mail} type="email" required placeholder="Email address" value={email} onChange={setEmail} />
        <PortalInput icon={Lock} isPassword required placeholder="Password" value={password} onChange={setPassword} />

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 bg-[#D6001C] hover:bg-[#b91c1c] text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm shadow-[#D6001C]/20"
        >
          {submitting ? (
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <LogIn size={16} />
          )}
          {submitting ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500 mt-6">
        New patient?{' '}
        <Link to="/portal/register" className="font-bold text-[#D6001C] hover:underline">
          Create an account
        </Link>
      </p>

      <p className="text-center text-xs text-slate-400 mt-8">
        DOC Healthcare &bull; Teshie, Accra, Ghana
      </p>
    </PortalAuthLayout>
  );
}
