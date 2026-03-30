import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import AdminLayout from '../../components/admin/AdminLayout';
import { api, CATEGORY_CONFIG } from '../../utils/api';
import toast from 'react-hot-toast';

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = () => {
    setLoading(true);
    api.getEvents()
      .then(res => setEvents(res.data.events || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await api.deleteEvent(id);
      setEvents(e => e.filter(ev => ev._id !== id));
      toast.success('Event deleted');
    } catch {
      toast.error('Failed to delete');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <AdminLayout title="Manage Events">
      <div className="flex items-center justify-between mb-6">
        <p className="text-slate-500">{events.length} events total</p>
        <Link to="/admin/events/new" className="btn-primary flex items-center gap-2">
          <span>➕</span> Create Event
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl h-20 animate-pulse" />)}</div>
      ) : events.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-16 text-center">
          <div className="text-5xl mb-4">📅</div>
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">No events yet</h3>
          <Link to="/admin/events/new" className="btn-primary mt-2 inline-block">Create First Event</Link>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700">
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-6 py-3">Event</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3 hidden md:table-cell">Date</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Category</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3 hidden md:table-cell">Registrations</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {events.map(event => {
                const cat = CATEGORY_CONFIG[event.category] || CATEGORY_CONFIG.other;
                return (
                  <tr key={event._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={event.image} alt={event.title} className="w-10 h-10 rounded-xl object-cover" onError={e => e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=60'} />
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white text-sm">{event.title}</p>
                          <p className="text-slate-400 text-xs">{event.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-slate-500 text-sm hidden md:table-cell">
                      {format(new Date(event.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <span className={`badge ${cat.color} text-xs`}>{cat.emoji} {cat.label}</span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-100 dark:bg-slate-600 rounded-full overflow-hidden">
                          <div className="h-full bg-primary-500 rounded-full" style={{ width: `${Math.min(100, (event.registeredCount / event.capacity) * 100)}%` }} />
                        </div>
                        <span className="text-sm text-slate-600 dark:text-slate-300">{event.registeredCount}/{event.capacity}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Link to={`/admin/attendance/${event._id}`} className="text-xs text-slate-500 hover:text-primary-600 font-medium transition">Attend.</Link>
                        <Link to={`/admin/events/edit/${event._id}`} className="text-xs text-primary-600 hover:text-primary-800 font-medium transition">Edit</Link>
                        <button onClick={() => handleDelete(event._id, event.title)} disabled={deleting === event._id} className="text-xs text-red-500 hover:text-red-700 font-medium transition disabled:opacity-50">
                          {deleting === event._id ? '...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}