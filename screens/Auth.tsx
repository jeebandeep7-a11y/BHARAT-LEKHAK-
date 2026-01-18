
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, AtSign, ArrowRight, ChevronLeft } from 'lucide-react';
import { Logo } from '../constants';

const Auth: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [penName, setPenName] = useState('');
  const [referral, setReferral] = useState('');
  const { login, signup, loading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      await login(email, password);
    } else {
      await signup({ name, penName, email });
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-lg mx-auto border-x border-slate-100 shadow-xl overflow-hidden">
      {/* Top Decoration */}
      <div className="h-64 bg-orange-50 relative flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        
        <Logo size={80} />
        <h1 className="mt-4 text-3xl font-bold font-serif text-slate-800">Bharat Lekhak</h1>
        <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-orange-600 mt-1 opacity-80">Empowering Indian Stories</p>
      </div>

      <div className="flex-1 px-8 py-10 space-y-8 bg-white rounded-t-[3rem] -mt-12 relative z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-800">{mode === 'login' ? 'Welcome Back' : 'Join the Tribe'}</h2>
          <p className="text-sm text-slate-500 font-medium">
            {mode === 'login' ? 'Please enter your credentials to continue' : 'Become a published author today'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === 'signup' && (
            <>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" required placeholder="Full Name" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm font-medium"
                  value={name} onChange={e => setName(e.target.value)}
                />
              </div>
              <div className="relative">
                <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" required placeholder="Pen Name (Unique)" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm font-medium"
                  value={penName} onChange={e => setPenName(e.target.value)}
                />
              </div>
            </>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="email" required placeholder="Email Address" 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm font-medium"
              value={email} onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="password" required placeholder="Password" 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm font-medium"
              value={password} onChange={e => setPassword(e.target.value)}
            />
          </div>

          {mode === 'signup' && (
            <div className="relative">
              <input 
                type="text" placeholder="Referral Code (Optional)" 
                className="w-full px-4 py-4 bg-orange-50/50 border border-orange-100 rounded-2xl focus:outline-none focus:border-orange-500 transition-all text-sm font-medium"
                value={referral} onChange={e => setReferral(e.target.value)}
              />
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold tracking-wide flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-200 disabled:opacity-50"
          >
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="text-center">
          <button 
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-sm font-bold text-slate-500"
          >
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <span className="text-orange-600 underline decoration-2 underline-offset-4 decoration-orange-200">
              {mode === 'login' ? 'Register' : 'Login'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
