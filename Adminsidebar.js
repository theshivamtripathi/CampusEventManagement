import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/admin', icon: '📊', label: 'Dashboard', exact: true },
  { to: '/admin/events', icon: '📅', label: 'Events' },
  { to: '/admin/students', icon: '👥', label: 'Students' },
];

export default function AdminSidebar({ mobile, onClose }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname.startsWith(path);

  const content = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center shadow">
            <span className="text-white font-bold">C</span>
          </div>
          <div>
            <p className="font-display font-bold text-white text-sm">CampusConnect</p>
            <p className="text-slate-400 text-xs">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              isActive(item.to, item.exact)
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/30'
                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-slate-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
            <p className="text-slate-400 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full text-left px-4 py-2 text-slate-400 hover:text-red-400 text-sm font-medium rounded-lg hover:bg-slate-700 transition"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );

  if (mobile) {
    return (
      <div className="fixed inset-0 z-50 lg:hidden">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <div className="absolute left-0 top-0 bottom-0 w-64 bg-slate-900 shadow-xl">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="hidden lg:flex flex-col w-64 bg-slate-900 min-h-screen fixed left-0 top-0">
      {content}
    </div>
  );
}