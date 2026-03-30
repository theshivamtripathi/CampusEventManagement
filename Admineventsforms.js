import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['tech', 'cultural', 'sports', 'academic', 'workshop', 'other'];

const toDatetimeLocal = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
};

export default function AdminEventForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    title: '', description: '', category: 'tech', date: '', endDate: '',
    location: '', venue: '', image: '', organizer: '', capacity: 100, tags: '', status: 'upcoming',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      api.getEvent(id)
        .then(res => {
          const e = res.data.event;
          setForm({
            title: e.title || '', description: e.description || '', category: e.category || 'tech',
            date: toDatetimeLocal(e.date), endDate: toDatetimeLocal(e.endDate),
            location: e.location || '', venue: e.venue || '', image: e.image || '',
            organizer: e.organizer || '', capacity: e.capacity || 100,
            tags: e.tags?.join(', ') || '', status: e.status || 'upcoming',
          });
        })
        .catch(() => navigate('/admin/events'))
        .finally(() => setFetching(false));
    }
  }, [id]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        capacity: Number(form.capacity),
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      };
      if (isEdit) await api.updateEvent(id, payload);
      else await api.createEvent(payload);
      toast.success(`Event ${isEdit ? 'updated' : 'created'}!`);
      navigate('/admin/events');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save event');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <AdminLayout title="Loading..."><div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" /></div></AdminLayout>;

  return (
    <AdminLayout title={isEdit ? 'Edit Event' : 'Create New Event'}>
      <form onSubmit={handleSubmit} className="max-w-3xl">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-8 space-y-6">
          {/* Basic Info */}
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-700">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Event Title *</label>
                <input className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="Annual Tech Symposium 2024" value={form.title} onChange={e => set('title', e.target.value)} required />
              </div>
              <div>
                <label className="label">Description *</label>
                <textarea className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white resize-none" rows={4} placeholder="Describe the event..." value={form.description} onChange={e => set('description', e.target.value)} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Category *</label>
                  <select className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" value={form.category} onChange={e => set('category', e.target.value)}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Status</label>
                  <select className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" value={form.status} onChange={e => set('status', e.target.value)}>
                    {['upcoming', 'ongoing', 'completed', 'cancelled'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Date & Location */}
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-700">Date & Location</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Start Date & Time *</label>
                <input type="datetime-local" className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" value={form.date} onChange={e => set('date', e.target.value)} required />
              </div>
              <div>
                <label className="label">End Date & Time</label>
                <input type="datetime-local" className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" value={form.endDate} onChange={e => set('endDate', e.target.value)} />
              </div>
              <div>
                <label className="label">Location / Building *</label>
                <input className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="Main Auditorium" value={form.location} onChange={e => set('location', e.target.value)} required />
              </div>
              <div>
                <label className="label">Venue Details</label>
                <input className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="Engineering Block A" value={form.venue} onChange={e => set('venue', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Additional */}
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-700">Additional Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Organizer</label>
                  <input className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="Computer Science Dept." value={form.organizer} onChange={e => set('organizer', e.target.value)} />
                </div>
                <div>
                  <label className="label">Capacity *</label>
                  <input type="number" min="1" className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" value={form.capacity} onChange={e => set('capacity', e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="label">Image URL</label>
                <input type="url" className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="https://images.unsplash.com/..." value={form.image} onChange={e => set('image', e.target.value)} />
              </div>
              <div>
                <label className="label">Tags <span className="text-slate-400 font-normal">(comma separated)</span></label>
                <input className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="AI, Networking, Workshop" value={form.tags} onChange={e => set('tags', e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button type="submit" disabled={loading} className="btn-primary px-8 py-3 disabled:opacity-60">
            {loading ? 'Saving...' : isEdit ? 'Update Event' : 'Create Event'}
          </button>
          <button type="button" onClick={() => navigate('/admin/events')} className="btn-secondary px-8 py-3">
            Cancel
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}