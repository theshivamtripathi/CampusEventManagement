import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import AdminLayout from '../../components/admin/AdminLayout';
import { api } from '../../utils/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAdminStats()
      .then(res => setStats(res.data.stats))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Students', value: stats.totalStudents, icon: '👥', color: 'bg-blue-50 text-blue-600', change: '+12%' },
    { label: 'Total Events', value: stats.totalEvents, icon: '📅', color: 'bg-purple-50 text-purple-600', change: '+3' },
    { label: 'Registrations', value: stats.totalRegistrations, icon: '🎫', color: 'bg-orange-50 text-orange-600', change: '+24%' },
    { label: 'Attendance Rate', value: `${stats.attendanceRate}%`, icon: '✅', color: 'bg-green-50 text-green-600', change: '' },
  ] : [];

  return (
    <AdminLayout title="Dashboard">
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {statCards.map(s => (
              <div key={s.label} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                <div className={`w-11 h-11 ${s.color} rounded-xl flex items-center justify-center text-xl mb-4`}>{s.icon}</div>
                <div className="font-display font-bold text-3xl text-slate-900 dark:text-white">{s.value}</div>
                <div className="text-slate-500 text-sm mt-1">{s.label}</div>
                {s.change && <div className="text-green-600 text-xs font-medium mt-1">{s.change} this month</div>}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">Upcoming Events</h2>
                <Link to="/admin/events" className="text-primary-600 text-sm font-medium hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {stats?.upcomingEvents?.length === 0 && <p className="text-slate-400 text-sm text-center py-4">No upcoming events</p>}
                {stats?.upcomingEvents?.map(event => (
                  <div key={event._id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                    <img src={event.image} alt={event.title} className="w-10 h-10 rounded-lg object-cover" onError={e => e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=60'} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-800 dark:text-white text-sm truncate">{event.title}</p>
                      <p className="text-slate-400 text-xs">{format(new Date(event.date), 'MMM dd, yyyy')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{event.registeredCount}/{event.capacity}</p>
                      <Link to={`/admin/attendance/${event._id}`} className="text-primary-600 text-xs hover:underline">Manage</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Registrations */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-5">Recent Registrations</h2>
              <div className="space-y-3">
                {stats?.recentRegistrations?.length === 0 && <p className="text-slate-400 text-sm text-center py-4">No registrations yet</p>}
                {stats?.recentRegistrations?.map(reg => (
                  <div key={reg._id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                    <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {reg.student?.name?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-800 dark:text-white text-sm">{reg.student?.name}</p>
                      <p className="text-slate-400 text-xs truncate">{reg.event?.title}</p>
                    </div>
                    <div className="text-slate-400 text-xs">
                      {reg.createdAt ? format(new Date(reg.createdAt), 'MMM dd') : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 bg-gradient-to-r from-primary-600 to-indigo-700 rounded-2xl p-6 text-white">
            <h2 className="font-display font-bold text-lg mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-3">
              <Link to="/admin/events/new" className="bg-white/20 hover:bg-white/30 backdrop-blur px-5 py-2.5 rounded-xl text-sm font-semibold transition border border-white/20">
                ➕ Create Event
              </Link>
              <Link to="/admin/events" className="bg-white/20 hover:bg-white/30 backdrop-blur px-5 py-2.5 rounded-xl text-sm font-semibold transition border border-white/20">
                📅 Manage Events
              </Link>
              <Link to="/admin/students" className="bg-white/20 hover:bg-white/30 backdrop-blur px-5 py-2.5 rounded-xl text-sm font-semibold transition border border-white/20">
                👥 View Students
              </Link>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}