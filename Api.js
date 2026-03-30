import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || '/api';

export const api = {
  // Events
  getEvents: (params) => axios.get(`${BASE}/events`, { params }),
  getEvent: (id) => axios.get(`${BASE}/events/${id}`),
  createEvent: (data) => axios.post(`${BASE}/events`, data),
  updateEvent: (id, data) => axios.put(`${BASE}/events/${id}`, data),
  deleteEvent: (id) => axios.delete(`${BASE}/events/${id}`),

  // Registrations
  registerEvent: (eventId) => axios.post(`${BASE}/registrations/${eventId}`),
  getMyRegistrations: () => axios.get(`${BASE}/registrations/my/all`),
  getEventRegistrations: (eventId) => axios.get(`${BASE}/registrations/event/${eventId}`),
  markAttendance: (regId) => axios.post(`${BASE}/registrations/attend/${regId}`),
  cancelRegistration: (eventId) => axios.delete(`${BASE}/registrations/${eventId}`),

  // Admin
  getAdminStats: () => axios.get(`${BASE}/admin/stats`),
  getUsers: () => axios.get(`${BASE}/admin/users`),
  getEventAnalytics: (eventId) => axios.get(`${BASE}/admin/analytics/${eventId}`),
};

export const CATEGORY_CONFIG = {
  tech: { label: 'Technology', color: 'bg-blue-100 text-blue-700', emoji: '💻' },
  cultural: { label: 'Cultural', color: 'bg-pink-100 text-pink-700', emoji: '🎭' },
  sports: { label: 'Sports', color: 'bg-green-100 text-green-700', emoji: '⚽' },
  academic: { label: 'Academic', color: 'bg-yellow-100 text-yellow-700', emoji: '📚' },
  workshop: { label: 'Workshop', color: 'bg-purple-100 text-purple-700', emoji: '🛠️' },
  other: { label: 'Other', color: 'bg-slate-100 text-slate-700', emoji: '📌' },
};

export const STATUS_CONFIG = {
  upcoming: { label: 'Upcoming', color: 'bg-indigo-100 text-indigo-700' },
  ongoing: { label: 'Live Now', color: 'bg-green-100 text-green-700' },
  completed: { label: 'Completed', color: 'bg-slate-100 text-slate-600' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-600' },
};