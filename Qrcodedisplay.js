import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { format } from 'date-fns';

export default function QRCodeDisplay({ registration, onClose }) {
  if (!registration) return null;
  const { event, registrationId, student } = registration;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 animate-slide-up">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition">
          <span className="text-slate-500 text-lg leading-none">×</span>
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">✅</span>
          </div>
          <h3 className="font-display font-bold text-xl text-slate-900">Registration Confirmed!</h3>
          <p className="text-slate-500 text-sm mt-1">Present this QR code at the event</p>
        </div>

        {/* QR Code */}
        <div className="flex justify-center p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6">
          <QRCodeSVG
            value={registrationId || 'invalid'}
            size={180}
            level="H"
            includeMargin
            fgColor="#1e293b"
          />
        </div>

        {/* Event Details */}
        <div className="space-y-2 text-sm">
          <InfoRow label="Event" value={event?.title} />
          <InfoRow label="Date" value={event?.date ? format(new Date(event.date), 'MMM dd, yyyy · h:mm a') : '—'} />
          <InfoRow label="Venue" value={event?.location} />
          <InfoRow label="Registration ID" value={registrationId?.slice(-8)?.toUpperCase()} mono />
        </div>

        <button onClick={onClose} className="btn-primary w-full mt-6 text-center">Done</button>
      </div>
    </div>
  );
}

const InfoRow = ({ label, value, mono }) => (
  <div className="flex justify-between items-center py-2 border-b border-slate-50">
    <span className="text-slate-500 font-medium">{label}</span>
    <span className={`text-slate-800 font-semibold text-right max-w-[60%] truncate ${mono ? 'font-mono text-xs bg-slate-100 px-2 py-1 rounded' : ''}`}>{value || '—'}</span>
  </div>
);