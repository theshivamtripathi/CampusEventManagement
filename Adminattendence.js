import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { format } from 'date-fns';
import AdminLayout from '../../components/admin/AdminLayout';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

export default function AdminAttendance() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qrInput, setQrInput] = useState('');
  const [marking, setMarking] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([
      api.getEvent(eventId),
      api.getEventRegistrations(eventId),
    ]).then(([evRes, regRes]) => {
      setEvent(evRes.data.event);
      setRegistrations(regRes.data.registrations || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, [eventId]);

  const handleMarkAttendance = async (registrationId) => {
    setMarking(true);
    try {
      await api.markAttendance(registrationId);
      setRegistrations(regs => regs.map(r =>
        r.registrationId === registrationId ? { ...r, attended: true, attendedAt: new Date() } : r
      ));
      toast.success('✅ Attendance marked!');
      setQrInput('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error marking attendance');
    } finally {
      setMarking(false);
    }
  };

  const handleQRSubmit = (e) => {
    e.preventDefault();
    if (!qrInput.trim()) return;
    // Try to parse as JSON (from QR code)
    let regId = qrInput.trim();
    try {
      const parsed = JSON.parse(regId);
      regId = parsed.registrationId || regId;
    } catch {}
    handleMarkAttendance(regId);
  };

  const filtered = registrations.filter(r =>
    r.student?.name?.toLowerCase().includes(search.toLowerCase()) ||
    r.student?.studentId?.toLowerCase().includes(search.toLowerCase()) ||
    r.registrationId?.includes(search)
  );

  const attended = registrations.filter(r => r.attended).length;

  if (loading) return <AdminLayout title="Attendance"><div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" /></div></AdminLayout>;

  return (
    <AdminLayout title={`Attendance: ${event?.title || ''}`}>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Registered" value={registrations.length} icon="🎫" color="text-primary-600" />
        <StatCard label="Attended" value={attended} icon="✅" color="text-green-600" />
        <StatCard label="Absent" value={registrations.length - attended} icon="❌" color="text-red-500" />
      </div>

      {/* Attendance Rate Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 mb-6 shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Attendance Rate</span>
          <span className="font-bold text-slate-900 dark:text-white">{registrations.length > 0 ? Math.round((attended / registrations.length) * 100) : 0}%</span>
        </div>
        <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary-500 to-green-500 rounded-full transition-all duration-700"
            style={{ width: `${registrations.length > 0 ? (attended / registrations.length) * 100 : 0}%` }} />
        </div>
      </div>

      {/* QR Scanner */}
      <div className="bg-gradient-to-r from-primary-600 to-indigo-700 rounded-2xl p-6 mb-6 text-white">
        <h2 className="font-display font-bold text-lg mb-1">Mark Attendance</h2>
        <p className="text-primary-100 text-sm mb-4">Enter Registration ID or paste scanned QR data</p>
        <form onSubmit={handleQRSubmit} className="flex gap-3">
          <input
            className="flex-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur"
            placeholder="Registration ID or QR data..."
            value={qrInput}
            onChange={e => setQrInput(e.target.value)}
          />
          <button type="submit" disabled={marking || !qrInput.trim()} className="bg-white text-primary-700 font-bold px-6 py-3 rounded-xl hover:bg-primary-50 transition disabled:opacity-60">
            {marking ? '...' : 'Mark ✓'}
          </button>
        </form>
      </div>

      {/* Registrations Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700">
          <input className="input-field dark:bg-slate-700 dark:border-slate-600 dark:text-white max-w-sm" placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Student</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3 hidden md:table-cell">ID</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Status</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3 hidden lg:table-cell">Time</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {filtered.map(reg => (
              <tr key={reg._id} className={`hover:bg-slate-50 dark:hover:bg-slate-700/50 transition ${reg.attended ? 'bg-green-50/30 dark:bg-green-900/10' : ''}`}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {reg.student?.name?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white text-sm">{reg.student?.name}</p>
                      <p className="text-slate-400 text-xs">{reg.student?.department || reg.student?.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-500 text-xs font-mono hidden md:table-cell">{reg.student?.studentId || '—'}</td>
                <td className="px-4 py-4">
                  {reg.attended
                    ? <span className="badge bg-green-100 text-green-700">✅ Present</span>
                    : <span className="badge bg-slate-100 text-slate-500">⏳ Pending</span>}
                </td>
                <td className="px-4 py-4 text-slate-400 text-xs hidden lg:table-cell">
                  {reg.attendedAt ? format(new Date(reg.attendedAt), 'h:mm a') : '—'}
                </td>
                <td className="px-4 py-4">
                  {!reg.attended && (
                    <button onClick={() => handleMarkAttendance(reg.registrationId)} className="text-xs text-primary-600 hover:text-primary-800 font-semibold transition">
                      Mark Present
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="text-center text-slate-400 py-10">No registrations found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

const StatCard = ({ label, value, icon, color }) => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 text-center">
    <div className="text-2xl mb-1">{icon}</div>
    <div className={`font-display font-bold text-3xl ${color}`}>{value}</div>
    <div className="text-slate-500 text-xs mt-1">{label}</div>
  </div>
);