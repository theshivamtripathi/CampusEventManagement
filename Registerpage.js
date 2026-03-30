import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const DEPARTMENTS = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Business Administration', 'Arts & Humanities', 'Sciences', 'Law', 'Medicine', 'Other'];
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate'];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', studentId: '', department: '', year: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created successfully! 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex w-2/5 bg-gradient-to-br from-indigo-700 to-primary-600 flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-white/5 rounded-full" />
        <div className="relative text-center">
          <div className="text-6xl mb-6 animate-float">🎓</div>
          <h2 className="font-display font-black text-white text-3xl mb-3">Join CampusConnect</h2>
          <p className="text-primary-100 text-base leading-relaxed">
            Create your student profile and start discovering amazing campus events today.
          </p>
          <div className="mt-8 space-y-3">
            {['Register for any event instantly', 'Get QR code for attendance', 'Track your event history'].map(item => (
              <div key={item} className="flex items-center gap-3 text-left">
                <div className="w-5 h-5 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-primary-100 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-white dark:bg-slate-900 overflow-y-auto">
        <div className="w-full max-w-lg py-8 animate-slide-up">
          <div className="lg:hidden text-center mb-6">
            <Link to="/" className="font-display font-bold text-2xl text-primary-600">CampusConnect</Link>
          </div>

          <h1 className="font-display font-bold text-3xl text-slate-900 dark:text-white mb-1">Create Account</h1>
          <p className="text-slate-500 mb-7">Fill in your details to get started</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="label">Full Name *</label>
                <input className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="John Doe" value={form.name} onChange={e => set('name', e.target.value)} required />
              </div>
              <div className="col-span-2">
                <label className="label">Email Address *</label>
                <input type="email" className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="john@campus.edu" value={form.email} onChange={e => set('email', e.target.value)} required />
              </div>
              <div>
                <label className="label">Password *</label>
                <input type="password" className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="Min 6 characters" value={form.password} onChange={e => set('password', e.target.value)} required minLength={6} />
              </div>
              <div>
                <label className="label">Student ID</label>
                <input className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="STU2024001" value={form.studentId} onChange={e => set('studentId', e.target.value)} />
              </div>
              <div>
                <label className="label">Department</label>
                <select className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" value={form.department} onChange={e => set('department', e.target.value)}>
                  <option value="">Select...</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Year of Study</label>
                <select className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" value={form.year} onChange={e => set('year', e.target.value)}>
                  <option value="">Select...</option>
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label className="label">Phone Number</label>
                <input type="tel" className="input-field dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-2 disabled:opacity-60">
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-slate-500 mt-5 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}