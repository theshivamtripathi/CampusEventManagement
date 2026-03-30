import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import Navbar from '../../components/common/Navbar';
import QRCodeDisplay from '../../components/student/QRCodeDisplay';
import { api } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReg, setSelectedReg] = useState(null);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    api.getMyRegistrations()
      .then(res => setRegistrations(res.data.registrations || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (eventId, regId) => {
    if (!window.confirm('Cancel this registration?')) return;
    setCancelling(regId);
    try {
      await api.cancelRegistration(eventId);
      setRegistrations(r => r.filter(x => x.event?._id !== eventId));
      toast.success('Registration cancelled');
    } catch {
      toast.error('Failed to cancel');
    } finally {
      setCancelling(null);
    }
  };

  const upcoming = registrations.filter(r => r.event?.date && new Date(r.event.date) >= new Date());
  const past = registrations.filter(r => r.event?.date && new Date(r.event.date) < new Date());

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />
      {selectedReg && <QRCodeDisplay registration={selectedReg} onClose={() => setSelectedReg(null)} />}

      <div className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-primary-700 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-white">Welcome back, {user?.name?.split(' ')[0]}!</h1>
                <p className="text-slate-500">{user?.department} · {user?.year} · {user?.studentId}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Total Registered', value: registrations.length, icon: '🎫', color: 'text-primary-600' },
              { label: 'Upcoming', value: upcoming.length, icon: '📅', color: 'text-orange-500' },
              { label: 'Attended', value: registrations.filter(r => r.attended).length, icon: '✅', color: 'text-green-600' },
            ].map(s => (
              <div key={s.label} className="card p-5 text-center">
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className={`font-display font-bold text-3xl ${s.color}`}>{s.value}</div>
                <div className="text-slate-500 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Upcoming */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">Upcoming Events</h2>
              <Link to="/events" className="text-primary-600 text-sm font-medium hover:underline">Browse More →</Link>
            </div>

            {loading ? (
              <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="card p-5 h-20 animate-pulse bg-slate-200 dark:bg-slate-700" />)}</div>
            ) : upcoming.length === 0 ? (
              <div className="card p-10 text-center">
                <div className="text-4xl mb-3">🎯</div>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">No upcoming events</p>
                <p className="text-slate-400 text-sm mb-4">Register for events to see them here</p>
                <Link to="/events" className="btn-primary">Explore Events</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {upcoming.map(reg => (
                  <RegistrationRow key={reg._id} reg={reg} onViewQR={() => setSelectedReg(reg)} onCancel={() => handleCancel(reg.event._id, reg._id)} cancelling={cancelling === reg._id} />
                ))}
              </div>
            )}
          </section>

          {/* Past */}
          {past.length > 0 && (
            <section>
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-5">Past Events</h2>
              <div className="space-y-3">
                {past.map(reg => <RegistrationRow key={reg._id} reg={reg} past />)}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

const RegistrationRow = ({ reg, onViewQR, onCancel, cancelling, past }) => {
  const event = reg.event;
  if (!event) return null;
  return (
    <div className={`card p-5 flex items-center gap-4 hover:shadow-md transition ${past ? 'opacity-70' : ''}`}>
      <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" onError={e => e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=100'} />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-slate-900 dark:text-white truncate">{event.title}</h3>
        <p className="text-slate-500 text-sm">{event.date ? format(new Date(event.date), 'MMM dd, yyyy · h:mm a') : ''} · {event.location}</p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {reg.attended ? (
          <span className="badge bg-green-100 text-green-700">✅ Attended</span>
        ) : past ? (
          <span className="badge bg-slate-100 text-slate-500">Not attended</span>
        ) : (
          <>
            <button onClick={onViewQR} className="btn-secondary text-sm py-1.5 px-3">📱 QR Code</button>
            <button onClick={onCancel} disabled={cancelling} className="text-red-500 hover:text-red-700 text-sm font-medium transition disabled:opacity-50">
              {cancelling ? '...' : 'Cancel'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};