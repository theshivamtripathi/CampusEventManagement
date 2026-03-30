import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import Navbar from '../components/common/Navbar';
import QRCodeDisplay from '../components/student/QRCodeDisplay';
import { api, CATEGORY_CONFIG } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [registration, setRegistration] = useState(null);
  const [showQR, setShowQR] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);

  useEffect(() => {
    api.getEvent(id)
      .then(res => setEvent(res.data.event))
      .catch(() => navigate('/events'))
      .finally(() => setLoading(false));

    if (user) {
      api.getMyRegistrations()
        .then(res => {
          const found = res.data.registrations?.find(r => r.event?._id === id);
          if (found) { setAlreadyRegistered(true); setRegistration(found); }
        })
        .catch(() => {});
    }
  }, [id, user]);

  const handleRegister = async () => {
    if (!user) { navigate('/login'); return; }
    setRegistering(true);
    try {
      const res = await api.registerEvent(id);
      setRegistration(res.data.registration);
      setAlreadyRegistered(true);
      setShowQR(true);
      toast.success('Successfully registered! 🎉');
      setEvent(e => e ? { ...e, registeredCount: e.registeredCount + 1 } : e);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );

  if (!event) return null;

  const cat = CATEGORY_CONFIG[event.category] || CATEGORY_CONFIG.other;
  const spotsLeft = event.capacity - event.registeredCount;
  const isFull = spotsLeft <= 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />
      {showQR && registration && <QRCodeDisplay registration={registration} onClose={() => setShowQR(false)} />}

      {/* Hero Image */}
      <div className="relative h-72 md:h-96 w-full pt-16">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" onError={e => e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <span className={`badge ${cat.color} text-sm font-semibold mb-2`}>{cat.emoji} {cat.label}</span>
          <h1 className="font-display font-extrabold text-white text-3xl md:text-4xl max-w-2xl leading-tight">{event.title}</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            <div className="card p-7">
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">About This Event</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">{event.description}</p>

              {event.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6">
                  {event.tags.map(tag => (
                    <span key={tag} className="badge bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 text-xs"># {tag}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Organizer */}
            {event.organizer && (
              <div className="card p-7">
                <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">Organized By</h2>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-600 font-bold">
                    {event.organizer[0]}
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{event.organizer}</span>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Register Card */}
            <div className="card p-6 sticky top-24">
              <div className="space-y-4 mb-6">
                <InfoItem icon="📅" label="Date & Time" value={format(new Date(event.date), 'EEEE, MMMM dd, yyyy')} sub={format(new Date(event.date), 'h:mm a') + (event.endDate ? ` – ${format(new Date(event.endDate), 'h:mm a')}` : '')} />
                <InfoItem icon="📍" label="Location" value={event.location} sub={event.venue} />
                <InfoItem icon="👥" label="Capacity" value={`${event.registeredCount} / ${event.capacity} registered`} sub={isFull ? '⚠️ Event is full' : `${spotsLeft} spots remaining`} subColor={isFull ? 'text-red-500' : 'text-green-600'} />
              </div>

              {/* Capacity bar */}
              <div className="mb-6">
                <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${isFull ? 'bg-red-500' : 'bg-primary-500'}`} style={{ width: `${Math.min(100, (event.registeredCount / event.capacity) * 100)}%` }} />
                </div>
              </div>

              {alreadyRegistered ? (
                <div className="space-y-3">
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 text-center">
                    <p className="text-green-700 dark:text-green-400 font-semibold text-sm">✅ You're registered!</p>
                  </div>
                  {registration && (
                    <button onClick={() => setShowQR(true)} className="btn-secondary w-full text-center">
                      📱 View QR Code
                    </button>
                  )}
                </div>
              ) : (
                <button onClick={handleRegister} disabled={isFull || registering} className="btn-primary w-full py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed">
                  {registering ? 'Registering...' : isFull ? 'Event Full' : user ? 'Register Now →' : 'Login to Register'}
                </button>
              )}

              {!user && (
                <p className="text-center text-slate-400 text-xs mt-3">
                  <Link to="/login" className="text-primary-600 font-medium">Login</Link> or <Link to="/register" className="text-primary-600 font-medium">Sign up</Link> to register
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const InfoItem = ({ icon, label, value, sub, subColor = 'text-slate-400' }) => (
  <div className="flex gap-3">
    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-700 rounded-xl flex items-center justify-center text-lg flex-shrink-0">{icon}</div>
    <div>
      <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">{label}</p>
      <p className="font-semibold text-slate-900 dark:text-white text-sm">{value}</p>
      {sub && <p className={`text-xs mt-0.5 ${subColor}`}>{sub}</p>}
    </div>
  </div>
);