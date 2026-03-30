import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import EventCard from '../components/common/EventCard';
import { api } from '../utils/api';

const features = [
  { icon: '🎫', title: 'Easy Registration', desc: 'Register for events in one click. No paperwork required.' },
  { icon: '📱', title: 'QR Attendance', desc: 'Get a unique QR code. Show it at the gate for instant check-in.' },
  { icon: '📊', title: 'Track Your Events', desc: 'Your personal dashboard shows all past and upcoming registrations.' },
  { icon: '🔔', title: 'Stay Updated', desc: 'Get instant confirmation after registering for any event.' },
];

const categories = ['All', 'Tech', 'Cultural', 'Sports', 'Academic', 'Workshop'];

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getEvents({ status: 'upcoming' })
      .then(res => setEvents(res.data.events?.slice(0, 6) || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-900" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

        {/* Floating blobs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              New events added weekly
            </div>
            <h1 className="font-display font-extrabold text-white text-5xl lg:text-6xl leading-tight mb-6">
              Your Campus,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Your Events
              </span>
            </h1>
            <p className="text-primary-100 text-lg lg:text-xl leading-relaxed mb-10 max-w-lg">
              Discover exciting events, register instantly, and make the most of your college life. One platform for all campus activities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/events" className="bg-white text-primary-700 font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 text-center">
                Explore Events →
              </Link>
              <Link to="/register" className="border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 backdrop-blur-sm transition text-center">
                Create Account
              </Link>
            </div>
          </div>

          {/* Stats Card */}
          <div className="hidden lg:flex flex-col gap-4 animate-fade-in">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {[['50+', 'Events Monthly'], ['2000+', 'Students'], ['15+', 'Categories'], ['95%', 'Satisfaction']].map(([num, label]) => (
                  <div key={label} className="text-center">
                    <div className="font-display font-black text-4xl text-white mb-1">{num}</div>
                    <div className="text-primary-200 text-sm">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 flex items-center gap-4">
              <div className="flex -space-x-3">
                {['A', 'B', 'C', 'D'].map(l => (
                  <div key={l} className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 border-2 border-white/30 flex items-center justify-center text-white text-xs font-bold">{l}</div>
                ))}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">200+ students registered today</p>
                <p className="text-primary-200 text-xs">Join your classmates!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full fill-white dark:fill-slate-900">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mb-4">Everything You Need</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">From discovery to check-in, we've made campus event participation effortless.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="group p-6 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-primary-200 dark:hover:border-primary-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 dark:bg-slate-800">
                <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition">{f.icon}</div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-display font-bold text-3xl text-slate-900 dark:text-white">Upcoming Events</h2>
              <p className="text-slate-500 mt-1">Don't miss out on what's happening on campus</p>
            </div>
            <Link to="/events" className="btn-secondary hidden sm:flex items-center gap-2">View All →</Link>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-44 bg-slate-200 dark:bg-slate-700" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                    <div className="h-3 bg-slate-100 dark:bg-slate-600 rounded w-full" />
                    <div className="h-3 bg-slate-100 dark:bg-slate-600 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map(event => <EventCard key={event._id} event={event} />)}
            </div>
          )}

          <div className="text-center mt-10 sm:hidden">
            <Link to="/events" className="btn-primary">View All Events</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="font-display font-extrabold text-white text-4xl mb-4">Ready to Get Started?</h2>
          <p className="text-primary-100 text-lg mb-8">Create your free account and start registering for events today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-primary-700 font-bold px-8 py-4 rounded-xl hover:shadow-xl transition">Sign Up Free</Link>
            <Link to="/events" className="border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition">Browse Events</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-7 h-7 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">C</span>
            </div>
            <span className="font-display font-bold text-white">CampusConnect</span>
          </div>
          <p className="text-sm">© 2024 CampusConnect. Built for students, by students.</p>
        </div>
      </footer>
    </div>
  );
}