import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout({ children, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-800">
      <AdminSidebar />
      {sidebarOpen && <AdminSidebar mobile onClose={() => setSidebarOpen(false)} />}

      <div className="lg:ml-64">
        {/* Top bar */}
        <div className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="font-display font-bold text-xl text-slate-900 dark:text-white">{title}</h1>
        </div>

        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}