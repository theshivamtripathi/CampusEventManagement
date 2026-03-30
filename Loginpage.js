import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    if (role === 'admin') setForm({ email: 'admin@campus.edu', password: 'admin123' });
    else setForm({ email: 'john@campus.edu', password: 'student123' });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-600 to-indigo-800 flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/svg%3E")` }} />
        <div className="relative text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/30">
            <span className="text-white font-display font-black text-2xl">C</span>
          </div>
          <h2 className="font-display font-black text-white text-4xl mb-4">CampusConnect</h2>
          <p className="text-primary-100 text-lg leading-relaxed max-w-sm">
            Your one-stop platform for campus events. Register, attend, and make memories.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white dark:bg-slate-900">
        <div className="w-full max-w-md animate-slide-up">
          <div className="lg:hidden text-center mb-8">
            <Link to="/" className="font-display font-bold text-2xl text-primary-600">CampusConnect</Link>
          </div>

          <h1 className="font-display font-bold text-3xl text-slate-900 dark:text-white mb-2">Welcome back</h1>
          <p className="text-slate-500 mb-8">Sign in to your account to continue</p>

          {/* Demo buttons */}
          <div className="flex gap-2 mb-6">
            <button onClick={() => fillDemo('student')} className="flex-1 text-xs border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 py-2 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition">
              👤 Demo Student
            </button>
            <button onClick={() => fillDemo('admin')} className="flex-1 text-xs border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 py-2 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition">
              🔑 Demo Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Email address</label>
              <input type="email" className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="you@campus.edu" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
            </div>
            <div>
              <label className="label">Password</label>
              <input type="password" className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-slate-500 mt-6 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 font-semibold hover:underline">Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}