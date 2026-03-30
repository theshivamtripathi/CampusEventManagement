import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import EventCard from '../components/common/EventCard';
import { api, CATEGORY_CONFIG } from '../utils/api';

const CATS = [{ value: 'all', label: 'All Events', emoji: '🎯' }, ...Object.entries(CATEGORY_CONFIG).map(([v, c]) => ({ value: v, label: c.label, emoji: c.emoji }))];

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setLoading(true);
    api.getEvents({ category: category === 'all' ? '' : category, search: debouncedSearch })
      .then(res => setEvents(res.data.events || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, debouncedSearch]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10">
            <h1 className="font-display font-bold text-4xl text-slate-900 dark:text-white mb-2">Campus Events</h1>
            <p className="text-slate-500 text-lg">Discover and register for all upcoming campus activities</p>
          </div>

          {/* Search & Filter */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-5 mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search events, locations..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="input-field pl-12 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                />
              </div>
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 mt-4">
              {CATS.map(c => (
                <button
                  key={c.value}
                  onClick={() => setCategory(c.value)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    category === c.value
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {c.emoji} {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mb-5 text-slate-500 text-sm">
            {loading ? 'Searching...' : `${events.length} event${events.length !== 1 ? 's' : ''} found`}
          </div>

          {/* Events Grid */}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-44 bg-slate-200 dark:bg-slate-700" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                    <div className="h-3 bg-slate-100 dark:bg-slate-600 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-2">No events found</h3>
              <p className="text-slate-500">Try adjusting your search or browse all categories</p>
              <button onClick={() => { setSearch(''); setCategory('all'); }} className="btn-primary mt-6">Clear Filters</button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {events.map(event => <EventCard key={event._id} event={event} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}