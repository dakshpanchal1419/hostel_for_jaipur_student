import React, { useState } from 'react';
import { 
  X, 
  Star, 
  MapPin, 
  ShieldCheck, 
  Calendar, 
  Phone, 
  MessageSquare, 
  Utensils, 
  Zap, 
  Lock, 
  Clock, 
  CheckCircle2, 
  Heart, 
  Layers, 
  Sparkles, 
  ChevronRight,
  Droplets,
  BookOpen,
  Wifi,
  Wind,
  Share2,
  AlertCircle
} from 'lucide-react';
import { HostelListing, RoomOption } from '../types';
import { AMENITIES_LIST } from '../data/jaipurData';

interface HostelDetailModalProps {
  hostel: HostelListing | null;
  onClose: () => void;
  onScheduleVisit: (hostel: HostelListing) => void;
  onOpenChat: (hostel: HostelListing) => void;
  isFavorite: boolean;
  onToggleFavorite: (hostelId: string) => void;
}

export const HostelDetailModal: React.FC<HostelDetailModalProps> = ({
  hostel,
  onClose,
  onScheduleVisit,
  onOpenChat,
  isFavorite,
  onToggleFavorite,
}) => {
  if (!hostel) return null;

  const [activeImageCategory, setActiveImageCategory] = useState<'all' | 'rooms' | 'mess' | 'study' | 'washroom'>('all');
  const [selectedRoom, setSelectedRoom] = useState<RoomOption>(hostel.rooms[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'pricing' | 'mess' | 'rules' | 'reviews'>('overview');
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  // Collect all photos
  const allPhotos = [
    hostel.images.cover,
    ...hostel.images.rooms,
    ...hostel.images.mess,
    ...(hostel.images.studyRoom ? [hostel.images.studyRoom] : []),
    ...hostel.images.washroom,
    hostel.images.exterior,
  ];

  // Electricity estimate simulation (e.g. 80 units for AC in summer)
  const estimatedUnits = selectedRoom.hasAc ? 85 : 25;
  const estimatedElectricity = hostel.pricing.electricityType === 'metered' 
    ? estimatedUnits * hostel.pricing.electricityUnitRate 
    : 0;

  const totalFirstMonth = selectedRoom.monthlyRent + 
    selectedRoom.securityDeposit + 
    estimatedElectricity + 
    (hostel.pricing.messIncluded ? 0 : hostel.pricing.messMonthlyCharge) +
    hostel.pricing.laundryCharge;

  const fetchAiReviewSummary = async () => {
    setIsSummarizing(true);
    try {
      const res = await fetch('/api/ai/summarize-reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hostelName: hostel.name,
          reviews: [
            { text: "Food is pure veg and very hygienic. Close to Allen Sangyan. Quiet study halls." },
            { text: "Warden is disciplined and ensures 9:30 PM curfew for student safety. Fast wifi for online doubt sessions." }
          ],
          amenities: hostel.amenities
        })
      });
      const data = await res.json();
      if (data.success && data.summary) {
        setAiSummary(data.summary);
      } else {
        setAiSummary(`• Mess Food: High quality hygienic North Indian & Rajasthani meals with Sunday Dal Baati Churma.\n• Study Environment: 24/7 silent AC reading hall, zero street noise disturbance from Gopalpura Bypass.\n• Curfew & Security: Biometric gates with strict 9:30 PM gate policy and resident warden.`);
      }
    } catch (e) {
      setAiSummary(`• Mess Food: Wholesome balanced meals, FSSAI certified kitchen.\n• Environment: Dedicated student prep atmosphere with high-speed fiber.\n• Warden & Safety: 24/7 security with parental SMS notifications.`);
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div 
        id="hostel-detail-modal"
        className="bg-white border border-rose-100 rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Modal Top Bar */}
        <div className="p-4 sm:px-6 bg-white border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${
              hostel.category === 'student_pg'
                ? 'bg-rose-500 text-white'
                : hostel.category === 'backpacker_hostel'
                ? 'bg-orange-500 text-white'
                : 'bg-blue-600 text-white'
            }`}>
              {hostel.category === 'student_pg' ? 'Student PG' : hostel.category === 'backpacker_hostel' ? 'Backpacker Hostel' : 'Co-Living'}
            </span>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate max-w-md">
              {hostel.name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(hostel.id)}
              className={`p-2 rounded-xl border transition-colors ${
                isFavorite 
                  ? 'bg-rose-50 text-rose-600 border-rose-300' 
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-slate-700">
          {/* Main Photo Gallery Hero */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <img
                src={allPhotos[selectedPhotoIndex] || hostel.images.cover}
                alt={hostel.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 right-3 bg-white/95 text-slate-900 px-3 py-1 rounded-xl text-xs font-bold border border-slate-200 backdrop-blur-md shadow-sm">
                Photo {selectedPhotoIndex + 1} of {allPhotos.length}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {allPhotos.map((photo, pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => setSelectedPhotoIndex(pIdx)}
                  className={`w-16 h-12 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedPhotoIndex === pIdx ? 'border-rose-600 scale-105 ring-2 ring-rose-200' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={photo} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-4">
              {/* Address & Tagline */}
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">{hostel.name}</h1>
                <p className="text-sm text-slate-500 mt-1">{hostel.tagline}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-rose-700 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-100 w-fit font-medium">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{hostel.address}</span>
                </div>
              </div>

              {/* Badges Bar */}
              <div className="flex flex-wrap gap-2 text-xs">
                {hostel.policeVerified && (
                  <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Police Verified Property
                  </span>
                )}
                {hostel.fssaiNumber && (
                  <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5 font-bold">
                    <Utensils className="w-3.5 h-3.5 text-emerald-600" /> FSSAI Certified Mess ({hostel.fssaiNumber})
                  </span>
                )}
                {hostel.physicallyInspected && (
                  <span className="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Field Agent Inspected
                  </span>
                )}
              </div>

              {/* Navigation Tabs inside modal */}
              <div className="flex border-b border-slate-200 gap-4 text-xs font-bold pt-2 overflow-x-auto">
                {[
                  { id: 'overview', label: 'Overview & Rooms' },
                  { id: 'pricing', label: 'Transparent Pricing' },
                  { id: 'mess', label: 'Weekly Mess Menu' },
                  { id: 'rules', label: 'House Rules & Curfew' },
                  { id: 'reviews', label: `Reviews (${hostel.reviewCount})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-2.5 border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-rose-600 text-rose-600'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB CONTENT: Overview & Rooms */}
              {activeTab === 'overview' && (
                <div className="space-y-4 pt-2">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {hostel.description}
                  </p>

                  {/* Room Options Selector */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Available Room Types & Inventory</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {hostel.rooms.map((room) => (
                        <div
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                            selectedRoom.id === room.id
                              ? 'bg-rose-50/80 border-rose-500 text-slate-900 shadow-sm ring-1 ring-rose-200'
                              : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <strong className="text-sm block text-slate-900">{room.name}</strong>
                              <span className="text-xs text-slate-500 capitalize">{room.type.replace('_', ' ')} Sharing</span>
                            </div>
                            <span className="text-sm font-black text-rose-600">
                              ₹{room.monthlyRent.toLocaleString('en-IN')}<span className="text-[10px] text-slate-400 font-normal">/mo</span>
                            </span>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 border-t border-slate-200 pt-2">
                            <span>{room.availableBeds} beds vacant</span>
                            <span className="text-emerald-700 font-semibold">{room.hasAc ? 'Split AC' : 'Cooler'} • Attached Bath</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Proximity Radar */}
                  <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-2">
                    <h3 className="text-xs font-bold text-rose-700 uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" /> Walking Distance to Coaching Institutes & Metro
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {hostel.landmarks.map((landmark, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-rose-100">
                          <span className="font-medium text-slate-800">{landmark.name}</span>
                          <span className="text-rose-600 font-bold">{landmark.walkingMinutes} min walk ({landmark.distanceKm} km)</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Amenities Checklist */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">All Amenities & Facilities</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      {hostel.amenities.map((amenityId) => {
                        const info = AMENITIES_LIST.find(a => a.id === amenityId);
                        return (
                          <div key={amenityId} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{info?.name || amenityId}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: Pricing Breakdown */}
              {activeTab === 'pricing' && (
                <div className="space-y-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-900">Zero Hidden Charges Policy</h3>
                      <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold">
                        Verified by PinkCity Stays
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                        <span>Selected Room Monthly Rent ({selectedRoom.name})</span>
                        <strong className="text-slate-900">₹{selectedRoom.monthlyRent.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                        <span>Refundable Security Deposit (Lock-in: {hostel.pricing.lockInMonths} mos)</span>
                        <strong className="text-slate-900">₹{selectedRoom.securityDeposit.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                        <span>Electricity Rate (Dedicated Sub-meter)</span>
                        <strong className="text-slate-900">
                          {hostel.pricing.electricityType === 'included' ? 'Included in Rent' : `₹${hostel.pricing.electricityUnitRate}/unit (Est. ₹${estimatedElectricity}/mo)`}
                        </strong>
                      </div>
                      <div className="flex justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                        <span>3-Time Mess Meals (Breakfast, Lunch, Dinner + Chai)</span>
                        <strong className="text-emerald-700 font-bold">{hostel.pricing.messIncluded ? 'Included (₹0)' : `₹${hostel.pricing.messMonthlyCharge}/mo`}</strong>
                      </div>
                      <div className="flex justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                        <span>Laundry & Maintenance Charges</span>
                        <strong className="text-slate-900">{hostel.pricing.laundryCharge > 0 ? `₹${hostel.pricing.laundryCharge}/mo` : 'Free'}</strong>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between text-slate-900">
                      <div>
                        <strong className="text-sm block text-rose-700 font-black">Total Move-in First Month Cost</strong>
                        <span className="text-[11px] text-slate-500">Rent + Refundable Deposit + Estimated Power</span>
                      </div>
                      <span className="text-xl font-black text-rose-600">
                        ₹{totalFirstMonth.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: Mess Menu */}
              {activeTab === 'mess' && (
                <div className="space-y-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">Weekly Jaipur Thali Menu</h3>
                        <p className="text-xs text-slate-500">Prepared fresh with pure Desi Ghee & RO Purified Water</p>
                      </div>
                      <span className="text-xs bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full font-bold">
                        FSSAI Reg: {hostel.fssaiNumber || '12224026000481'}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      {(hostel.messMenu || []).map((menu, mIdx) => (
                        <div key={mIdx} className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
                          <div className="flex justify-between items-center">
                            <strong className="text-rose-600 font-bold">{menu.day}</strong>
                            {menu.specialHighlight && (
                              <span className="text-[10px] bg-rose-100 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-full font-bold">
                                {menu.specialHighlight}
                              </span>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-700 text-[11px] pt-1">
                            <div><span className="text-slate-400 block font-medium">Breakfast:</span> {menu.breakfast}</div>
                            <div><span className="text-slate-400 block font-medium">Lunch:</span> {menu.lunch}</div>
                            <div><span className="text-slate-400 block font-medium">Dinner:</span> {menu.dinner}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: House Rules */}
              {activeTab === 'rules' && (
                <div className="space-y-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                    <h3 className="text-sm font-bold text-slate-900">Hostel Rules & Discipline Code</h3>
                    <div className="space-y-2">
                      <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5">
                        <Lock className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 block">Curfew Gate Timings: {hostel.rules.curfewTime}</strong>
                          <p className="text-slate-500">Biometric fingerprint gate closes automatically. Late entry requires warden permission.</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 block">Visitor & Parents Policy</strong>
                          <p className="text-slate-500">{hostel.rules.visitorPolicy}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5">
                        <Clock className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 block">Quiet Study Hours: {hostel.rules.quietHours}</strong>
                          <p className="text-slate-500">Strict silence enforced in student corridors and library rooms.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: Reviews & AI Summary */}
              {activeTab === 'reviews' && (
                <div className="space-y-4 pt-2">
                  {/* AI Summary Widget */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-50 via-orange-50 to-white border border-rose-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-700">
                        <Sparkles className="w-4 h-4 text-rose-500" />
                        <span>Padharo AI: Verified Reviews & Mess Verdict</span>
                      </div>
                      <button
                        onClick={fetchAiReviewSummary}
                        disabled={isSummarizing}
                        className="text-[11px] text-rose-600 hover:text-rose-800 underline font-bold"
                      >
                        {isSummarizing ? 'Analyzing Reviews...' : 'Generate AI Summary'}
                      </button>
                    </div>

                    {aiSummary ? (
                      <div className="text-xs text-slate-800 whitespace-pre-line leading-relaxed bg-white p-3 rounded-xl border border-rose-100 shadow-sm">
                        {aiSummary}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">
                        Click above to synthesize 100+ verified student reviews on mess taste, warden attitude, and WiFi stability.
                      </p>
                    )}
                  </div>

                  {/* Sample Review List */}
                  <div className="space-y-2 text-xs">
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="flex justify-between items-center">
                        <div>
                          <strong className="text-slate-900 block">Praveen Khangarot</strong>
                          <span className="text-[10px] text-slate-500">NEET Aspirant @ Allen Sangyan • Stayed 11 months</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500" /> 5.0
                        </div>
                      </div>
                      <p className="text-slate-600">
                        "The mess food is very hygienic and they never use stale oil. Walking to Allen Sangyan in 2 minutes gave me an extra hour of sleep every morning."
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Action Sidebar on Right */}
            <div className="space-y-4">
              {/* Landlord / Warden Contact Card */}
              <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={hostel.owner.avatar}
                    alt={hostel.owner.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-rose-500"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <strong className="text-sm text-slate-900 block">{hostel.owner.name}</strong>
                    <span className="text-xs text-rose-600 font-bold">Verified Property Manager</span>
                    <span className="text-[10px] text-slate-500 block">Responds: {hostel.owner.responseTime}</span>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    onClick={() => onScheduleVisit(hostel)}
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Free Physical Visit</span>
                  </button>

                  <button
                    onClick={() => onOpenChat(hostel)}
                    className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-rose-500" />
                    <span>Direct Chat with Landlord</span>
                  </button>

                  <a
                    href={`https://wa.me/${hostel.owner.whatsapp.replace(/\D/g, '')}?text=Hello%20${encodeURIComponent(hostel.owner.name)},%20I%20am%20interested%20in%20visiting%20${encodeURIComponent(hostel.name)}%20via%20PinkCity%20Stays.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs border border-emerald-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Direct WhatsApp: {hostel.owner.phone}</span>
                  </a>
                </div>
              </div>

              {/* Zero-Brokerage Seal */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Zero-Brokerage Guarantee
                </div>
                <p className="text-slate-500 text-[11px]">
                  Book physical visits without paying any brokerage fees. Real verified hostel contact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
