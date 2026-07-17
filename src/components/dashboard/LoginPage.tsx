import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, KeyRound, Eye, EyeOff, AlertCircle, Sparkles, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      const result = login(username, password);
      if (!result.success) setError(result.error || 'Login failed.');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center p-4 grid-pattern relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring', damping: 20 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 glow-blue">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-heading font-extrabold">
            <span className="text-text-primary">Pixel</span>
            <span className="gradient-text">Craft</span>
          </h1>
          <p className="text-sm text-text-muted mt-1">Staff Portal</p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl bg-navy-800 border border-navy-600/50 shadow-2xl shadow-primary/5 overflow-hidden">
          <div className="p-6 border-b border-navy-600/30 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-3">
              <ShieldCheck className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-lg font-heading font-bold text-text-primary">Staff Login</h2>
            <p className="text-xs text-text-muted mt-1">Enter your credentials to access the dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setError(''); }}
                  placeholder="Enter username"
                  autoFocus
                  required
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="Enter password"
                  required
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <p className="text-sm text-red-300">{error}</p>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3.5 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white font-semibold text-sm hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Role hints */}
          <div className="px-6 pb-6">
            <div className="rounded-xl bg-navy-700/30 border border-navy-600/20 p-4">
              <p className="text-[10px] text-text-muted uppercase tracking-widest mb-3 font-semibold">Demo Credentials</p>
              <div className="space-y-2">
                {[
                  { role: 'Admin', user: 'admin', pw: 'admin123', color: 'text-primary' },
                  { role: 'Client Support', user: 'support', pw: 'support123', color: 'text-emerald-400' },
                  { role: 'Social Media', user: 'social', pw: 'social123', color: 'text-purple-400' },
                ].map((c) => (
                  <div key={c.role} className="flex items-center justify-between text-xs">
                    <span className={`font-semibold ${c.color}`}>{c.role}</span>
                    <span className="text-text-muted font-mono">{c.user} / {c.pw}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
