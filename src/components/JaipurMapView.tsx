import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Layers, 
  Star, 
  Info, 
  ExternalLink, 
  Building2, 
  Compass, 
  Eye,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { HostelListing, JaipurZone } from '../types';
import { JAIPUR_ZONES_CONFIG } from '../data/jaipurData';

interface JaipurMapViewProps {
  hostels: HostelListing[];
  onSelectHostel: (hostel: HostelListing) => void;
  onScheduleVisit: (hostel: HostelListing) => void;
  selectedZone: string;
  onSelectZone: (zone: string) => void;
}

export const JaipurMapView: React.FC<JaipurMapViewProps> = ({
  hostels,
  onSelectHostel,
  onScheduleVisit,
  selectedZone,
  onSelectZone,
}) => {
  const [activeHostelId, setActiveHostelId] = useState<string | null>(null);
  const [activeLandmarkFilter, setActiveLandmarkFilter] = useState<string>('all');

  const selectedHostel = hostels.find(h => h.id === activeHostelId);

  // Map coordinates projection for Jaipur SVG canvas (normalized coordinates)
  // Real coordinates approx: Lat 26.78 to 26.94, Lng 75.74 to 75.84
  const minLat = 26.77;
  const maxLat = 26.95;
  const minLng = 75.73;
  const maxLng = 75.86;

  const projectCoord = (lat: number, lng: number) => {
    const x = ((lng - minLng) / (maxLng - minLng)) * 800 + 50;
    // Invert Y because SVG coordinates go top-to-bottom
    const y = ((maxLat - lat) / (maxLat - minLat)) * 500 + 40;
    return { x, y };
  };

  const KEY_LANDMARKS = [
    { name: 'Allen Sangyan (Gopalpura)', lat: 26.8624, lng: 75.7891, type: 'coaching' },
    { name: 'RHB Coaching Hub (Pratap Nagar)', lat: 26.7932, lng: 75.8234, type: 'coaching' },
    { name: 'Mansarovar Metro', lat: 26.8741, lng: 75.7689, type: 'metro' },
    { name: 'Hawa Mahal (Old City)', lat: 26.9239, lng: 75.8267, type: 'tourist' },
    { name: 'Raj Mandir Cinema (MI Road)', lat: 26.9174, lng: 75.8089, type: 'tourist' },
    { name: 'World Trade Park (Malviya Nagar)', lat: 26.8530, lng: 75.8050, type: 'mall' },
    { name: 'Jaipur Junction Railway Station', lat: 26.9196, lng: 75.7878, type: 'transit' },
  ];

  return (
    <div id="jaipur-interactive-map-view" className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 shadow-sm space-y-4">
      {/* Map Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-rose-500" />
            Jaipur Micro-Hub Interactive Geo Explorer
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real walking radius from Gopalpura Bypass, RHB Coaching Hub & Walled City
          </p>
        </div>

        {/* Zone Selector Quick Filter */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => onSelectZone('all')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
              selectedZone === 'all'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Jaipur
          </button>
          {JAIPUR_ZONES_CONFIG.slice(0, 5).map((z) => (
            <button
              key={z.id}
              onClick={() => onSelectZone(z.id)}
              className={`px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedZone === z.id
                  ? 'bg-rose-600 text-white font-bold shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {z.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas & Map Stage */}
      <div className="relative aspect-[16/9] sm:aspect-[2/1] rounded-2xl bg-[#FFF6F6] border border-rose-100 overflow-hidden shadow-inner flex items-center justify-center">
        {/* Background Grid & Road Network Simulation */}
        <svg className="w-full h-full" viewBox="0 0 900 580" fill="none">
          {/* Subtle Grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFE2E2" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="900" height="580" fill="url(#grid)" />

          {/* Major Jaipur Arterials (Gopalpura Bypass, Tonk Road, JLN Marg, MI Road, Ring Road) */}
          <path d="M 100 480 Q 400 450 850 490" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="4 2" />
          <text x="700" y="475" fill="#64748B" fontSize="10" fontWeight="bold">PRATAP NAGAR / RING ROAD</text>

          <path d="M 120 320 Q 450 310 820 340" stroke="#E11D48" strokeWidth="4" opacity="0.4" />
          <text x="150" y="310" fill="#E11D48" fontSize="11" fontWeight="bold">GOPALPURA BYPASS (COACHING HUB)</text>

          <path d="M 460 50 L 460 530" stroke="#CBD5E1" strokeWidth="5" />
          <text x="470" y="240" fill="#64748B" fontSize="10" fontWeight="bold">TONK ROAD</text>

          <path d="M 580 80 L 580 500" stroke="#CBD5E1" strokeWidth="4" />
          <text x="590" y="270" fill="#64748B" fontSize="10" fontWeight="bold">JLN MARG (MNIT / WTP)</text>

          <path d="M 250 140 Q 550 130 800 150" stroke="#F97316" strokeWidth="4" opacity="0.4" />
          <text x="620" y="135" fill="#EA580C" fontSize="11" fontWeight="bold">MI ROAD & OLD WALLED CITY</text>

          {/* Jaipur Metro Line (Orange Line) */}
          <path d="M 180 290 Q 300 240 450 180 L 750 130" stroke="#0284C7" strokeWidth="3" strokeDasharray="6 4" />
          <text x="210" y="255" fill="#0284C7" fontSize="9" fontWeight="bold">JAIPUR METRO (Mansarovar - Badi Chaupar)</text>

          {/* Render Key Landmark Markers on Map */}
          {KEY_LANDMARKS.map((lm, idx) => {
            const pos = projectCoord(lm.lat, lm.lng);
            return (
              <g key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
                <circle r="6" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
                <circle r="2.5" fill="#E11D48" />
                <text x="10" y="4" fill="#334155" fontSize="10" fontWeight="bold">
                  {lm.name}
                </text>
              </g>
            );
          })}

          {/* Render Hostels as Interactive Pulse Pins */}
          {hostels.map((h) => {
            const pos = projectCoord(h.coordinates.lat, h.coordinates.lng);
            const isSelected = activeHostelId === h.id;
            const pinColor = h.category === 'student_pg' ? '#E11D48' : h.category === 'backpacker_hostel' ? '#EA580C' : '#2563EB';

            return (
              <g 
                key={h.id} 
                transform={`translate(${pos.x}, ${pos.y})`}
                className="cursor-pointer transition-all duration-300"
                onClick={() => setActiveHostelId(h.id)}
              >
                {/* Pulse Ring */}
                <circle 
                  r={isSelected ? "18" : "12"} 
                  fill={pinColor} 
                  opacity={isSelected ? "0.4" : "0.2"} 
                  className="animate-ping" 
                  style={{ animationDuration: '3s' }} 
                />
                {/* Main Pin */}
                <circle 
                  r={isSelected ? "10" : "8"} 
                  fill={pinColor} 
                  stroke="#ffffff" 
                  strokeWidth="2" 
                />
                {/* Price Tag Pill */}
                <rect 
                  x="12" 
                  y="-12" 
                  width="74" 
                  height="22" 
                  rx="7" 
                  fill="#ffffff" 
                  stroke={pinColor} 
                  strokeWidth="1.5" 
                  className="shadow-md"
                />
                <text 
                  x="49" 
                  y="3" 
                  fill="#0F172A" 
                  fontSize="10" 
                  fontWeight="bold" 
                  textAnchor="middle"
                >
                  ₹{Math.min(...h.rooms.map(r => r.monthlyRent)).toLocaleString('en-IN')}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend on Bottom Left */}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-rose-100 text-[10px] space-y-1.5 shadow-md">
          <span className="text-slate-400 font-bold block uppercase tracking-wider">Map Legend</span>
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
            <span>Student PG (Allen/PW Hubs)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
            <span>Backpacker Hostel (Old City)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span>Co-Living (C-Scheme)</span>
          </div>
        </div>

        {/* Selected Hostel Preview Card on Bottom Right */}
        {selectedHostel && (
          <div className="absolute bottom-3 right-3 max-w-xs sm:max-w-sm bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-rose-200 shadow-xl space-y-2 animate-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-start justify-between gap-2">
              <div>
                <strong className="text-xs sm:text-sm text-slate-900 block font-bold truncate">
                  {selectedHostel.name}
                </strong>
                <span className="text-[11px] text-rose-600 font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-rose-500" /> {selectedHostel.landmarks[0]?.walkingMinutes} min walk to {selectedHostel.landmarks[0]?.name}
                </span>
              </div>
              <button
                onClick={() => setActiveHostelId(null)}
                className="text-slate-400 hover:text-slate-700 text-xs px-1"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
              <span className="text-rose-600 font-black text-sm">
                ₹{Math.min(...selectedHostel.rooms.map(r => r.monthlyRent)).toLocaleString('en-IN')}<span className="text-[10px] text-slate-400 font-normal">/mo</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onScheduleVisit(selectedHostel)}
                  className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold flex items-center gap-1 transition-colors"
                >
                  <Calendar className="w-3 h-3 text-rose-500" /> Visit
                </button>
                <button
                  onClick={() => onSelectHostel(selectedHostel)}
                  className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shadow-sm flex items-center gap-1 transition-colors"
                >
                  <Eye className="w-3 h-3" /> Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
