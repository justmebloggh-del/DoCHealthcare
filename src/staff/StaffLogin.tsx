import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';
import { useAuth } from '../lib/AuthProvider';

export default function StaffLogin() {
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
    navigate('/staff');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-5"
      >
        <div className="text-center space-y-1">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#D6001C]/10 text-[#D6001C] mb-2">
            <Stethoscope size={22} />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Staff Portal Sign In</h1>
          <p className="text-sm text-slate-500">Doctors, nurses, lab &amp; pharmacy staff</p>
        </div>

        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</div>
        )}

        <div className="space-y-3">
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D6001C]/30 focus:border-[#D6001C]"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D6001C]/30 focus:border-[#D6001C]"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2.5 bg-[#D6001C] hover:bg-red-700 text-white font-bold text-sm uppercase tracking-wider rounded-lg transition-all disabled:opacity-50"
        >
          {submitting ? 'Signing in…' : 'Sign In'}
        </button>

        <p className="text-center text-xs text-slate-400">
          Staff accounts are created by an administrator — contact your admin if you don't have credentials.
        </p>

        <p className="text-center text-sm text-slate-500">
          <Link to="/" className="font-semibold text-[#D6001C] hover:underline">
            Back to homepage
          </Link>
        </p>
      </form>
    </div>
  );
}
