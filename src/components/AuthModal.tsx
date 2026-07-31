import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    const result = mode === 'sign-up'
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (mode === 'sign-up' && !result.data.session) {
      setMessage('Check your email to confirm your account, then sign in.');
      return;
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 md:p-8 shadow-2xl relative border border-white/10">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#859490] hover:text-white p-1" aria-label="Close authentication dialog">
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="text-center mb-6">
          <h2 className="font-sora text-2xl font-bold text-white mb-1">{mode === 'sign-in' ? 'Welcome Back' : 'Create your account'}</h2>
          <p className="font-mono-code text-xs text-[#bacac5] uppercase tracking-wider">{mode === 'sign-in' ? 'Sign in to continue your journey' : 'Save journeys across every device'}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block font-mono-code text-xs text-[#bacac5]">Email Address
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" className="mt-1 w-full bg-[#171c25] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#57f1db]/50" placeholder="wanderer@example.com" />
          </label>
          <label className="block font-mono-code text-xs text-[#bacac5]">Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'} className="mt-1 w-full bg-[#171c25] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#57f1db]/50" placeholder="At least 6 characters" />
          </label>
          {message && <p className="text-sm text-[#57f1db]">{message}</p>}
          <button type="submit" disabled={loading} className="w-full horizon-gradient-bg text-black font-sora font-bold py-3.5 rounded-xl text-sm shadow-lg disabled:opacity-60">
            {loading ? 'Please wait…' : mode === 'sign-in' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        <button onClick={() => { setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in'); setMessage(''); }} className="w-full mt-5 text-sm text-[#bacac5] hover:text-[#57f1db]">
          {mode === 'sign-in' ? 'New to VoyaAI? Create an account' : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  );
};
