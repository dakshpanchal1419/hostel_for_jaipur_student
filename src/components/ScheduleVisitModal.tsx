import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Phone, 
  MessageSquare, 
  QrCode, 
  Share2, 
  Building2,
  Sparkles,
  User
} from 'lucide-react';
import { HostelListing, VisitBooking } from '../types';

interface ScheduleVisitModalProps {
  hostel: HostelListing | null;
  onClose: () => void;
  onConfirmBooking: (booking: VisitBooking) => void;
}

export const ScheduleVisitModal: React.FC<ScheduleVisitModalProps> = ({
  hostel,
  onClose,
  onConfirmBooking,
}) => {
  if (!hostel) return null;

  const [visitDate, setVisitDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('11:00 AM - 01:00 PM (Morning Slot)');
  const [seekerName, setSeekerName] = useState('Aarav Sharma');
  const [seekerPhone, setSeekerPhone] = useState('+91 98290 55123');
  const [targetBatch, setTargetBatch] = useState('IIT-JEE 2026 (Allen Sangyan)');
  const [notes, setNotes] = useState('Visiting with parents for room inspection and mess food tasting.');
  const [confirmedBooking, setConfirmedBooking] = useState<VisitBooking | null>(null);

  const handleGeneratePass = (e: React.FormEvent) => {
    e.preventDefault();
    const token = `JPR-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking: VisitBooking = {
      id: `visit-${Date.now()}`,
      hostelId: hostel.id,
      hostelName: hostel.name,
      hostelAddress: hostel.address,
      hostelImage: hostel.images.cover,
      seekerName,
      seekerPhone,
      seekerEmail: 'student@example.com',
      targetCategory: hostel.category,
      visitDate,
      visitTimeSlot: timeSlot,
      status: 'confirmed',
      tokenNumber: token,
      createdAt: new Date().toISOString(),
      notes,
    };
    setConfirmedBooking(newBooking);
    onConfirmBooking(newBooking);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div 
        id="schedule-visit-modal-container"
        className="bg-white border border-rose-100 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-sm">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Schedule Physical Visit</h2>
              <p className="text-xs text-slate-500">{hostel.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-4 text-slate-700 text-xs">
          {!confirmedBooking ? (
            <form onSubmit={handleGeneratePass} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 text-xs flex items-center gap-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Zero Brokerage: Direct appointment booked with resident manager/warden.</span>
              </div>

              {/* Date & Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Visit Date</label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Preferred Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
                  >
                    <option>09:00 AM - 11:00 AM (Morning Slot)</option>
                    <option>11:00 AM - 01:00 PM (Morning Slot)</option>
                    <option>02:00 PM - 04:00 PM (Afternoon Slot)</option>
                    <option>04:00 PM - 06:30 PM (Evening Slot)</option>
                    <option>07:00 PM - 08:30 PM (Post-Coaching)</option>
                  </select>
                </div>
              </div>

              {/* Seeker Contact Details */}
              <div className="space-y-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Seeker Full Name</label>
                  <input
                    type="text"
                    required
                    value={seekerName}
                    onChange={(e) => setSeekerName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Mobile / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      value={seekerPhone}
                      onChange={(e) => setSeekerPhone(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Target Coaching / Purpose</label>
                    <input
                      type="text"
                      value={targetBatch}
                      onChange={(e) => setTargetBatch(e.target.value)}
                      placeholder="e.g. Allen Sangyan / Tourist / PW"
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Visit Notes or Room Preference</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Prefer single AC room, visiting with parents..."
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Verified Visit Pass & Token</span>
              </button>
            </form>
          ) : (
            /* Confirmed Pass Display */
            <div className="space-y-4 text-center">
              <div className="p-5 rounded-2xl bg-slate-50 border-2 border-dashed border-rose-300 space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-center gap-1.5 text-emerald-700 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Physical Visit Pass Confirmed</span>
                </div>

                <div className="my-2 p-3 bg-white rounded-2xl border border-slate-200 inline-block shadow-sm">
                  <QrCode className="w-24 h-24 text-rose-600 mx-auto" />
                  <span className="text-[11px] font-mono font-bold text-slate-800 mt-1 block">
                    TOKEN: {confirmedBooking.tokenNumber}
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <h3 className="font-bold text-slate-900 text-sm">{hostel.name}</h3>
                  <p className="text-slate-500">{hostel.address}</p>
                  <p className="text-rose-700 font-bold pt-1">
                    Slot: {confirmedBooking.visitDate} • {confirmedBooking.visitTimeSlot}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                  Manager: <strong className="text-slate-800">{hostel.owner.name}</strong> ({hostel.owner.phone})
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={`https://wa.me/${hostel.owner.whatsapp.replace(/\D/g, '')}?text=Hello%20${encodeURIComponent(hostel.owner.name)},%20I%20have%20booked%20a%20visit%20pass%20(${confirmedBooking.tokenNumber})%20for%20${encodeURIComponent(hostel.name)}%20on%20${confirmedBooking.visitDate}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Notify via WhatsApp</span>
                </a>
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
