import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Building2, 
  Compass, 
  ShieldCheck, 
  RotateCcw, 
  Map as MapIcon, 
  Grid, 
  Utensils, 
  Sparkles,
  Flame,
  Check
} from 'lucide-react';
import { HostelListing, FilterState, JaipurZone } from '../types';
import { HostelCard } from './HostelCard';
import { JaipurMapView } from './JaipurMapView';
import { JAIPUR_ZONES_CONFIG } from '../data/jaipurData';

interface SeekerExplorerProps {
  hostels: HostelListing[];
  onSelectHostel: (hostel: HostelListing) => void;
  onScheduleVisit: (hostel: HostelListing) => void;
  favorites: string[];
  onToggleFavorite: (hostelId: string) => void;
  comparedHostels: HostelListing[];
  onToggleCompare: (hostel: HostelListing) => void;
  onOpenAiAdvisor: () => void;
}

export const SeekerExplorer: React.FC<SeekerExplorerProps> = ({
  hostels,
  onSelectHostel,
  onScheduleVisit,
  favorites,
  onToggleFavorite,
  comparedHostels,
  onToggleCompare,
  onOpenAiAdvisor,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedSharing, setSelectedSharing] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number>(25000);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [messIncludedOnly, setMessIncludedOnly] = useState<boolean>(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'recommended' | 'price_low' | 'price_high' | 'rating'>('recommended');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenityId) ? prev.filter(a => a !== amenityId) : [...prev, amenityId]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedZone('all');
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedSharing('all');
    setMaxBudget(25000);
    setVerifiedOnly(false);
    setMessIncludedOnly(false);
    setSelectedAmenities([]);
    setSortBy('recommended');
  };

  // Filter & Search Logic
  const filteredHostels = useMemo(() => {
    return hostels.filter(hostel => {
      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = hostel.name.toLowerCase().includes(q);
        const matchesTagline = hostel.tagline.toLowerCase().includes(q);
        const matchesAddress = hostel.address.toLowerCase().includes(q);
        const matchesLandmark = hostel.landmarks.some(l => l.name.toLowerCase().includes(q));
        const matchesZone = hostel.zoneDisplayName.toLowerCase().includes(q);
        if (!matchesName && !matchesTagline && !matchesAddress && !matchesLandmark && !matchesZone) {
          return false;
        }
      }

      // Zone filter
      if (selectedZone !== 'all' && hostel.zone !== selectedZone) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && hostel.category !== selectedCategory) {
        return false;
      }

      // Gender filter
      if (selectedGender !== 'all' && hostel.gender !== selectedGender) {
        return false;
      }

      // Sharing type filter
      if (selectedSharing !== 'all') {
        const hasSharing = hostel.rooms.some(r => r.type === selectedSharing);
        if (!hasSharing) return false;
      }

      // Budget filter
      const minHostelRent = Math.min(...hostel.rooms.map(r => r.monthlyRent));
      if (minHostelRent > maxBudget) {
        return false;
      }

      // Verified filter
      if (verifiedOnly && !hostel.policeVerified) {
        return false;
      }

      // Mess included filter
      if (messIncludedOnly && !hostel.pricing.messIncluded) {
        return false;
      }

      // Amenities filter
      if (selectedAmenities.length > 0) {
        const hasAllAmenities = selectedAmenities.every(a => hostel.amenities.includes(a));
        if (!hasAllAmenities) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_low') {
        const minA = Math.min(...a.rooms.map(r => r.monthlyRent));
        const minB = Math.min(...b.rooms.map(r => r.monthlyRent));
        return minA - minB;
      }
      if (sortBy === 'price_high') {
        const minA = Math.min(...a.rooms.map(r => r.monthlyRent));
        const minB = Math.min(...b.rooms.map(r => r.monthlyRent));
        return minB - minA;
      }
      if (sortBy === 'rating') {
        return b.overallRating - a.overallRating;
      }
      // Recommended: featured first, then rating
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.overallRating - a.overallRating);
    });
  }, [
    hostels, 
    searchQuery, 
    selectedZone, 
    selectedCategory, 
    selectedGender, 
    selectedSharing, 
    maxBudget, 
    verifiedOnly, 
    messIncludedOnly, 
    selectedAmenities, 
    sortBy
  ]);

  return (
    <div className="space-y-6">
      {/* Search & Hero Discovery Bar */}
      <div className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 shadow-sm space-y-4">
        {/* Search Input and AI trigger */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="hostel-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search near Gopalpura Bypass, Mansarovar, Pratap Nagar, MI Road..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              id="toggle-filters-btn"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`px-4 py-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 transition-all shrink-0 ${
                showAdvancedFilters || selectedAmenities.length > 0 || verifiedOnly || selectedSharing !== 'all'
                  ? 'bg-rose-50 text-rose-600 border-rose-200'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
              {(selectedAmenities.length > 0 || verifiedOnly || selectedSharing !== 'all') && (
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              )}
            </button>

            <button
              onClick={onOpenAiAdvisor}
              className="px-4 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-rose-500/20 hover:opacity-95 transition-all shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Ask</span> AI Advisor
            </button>
          </div>
        </div>

        {/* Jaipur Zones Quick Pills */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold uppercase tracking-wider text-[10px] text-slate-400">Popular Jaipur Hubs:</span>
            {selectedZone !== 'all' && (
              <button onClick={() => setSelectedZone('all')} className="text-rose-600 hover:underline text-[11px] font-semibold">
                Show All Areas
              </button>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedZone('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedZone === 'all'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-rose-200 hover:text-rose-600'
              }`}
            >
              All Jaipur ({hostels.length})
            </button>
            {JAIPUR_ZONES_CONFIG.map((zone) => {
              const count = hostels.filter(h => h.zone === zone.id).length;
              return (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap border transition-all flex items-center gap-1.5 ${
                    selectedZone === zone.id
                      ? 'bg-rose-600 text-white font-bold border-rose-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-rose-200 hover:text-rose-600'
                  }`}
                >
                  <span>{zone.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    selectedZone === zone.id ? 'bg-white/20 text-white font-bold' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Filter Row: Category & Gender */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {/* Stay Category */}
            <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 flex text-xs">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 rounded-xl font-medium transition-all ${
                  selectedCategory === 'all' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Types
              </button>
              <button
                onClick={() => setSelectedCategory('student_pg')}
                className={`px-3 py-1 rounded-xl font-medium transition-all ${
                  selectedCategory === 'student_pg' ? 'bg-rose-600 text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Student PGs
              </button>
              <button
                onClick={() => setSelectedCategory('backpacker_hostel')}
                className={`px-3 py-1 rounded-xl font-medium transition-all ${
                  selectedCategory === 'backpacker_hostel' ? 'bg-orange-500 text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Backpackers
              </button>
              <button
                onClick={() => setSelectedCategory('professional_coliving')}
                className={`px-3 py-1 rounded-xl font-medium transition-all ${
                  selectedCategory === 'professional_coliving' ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Co-Living
              </button>
            </div>

            {/* Gender Filter */}
            <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 flex text-xs">
              <button
                onClick={() => setSelectedGender('all')}
                className={`px-2.5 py-1 rounded-xl font-medium ${selectedGender === 'all' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-600'}`}
              >
                Any Gender
              </button>
              <button
                onClick={() => setSelectedGender('boys')}
                className={`px-2.5 py-1 rounded-xl font-medium ${selectedGender === 'boys' ? 'bg-sky-600 text-white font-bold shadow-sm' : 'text-slate-600'}`}
              >
                Boys Only
              </button>
              <button
                onClick={() => setSelectedGender('girls')}
                className={`px-2.5 py-1 rounded-xl font-medium ${selectedGender === 'girls' ? 'bg-pink-600 text-white font-bold shadow-sm' : 'text-slate-600'}`}
              >
                Girls Only
              </button>
              <button
                onClick={() => setSelectedGender('coed')}
                className={`px-2.5 py-1 rounded-xl font-medium ${selectedGender === 'coed' ? 'bg-purple-600 text-white font-bold shadow-sm' : 'text-slate-600'}`}
              >
                Co-ed
              </button>
            </div>
          </div>

          {/* Right View Switcher & Sort */}
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-rose-400 shadow-sm"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Top Rated (4.8+)</option>
            </select>

            <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'map' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                title="Map Explorer"
              >
                <MapIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Advanced Filters Drawer */}
        {showAdvancedFilters && (
          <div className="pt-4 border-t border-slate-100 space-y-4 text-xs bg-rose-50/40 p-4 rounded-2xl animate-in slide-in-from-top-2 duration-200">
            {/* Row 1: Budget Slider & Sharing Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between font-semibold text-slate-800 mb-1">
                  <span>Max Monthly Budget</span>
                  <span className="text-rose-600 font-bold">Up to ₹{maxBudget.toLocaleString('en-IN')}/mo</span>
                </div>
                <input
                  type="range"
                  min={4000}
                  max={25000}
                  step={500}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-full accent-rose-600 bg-slate-200 h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <span className="font-semibold text-slate-800 block mb-1">Room Sharing Preference</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'Any' },
                    { id: 'single', label: 'Single Room' },
                    { id: 'double', label: 'Double Sharing' },
                    { id: 'triple', label: 'Triple Sharing' },
                    { id: 'dormitory', label: 'Dorm Bed' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSharing(s.id)}
                      className={`px-3 py-1 rounded-xl border transition-all ${
                        selectedSharing === s.id
                          ? 'bg-rose-600 text-white font-bold border-rose-600 shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Amenity Checklist */}
            <div>
              <span className="font-semibold text-slate-800 block mb-2">Must-Have Amenities & Strict Verification</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'ac', label: 'AC Room' },
                  { id: 'mess_3x', label: '3x Mess Included' },
                  { id: 'wifi', label: 'High-Speed Wi-Fi' },
                  { id: 'study_room', label: 'Silent Study Hall' },
                  { id: 'power_backup', label: 'Power Backup' },
                  { id: 'biometric', label: 'Biometric Gate' },
                  { id: 'attached_bath', label: 'Attached Washroom' },
                  { id: 'laundry', label: 'Washing Machine' },
                ].map((a) => {
                  const isSelected = selectedAmenities.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      onClick={() => toggleAmenity(a.id)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-rose-600 text-white font-bold border-rose-600 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                      <span>{a.label}</span>
                    </button>
                  );
                })}

                <button
                  onClick={() => setVerifiedOnly(!verifiedOnly)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 ${
                    verifiedOnly
                      ? 'bg-emerald-600 text-white font-bold border-emerald-600 shadow-sm'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Police Verified Only</span>
                </button>
              </div>
            </div>

            {/* Reset Button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={resetFilters}
                className="text-slate-500 hover:text-rose-600 flex items-center gap-1 font-semibold text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset all filters</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900">
            Showing <span className="text-rose-600 font-black">{filteredHostels.length}</span> Verified Stays in Jaipur
          </span>
          {selectedZone !== 'all' && (
            <span className="text-xs text-slate-500">
              in {JAIPUR_ZONES_CONFIG.find(z => z.id === selectedZone)?.label}
            </span>
          )}
        </div>

        <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1 font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 100% Zero-Brokerage Direct
        </span>
      </div>

      {/* Main Content Area: Grid or Map */}
      {viewMode === 'grid' ? (
        filteredHostels.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHostels.map((hostel) => (
              <HostelCard
                key={hostel.id}
                hostel={hostel}
                onSelect={onSelectHostel}
                onScheduleVisit={onScheduleVisit}
                isFavorite={favorites.includes(hostel.id)}
                onToggleFavorite={onToggleFavorite}
                isCompared={comparedHostels.some(c => c.id === hostel.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-rose-100 shadow-sm space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">No hostels match your active filters</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Try widening your budget range, resetting specific amenities, or selecting another Jaipur zone.
              </p>
            </div>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm"
            >
              Reset All Filters
            </button>
          </div>
        )
      ) : (
        <JaipurMapView
          hostels={filteredHostels}
          onSelectHostel={onSelectHostel}
          onScheduleVisit={onScheduleVisit}
          selectedZone={selectedZone}
          onSelectZone={setSelectedZone}
        />
      )}
    </div>
  );
};
