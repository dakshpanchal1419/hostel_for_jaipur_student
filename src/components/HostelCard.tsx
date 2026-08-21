import React from 'react';
import { 
  Star, 
  MapPin, 
  ShieldCheck, 
  Check, 
  Heart, 
  Calendar, 
  Zap, 
  Utensils, 
  Wifi, 
  Wind, 
  Layers, 
  Eye, 
  Phone, 
  Lock,
  Sparkles
} from 'lucide-react';
import { HostelListing } from '../types';

interface HostelCardProps {
  hostel: HostelListing;
  onSelect: (hostel: HostelListing) => void;
  onScheduleVisit: (hostel: HostelListing) => void;
  isFavorite: boolean;
  onToggleFavorite: (hostelId: string) => void;
  isCompared: boolean;
  onToggleCompare: (hostel: HostelListing) => void;
}

export const HostelCard: React.FC<HostelCardProps> = ({
  hostel,
  onSelect,
  onScheduleVisit,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
}) => {
  const minPrice = Math.min(...hostel.rooms.map(r => r.monthlyRent));
  const primaryLandmark = hostel.landmarks[0];

  return (
    <div
      id={`hostel-card-${hostel.id}`}
      className="group bg-white rounded-3xl border border-slate-100 hover:border-rose-300 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-rose-500/10 flex flex-col"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={hostel.images.cover}
          alt={hostel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/20" />

        {/* Badges on Image */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-1.5 pointer-events-auto">
            {/* Category */}
            <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full shadow-sm backdrop-blur-md ${
              hostel.category === 'student_pg'
                ? 'bg-rose-500 text-white'
                : hostel.category === 'backpacker_hostel'
                ? 'bg-orange-500 text-white'
                : 'bg-blue-600 text-white'
            }`}>
              {hostel.category === 'student_pg' ? 'Student PG' : hostel.category === 'backpacker_hostel' ? 'Backpacker' : 'Co-Living'}
            </span>

            {/* Gender */}
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm backdrop-blur-md ${
              hostel.gender === 'girls'
                ? 'bg-pink-600 text-white'
                : hostel.gender === 'boys'
                ? 'bg-sky-600 text-white'
                : 'bg-purple-600 text-white'
            }`}>
              {hostel.gender === 'girls' ? 'Girls Only' : hostel.gender === 'boys' ? 'Boys Only' : 'Co-ed'}
            </span>

            {/* Police / Inspected */}
            {hostel.policeVerified && (
              <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-md">
                <ShieldCheck className="w-3 h-3 text-white" />
                Verified
              </span>
            )}
          </div>

          {/* Favorite & Compare Action Buttons */}
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(hostel);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
                isCompared
                  ? 'bg-rose-600 text-white ring-2 ring-white'
                  : 'bg-white/90 text-slate-700 hover:text-rose-600 hover:bg-white'
              }`}
              title={isCompared ? 'Remove from comparison' : 'Add to compare'}
            >
              <Layers className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(hostel.id);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
                isFavorite
                  ? 'bg-rose-500 text-white ring-2 ring-white'
                  : 'bg-white/90 text-slate-700 hover:text-rose-500 hover:bg-white'
              }`}
              title={isFavorite ? 'Remove favorite' : 'Save favorite'}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Special Offer or Batch Tag */}
        {hostel.discountOffer && (
          <div className="absolute bottom-3 left-3 bg-white/95 text-rose-600 border border-rose-200 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1 backdrop-blur-sm">
            <Sparkles className="w-3 h-3 text-rose-500" />
            {hostel.discountOffer}
          </div>
        )}

        {/* Rating chip bottom right */}
        <div className="absolute bottom-3 right-3 bg-white/95 text-slate-900 px-2.5 py-0.5 rounded-full border border-slate-200 text-xs font-black flex items-center gap-1 shadow-sm backdrop-blur-sm">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>{hostel.overallRating.toFixed(1)}</span>
          <span className="text-[10px] text-slate-500 font-normal">({hostel.reviewCount})</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Title & Tagline */}
          <h3 
            onClick={() => onSelect(hostel)}
            className="text-base font-bold text-slate-900 hover:text-rose-600 cursor-pointer transition-colors line-clamp-1"
          >
            {hostel.name}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
            {hostel.tagline}
          </p>

          {/* Proximity / Landmark Highlight */}
          <div className="mt-2.5 flex items-center gap-1.5 text-xs text-rose-700 bg-rose-50/80 px-2.5 py-1 rounded-xl border border-rose-100">
            <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            <span className="truncate font-semibold">
              {primaryLandmark ? `${primaryLandmark.walkingMinutes} min walk to ${primaryLandmark.name} (${primaryLandmark.distanceKm} km)` : hostel.landmark}
            </span>
          </div>

          {/* Key Amenities row */}
          <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
            {hostel.amenities.slice(0, 4).map((amenityId) => {
              const label = amenityId === 'ac' ? 'AC Room' : amenityId === 'mess_3x' ? '3x Mess' : amenityId === 'wifi' ? 'Wi-Fi' : amenityId === 'study_room' ? 'Study Hall' : amenityId === 'power_backup' ? 'Power Backup' : 'Biometric';
              return (
                <span key={amenityId} className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/60 font-medium text-[11px]">
                  {label}
                </span>
              );
            })}
            {hostel.amenities.length > 4 && (
              <span className="px-1.5 py-0.5 text-slate-400 font-medium text-[11px]">
                +{hostel.amenities.length - 4} more
              </span>
            )}
          </div>

          {/* Curfew & FSSAI micro-meta */}
          <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-slate-400" />
              Curfew: <strong className="text-slate-700">{hostel.rules.curfewTime}</strong>
            </span>
            {hostel.fssaiNumber && (
              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                <Utensils className="w-3 h-3" /> FSSAI Verified
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Call to Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xs text-slate-400">Starts at</span>
              <span className="text-lg font-black text-rose-600">₹{minPrice.toLocaleString('en-IN')}</span>
              <span className="text-xs text-slate-400">/mo</span>
            </div>
            {hostel.category === 'backpacker_hostel' && hostel.rooms.some(r => r.dailyTariff) && (
              <span className="text-[10px] text-slate-400 block font-medium">
                or ₹{Math.min(...hostel.rooms.map(r => r.dailyTariff || 999))}/night
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onScheduleVisit(hostel)}
              className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors flex items-center gap-1"
              title="Schedule a physical visit"
            >
              <Calendar className="w-3.5 h-3.5 text-rose-500" />
              <span className="hidden sm:inline">Visit</span>
            </button>

            <button
              onClick={() => onSelect(hostel)}
              className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
