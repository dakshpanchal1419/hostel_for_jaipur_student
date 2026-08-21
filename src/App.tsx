import React, { useState } from 'react';
import { UserRole, HostelListing, VisitBooking } from './types';
import { INITIAL_HOSTELS } from './data/jaipurData';
import { Header } from './components/Header';
import { SeekerExplorer } from './components/SeekerExplorer';
import { HostelDetailModal } from './components/HostelDetailModal';
import { ScheduleVisitModal } from './components/ScheduleVisitModal';
import { DirectChatModal } from './components/DirectChatModal';
import { CompareModal } from './components/CompareModal';
import { AiAdvisorDrawer } from './components/AiAdvisorDrawer';
import { RoommateFinderModal } from './components/RoommateFinderModal';
import { OwnerPortal } from './components/OwnerPortal';
import { AdminHub } from './components/AdminHub';
import { PRDViewer } from './components/PRDViewer';
import { 
  Building2, 
  Heart, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  Phone, 
  Layers, 
  X,
  Compass,
  Utensils
} from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('seeker');
  const [hostels, setHostels] = useState<HostelListing[]>(INITIAL_HOSTELS);
  const [selectedHostel, setSelectedHostel] = useState<HostelListing | null>(null);
  const [visitingHostel, setVisitingHostel] = useState<HostelListing | null>(null);
  const [chatHostel, setChatHostel] = useState<HostelListing | null>(null);
  const [favorites, setFavorites] = useState<string[]>(['hostel-1', 'hostel-2']);
  const [comparedHostels, setComparedHostels] = useState<HostelListing[]>([]);

  // Modals & Drawers
  const [isPrdOpen, setIsPrdOpen] = useState(false);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);
  const [isRoommateFinderOpen, setIsRoommateFinderOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);

  // Bookings list (for owner and seeker records)
  const [bookings, setBookings] = useState<VisitBooking[]>([
    {
      id: 'visit-sample-1',
      hostelId: 'hostel-1',
      hostelName: 'Sankalp Premium Boys Residency & Study Hub',
      hostelAddress: 'Plot 18, Surya Nagar, Gopalpura Bypass, Jaipur',
      hostelImage: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
      seekerName: 'Aarav Sharma',
      seekerPhone: '+91 98290 55123',
      seekerEmail: 'aarav.jee@example.com',
      targetCategory: 'student_pg',
      visitDate: '2026-08-23',
      visitTimeSlot: '11:00 AM - 01:00 PM (Morning Slot)',
      status: 'confirmed',
      tokenNumber: 'JPR-482910',
      createdAt: '2026-08-20T10:00:00Z',
      notes: 'Visiting with parents for AC room inspection & mess food tasting.'
    }
  ]);

  const toggleFavorite = (hostelId: string) => {
    setFavorites(prev => 
      prev.includes(hostelId) ? prev.filter(id => id !== hostelId) : [...prev, hostelId]
    );
  };

  const toggleCompare = (hostel: HostelListing) => {
    setComparedHostels(prev => {
      const exists = prev.some(h => h.id === hostel.id);
      if (exists) {
        return prev.filter(h => h.id !== hostel.id);
      }
      if (prev.length >= 3) {
        alert("You can compare a maximum of 3 hostels at a time.");
        return prev;
      }
      return [...prev, hostel];
    });
  };

  const removeComparedHostel = (hostelId: string) => {
    setComparedHostels(prev => prev.filter(h => h.id !== hostelId));
  };

  const handleAddNewHostel = (newHostel: HostelListing) => {
    setHostels(prev => [newHostel, ...prev]);
  };

  const handleUpdateBookingStatus = (bookingId: string, status: 'confirmed' | 'completed' | 'cancelled') => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
  };

  const handleConfirmVisitBooking = (newBooking: VisitBooking) => {
    setBookings(prev => [newBooking, ...prev]);
  };

  const handleToggleVerification = (hostelId: string) => {
    setHostels(prev => prev.map(h => 
      h.id === hostelId ? { ...h, policeVerified: !h.policeVerified } : h
    ));
  };

  const favoriteHostelObjects = hostels.filter(h => favorites.includes(h.id));

  return (
    <div className="min-h-screen bg-[#FFF9F9] text-slate-900 font-sans flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Top Header */}
      <Header
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        onOpenPRD={() => setIsPrdOpen(true)}
        onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
        onOpenRoommateFinder={() => setIsRoommateFinderOpen(true)}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesModalOpen(true)}
        compareCount={comparedHostels.length}
        onOpenCompare={() => setIsCompareModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentRole === 'seeker' && (
          <SeekerExplorer
            hostels={hostels}
            onSelectHostel={setSelectedHostel}
            onScheduleVisit={setVisitingHostel}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            comparedHostels={comparedHostels}
            onToggleCompare={toggleCompare}
            onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
          />
        )}

        {currentRole === 'owner' && (
          <OwnerPortal
            hostels={hostels}
            onAddNewHostel={handleAddNewHostel}
            bookings={bookings}
            onUpdateBookingStatus={handleUpdateBookingStatus}
          />
        )}

        {currentRole === 'admin' && (
          <AdminHub
            hostels={hostels}
            onToggleVerification={handleToggleVerification}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-white border-t border-rose-100 text-slate-500 text-xs py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black rotate-2 shadow-sm">
                  <Building2 className="w-4 h-4" />
                </div>
                <span className="font-black text-slate-900 text-sm">Padharo Jaipur <span className="text-rose-600">Stays</span></span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Jaipur's dedicated Zero-Brokerage Hostel & Student PG discovery network with verified Rajasthan Police certificates and FSSAI hygienic mess audits.
              </p>
            </div>

            <div>
              <strong className="text-slate-800 font-bold block mb-2 text-xs uppercase tracking-wider">Top Coaching Hubs</strong>
              <ul className="space-y-1 text-[11px]">
                <li>Gopalpura Bypass (Allen Sangyan, Motion)</li>
                <li>Pratap Nagar RHB Coaching Hub</li>
                <li>Mansarovar VT Road / Metro Zone</li>
                <li>Triveni Nagar & Tonk Road</li>
              </ul>
            </div>

            <div>
              <strong className="text-slate-800 font-bold block mb-2 text-xs uppercase tracking-wider">Zero Brokerage Guarantee</strong>
              <ul className="space-y-1 text-[11px]">
                <li>Direct Landlord & Warden Contacts</li>
                <li>Transparent Sub-meter Rates</li>
                <li>Free Physical Visit Passes</li>
                <li>AI Roommate Compatibility</li>
              </ul>
            </div>

            <div>
              <strong className="text-slate-800 font-bold block mb-2 text-xs uppercase tracking-wider">Jaipur Student Helpline</strong>
              <div className="space-y-1.5 text-[11px]">
                <p className="flex items-center gap-1.5 text-slate-800 font-semibold">
                  <Phone className="w-3.5 h-3.5 text-rose-500" /> +91 141 270 0000 (Helpline)
                </p>
                <p className="text-slate-400">
                  Govt. of Rajasthan Student Accommodation Assistance & Anti-Ragging Cell.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>© 2026 Padharo Jaipur Stays • Crafted for Jaipur Students, Working Professionals & Travelers</span>
            <button
              onClick={() => setIsPrdOpen(true)}
              className="text-rose-600 hover:text-rose-700 hover:underline font-semibold"
            >
              View System Architecture & PRD Document
            </button>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      {/* 1. Full Hostel Detail Modal */}
      <HostelDetailModal
        hostel={selectedHostel}
        onClose={() => setSelectedHostel(null)}
        onScheduleVisit={(h) => {
          setSelectedHostel(null);
          setVisitingHostel(h);
        }}
        onOpenChat={(h) => {
          setSelectedHostel(null);
          setChatHostel(h);
        }}
        isFavorite={selectedHostel ? favorites.includes(selectedHostel.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      {/* 2. Schedule Physical Visit Modal */}
      <ScheduleVisitModal
        hostel={visitingHostel}
        onClose={() => setVisitingHostel(null)}
        onConfirmBooking={handleConfirmVisitBooking}
      />

      {/* 3. Direct Chat with Landlord Modal */}
      <DirectChatModal
        hostel={chatHostel}
        onClose={() => setChatHostel(null)}
      />

      {/* 4. Side-by-Side Compare Modal */}
      {isCompareModalOpen && (
        <CompareModal
          hostels={comparedHostels}
          onClose={() => setIsCompareModalOpen(false)}
          onRemoveHostel={removeComparedHostel}
          onSelectHostel={setSelectedHostel}
          onScheduleVisit={setVisitingHostel}
        />
      )}

      {/* 5. Saved Favorites Modal */}
      {isFavoritesModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white border border-rose-100 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                <h2 className="text-base font-bold text-slate-900">Saved Hostels ({favorites.length})</h2>
              </div>
              <button
                onClick={() => setIsFavoritesModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {favoriteHostelObjects.length > 0 ? (
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {favoriteHostelObjects.map((hostel) => (
                  <div key={hostel.id} className="p-3.5 rounded-2xl bg-rose-50/40 border border-rose-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img src={hostel.images.cover} alt={hostel.name} className="w-14 h-14 rounded-2xl object-cover shadow-sm" referrerPolicy="no-referrer" />
                      <div>
                        <strong className="text-xs sm:text-sm text-slate-900 font-bold block">{hostel.name}</strong>
                        <span className="text-[11px] text-rose-600 font-medium">{hostel.zoneDisplayName}</span>
                        <span className="text-xs font-black text-slate-900 block">₹{Math.min(...hostel.rooms.map(r => r.monthlyRent)).toLocaleString('en-IN')}/mo</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setIsFavoritesModalOpen(false);
                          setSelectedHostel(hostel);
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all"
                      >
                        View
                      </button>
                      <button
                        onClick={() => toggleFavorite(hostel.id)}
                        className="p-2 rounded-xl bg-white border border-slate-200 text-rose-500 hover:text-rose-700 hover:bg-rose-50 text-xs transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center py-8 text-xs text-slate-400">No saved hostels yet.</p>
            )}
          </div>
        </div>
      )}

      {/* 6. AI Local Advisor Drawer */}
      <AiAdvisorDrawer
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        contextListings={hostels}
        onSelectHostel={setSelectedHostel}
      />

      {/* 7. AI Roommate Finder Modal */}
      <RoommateFinderModal
        isOpen={isRoommateFinderOpen}
        onClose={() => setIsRoommateFinderOpen(false)}
      />

      {/* 8. PRD & Architecture Modal */}
      {isPrdOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white border border-rose-100 rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-rose-600">Official PRD & System Architecture</span>
              <button
                onClick={() => setIsPrdOpen(false)}
                className="p-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <PRDViewer />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
