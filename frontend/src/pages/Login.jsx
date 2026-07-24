import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, AlertCircle, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

const Login = () => {
  const [mode, setMode] = useState('USER'); // 'USER' or 'ADMIN'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const userData = await login({ email, password, role: mode });
      setToastMessage(`Successfully logged in as ${mode}!`);

      setTimeout(() => {
        if (userData?.role === 'ADMIN' || mode === 'ADMIN') {
          navigate('/admin', { replace: true });
        } else {
          navigate(from || '/', { replace: true });
        }
      }, 500);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Toast message={toastMessage} type="success" onClose={() => setToastMessage('')} />

      <div className="w-full max-w-md space-y-8 bg-white dark:bg-slate-800/90 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-soft-lg">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-light-primary to-amber-500 dark:from-dark-primary dark:to-amber-400 flex items-center justify-center text-white dark:text-slate-900 font-bold text-2xl shadow-sm mx-auto">
            I
          </div>
          <h2 className="text-3xl font-bold font-heading text-slate-900 dark:text-slate-100">
            Welcome Back
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Select your account mode to sign in
          </p>
        </div>

        {/* Mode Segmented Controls / Tabs */}
        <div className="p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setMode('USER');
              setError('');
            }}
            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
              mode === 'USER'
                ? 'bg-white dark:bg-slate-800 text-light-primary dark:text-dark-primary shadow-sm font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
            id="tab-user-mode"
          >
            <User className="w-4 h-4" />
            User Mode
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('ADMIN');
              setError('');
            }}
            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
              mode === 'ADMIN'
                ? 'bg-white dark:bg-slate-800 text-light-secondary dark:text-dark-secondary shadow-sm font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
            id="tab-admin-mode"
          >
            <ShieldCheck className="w-4 h-4" />
            Admin Mode
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-center gap-3 text-rose-600 dark:text-rose-300 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Email Address ({mode})
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-4 w-5 h-5 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={mode === 'ADMIN' ? 'admin@domain.com' : 'name@domain.com'}
                required
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary text-sm transition-all"
                id="login-email"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-4 w-5 h-5 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary text-sm transition-all"
                id="login-password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-semibold text-white dark:text-slate-900 shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 ${
              mode === 'ADMIN'
                ? 'bg-light-secondary dark:bg-dark-secondary'
                : 'bg-light-primary dark:bg-dark-primary'
            }`}
            id="login-submit-btn"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Sign In as {mode}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Conditional Footer Links based on Mode */}
        {mode === 'USER' ? (
          <div className="text-center pt-2 text-sm text-slate-500 dark:text-slate-400">
            New here?{' '}
            <Link
              to="/register"
              className="font-semibold text-light-primary dark:text-dark-primary hover:underline"
            >
              Create Account
            </Link>
          </div>
        ) : (
          <div className="text-center pt-2 text-xs text-slate-400 dark:text-slate-500 italic">
            Administrator Portal — Public registration is strictly disabled.
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
