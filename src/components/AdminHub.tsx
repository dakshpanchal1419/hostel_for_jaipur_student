import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  FileCheck, 
  Building2, 
  Users, 
  Utensils, 
  Lock,
  Search,
  Eye
} from 'lucide-react';
import { HostelListing } from '../types';

interface AdminHubProps {
  hostels: HostelListing[];
  onToggleVerification: (hostelId: string) => void;
}

export const AdminHub: React.FC<AdminHubProps> = ({
  hostels,
  onToggleVerification,
}) => {
  const [filter, setFilter] = useState<'all' | 'verified' | 'pending'>('all');
  const [search, setSearch] = useState('');

  const filteredHostels = hostels.filter(h => {
    if (search && !h.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'verified') return h.policeVerified;
    if (filter === 'pending') return !h.policeVerified;
    return true;
  });

  return (
    <div id="admin-moderation-hub-view" className="space-y-6">
      {/* Admin Banner */}
      <div className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">Admin Moderation & Quality Control</h1>
              <p className="text-xs text-slate-500">Audit FSSAI food hygiene licenses and verify Rajasthan Police PG registrations</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${filter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            All Properties ({hostels.length})
          </button>
          <button
            onClick={() => setFilter('verified')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${filter === 'verified' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Verified ({hostels.filter(h => h.policeVerified).length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${filter === 'pending' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Pending Audit ({hostels.filter(h => !h.policeVerified).length})
          </button>
        </div>
      </div>

      {/* Moderation Table */}
      <div className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-bold text-slate-900">Property Audit & Trust Verification</h2>
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hostel name..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-rose-500 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500 font-bold">
                <th className="p-3">Hostel Name & Zone</th>
                <th className="p-3">Category</th>
                <th className="p-3">FSSAI Mess License</th>
                <th className="p-3">Rajasthan Police Verification</th>
                <th className="p-3">Field Inspection</th>
                <th className="p-3">Audit Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredHostels.map((h) => (
                <tr key={h.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3">
                    <strong className="text-slate-900 block font-bold">{h.name}</strong>
                    <span className="text-[11px] text-rose-600 font-semibold">{h.zoneDisplayName}</span>
                  </td>

                  <td className="p-3 uppercase text-[10px] font-bold">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                      {h.category.replace('_', ' ')}
                    </span>
                  </td>

                  <td className="p-3">
                    {h.fssaiNumber ? (
                      <span className="text-emerald-700 flex items-center gap-1 font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {h.fssaiNumber}
                      </span>
                    ) : (
                      <span className="text-slate-400">Not Provided</span>
                    )}
                  </td>

                  <td className="p-3">
                    {h.policeVerified ? (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified by Thana
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 font-bold inline-flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Pending Submission
                      </span>
                    )}
                  </td>

                  <td className="p-3">
                    <span className="text-slate-700 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />
                      {h.physicallyInspected ? 'Agent Verified' : 'Scheduled'}
                    </span>
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => onToggleVerification(h.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                        h.policeVerified
                          ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                          : 'bg-emerald-600 text-white font-bold hover:bg-emerald-700'
                      }`}
                    >
                      {h.policeVerified ? 'Revoke Badge' : 'Grant Verified'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
