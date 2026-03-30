import React from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { CATEGORY_CONFIG } from '../../utils/api';

const CalIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const UsersIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

export default function EventCard({ event, compact = false }) {
  const cat = CATEGORY_CONFIG[event.category] || CATEGORY_CONFIG.other;
  const spotsLeft = event.capacity - event.registeredCount;
  const isFull = spotsLeft <= 0;

  return (
    <Link to={`/events/${event._id}`} className="group block">
      <div className="card hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className={`badge ${cat.color} font-medium`}>{cat.emoji} {cat.label}</span>
          </div>
          {isFull && (
            <div className="absolute top-3 right-3">
              <span className="badge bg-red-100 text-red-600 font-medium">Full</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg leading-snug group-hover:text-primary-600 transition line-clamp-2">
            {event.title}
          </h3>

          {!compact && (
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 line-clamp-2 flex-1">
              {event.description}
            </p>
          )}

          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
              <CalIcon />
              <span>{format(new Date(event.date), 'MMM dd, yyyy · h:mm a')}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
              <LocationIcon />
              <span className="truncate">{event.location}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm">
              <UsersIcon />
              <span className={isFull ? 'text-red-500 font-medium' : ''}>
                {isFull ? 'Full' : `${spotsLeft} spots left`}
              </span>
            </div>
            <span className="text-primary-600 font-semibold text-sm group-hover:underline">View Details →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}