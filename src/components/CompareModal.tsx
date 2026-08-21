import React from 'react';
import { 
  X, 
  Layers, 
  Check, 
  Minus, 
  Star, 
  MapPin, 
  ShieldCheck, 
  Calendar, 
  Eye, 
  Trash2
} from 'lucide-react';
import { HostelListing } from '../types';

interface CompareModalProps {
  hostels: HostelListing[];
  onClose: () => void;
  onRemoveHostel: (hostelId: string) => void;
  onSelectHostel: (hostel: HostelListing) => void;
  onScheduleVisit: (hostel: HostelListing) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  hostels,
  onClose,
  onRemoveHostel,
  onSelectHostel,
  onScheduleVisit,
}) => {
  if (hostels.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div 
        id="compare-modal-container"
        className="bg-white border border-rose-100 rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Side-by-Side Hostel Comparison</h2>
              <p className="text-xs text-slate-500">Comparing {hostels.length} selected stays in Jaipur</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Comparison Table Body */}
        <div className="flex-1 overflow-x-auto p-4 sm:p-6">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="p-3 text-slate-500 font-bold w-44 min-w-[140px]">Feature / Parameter</th>
                {hostels.map((h) => (
                  <th key={h.id} className="p-3 min-w-[220px] max-w-[260px] align-top">
                    <div className="space-y-2">
                      <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
                        <img src={h.images.cover} alt={h.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <button
                          onClick={() => onRemoveHostel(h.id)}
                          className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-white/90 text-rose-600 hover:bg-white shadow-sm transition-colors"
                          title="Remove from comparison"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div>
                        <strong className="text-slate-900 font-bold block truncate">{h.name}</strong>
                        <span className="text-[11px] text-rose-600 font-semibold">{h.zoneDisplayName}</span>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="p-3 font-bold text-slate-500">Monthly Starting Rent</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3 font-black text-rose-600 text-sm">
                    ₹{Math.min(...h.rooms.map(r => r.monthlyRent)).toLocaleString('en-IN')}/mo
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-slate-500">Security Deposit</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3 font-medium text-slate-700">
                    ₹{h.pricing.securityDeposit.toLocaleString('en-IN')} ({h.pricing.lockInMonths} mos lock-in)
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-slate-500">Electricity Billing</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3">
                    {h.pricing.electricityType === 'included' 
                      ? <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">Included in Rent</span> 
                      : <span className="text-slate-700 font-medium">₹{h.pricing.electricityUnitRate}/unit (Sub-metered)</span>}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-slate-500">Mess Meals (3x)</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3">
                    {h.pricing.messIncluded 
                      ? <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">Included (Pure Veg)</span> 
                      : <span className="text-slate-700 font-medium">₹{h.pricing.messMonthlyCharge}/mo extra</span>}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-slate-500">Curfew Timings</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3 font-semibold text-slate-800">
                    {h.rules.curfewTime}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-slate-500">Proximity to Landmark</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3 text-slate-800 font-medium">
                    {h.landmarks[0]?.walkingMinutes} min walk to {h.landmarks[0]?.name}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-slate-500">Overall Rating</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3 font-bold text-slate-900">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span>{h.overallRating.toFixed(1)}</span>
                      <span className="text-slate-400 font-normal">({h.reviewCount} reviews)</span>
                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-slate-500">Actions</td>
                {hostels.map((h) => (
                  <td key={h.id} className="p-3 space-y-1.5">
                    <button
                      onClick={() => {
                        onClose();
                        onScheduleVisit(h);
                      }}
                      className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all"
                    >
                      Schedule Visit
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectHostel(h);
                      }}
                      className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
                    >
                      Full Details
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
