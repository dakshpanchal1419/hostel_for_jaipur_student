import React, { useState } from 'react';
import { 
  Building2, 
  PlusCircle, 
  Users, 
  Calendar, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  TrendingUp, 
  IndianRupee,
  Layers,
  AlertCircle,
  FileCheck,
  Sparkles
} from 'lucide-react';
import { HostelListing, VisitBooking } from '../types';
import { JAIPUR_ZONES_CONFIG } from '../data/jaipurData';

interface OwnerPortalProps {
  hostels: HostelListing[];
  onAddNewHostel: (hostel: HostelListing) => void;
  bookings: VisitBooking[];
  onUpdateBookingStatus: (bookingId: string, status: 'confirmed' | 'completed' | 'cancelled') => void;
}

export const OwnerPortal: React.FC<OwnerPortalProps> = ({
  hostels,
  onAddNewHostel,
  bookings,
  onUpdateBookingStatus,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'add_property' | 'visits' | 'meter_calc'>('overview');

  // Submeter calculator state
  const [prevMeterReading, setPrevMeterReading] = useState(1450);
  const [currMeterReading, setCurrMeterReading] = useState(1580);
  const [perUnitRate, setPerUnitRate] = useState(10);

  // New Listing Form State
  const [newHostelName, setNewHostelName] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newZone, setNewZone] = useState('gopalpura_bypass');
  const [newCategory, setNewCategory] = useState<'student_pg' | 'backpacker_hostel' | 'professional_coliving'>('student_pg');
  const [newGender, setNewGender] = useState<'boys' | 'girls' | 'coed'>('boys');
  const [newAddress, setNewAddress] = useState('');
  const [newRent, setNewRent] = useState(8500);
  const [newFssai, setNewFssai] = useState('12224026000999');
  const [newCurfew, setNewCurfew] = useState('9:30 PM (Biometric)');
  const [isSuccessToast, setIsSuccessToast] = useState(false);

  const unitsConsumed = Math.max(0, currMeterReading - prevMeterReading);
  const totalPowerBill = unitsConsumed * perUnitRate;

  const totalBeds = hostels.reduce((acc, h) => acc + h.rooms.reduce((rAcc, r) => rAcc + r.totalBeds, 0), 0);
  const vacantBeds = hostels.reduce((acc, h) => acc + h.rooms.reduce((rAcc, r) => rAcc + r.availableBeds, 0), 0);
  const occupiedBeds = totalBeds - vacantBeds;

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHostelName.trim()) return;

    const newListing: HostelListing = {
      id: `hostel-${Date.now()}`,
      name: newHostelName,
      tagline: newTagline || 'Modern Verified Student Stay in Jaipur',
      category: newCategory,
      gender: newGender,
      zone: newZone as any,
      zoneDisplayName: JAIPUR_ZONES_CONFIG.find(z => z.id === newZone)?.label || 'Gopalpura Bypass',
      address: newAddress || 'Surya Nagar, Gopalpura Bypass, Jaipur, Rajasthan 302015',
      landmark: 'Near Allen Sangyan Hub',
      coordinates: { lat: 26.8620, lng: 75.7885 },
      landmarks: [
        { name: 'Allen Sangyan Coaching', distanceKm: 0.25, walkingMinutes: 3, drivingMinutes: 1, type: 'coaching' }
      ],
      images: {
        cover: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
        rooms: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'],
        mess: ['https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80'],
        washroom: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'],
        exterior: 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=800&q=80',
      },
      rooms: [
        {
          id: `room-${Date.now()}-1`,
          name: 'Double Sharing AC Deluxe',
          type: 'double',
          monthlyRent: Number(newRent),
          securityDeposit: Number(newRent),
          totalBeds: 24,
          availableBeds: 4,
          hasAc: true,
          hasAttachedWashroom: true,
          hasBalcony: true,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
        }
      ],
      amenities: ['ac', 'mess_3x', 'wifi', 'study_room', 'power_backup', 'biometric', 'ro_water', 'cctv_guard'],
      pricing: {
        monthlyRent: Number(newRent),
        securityDeposit: Number(newRent),
        lockInMonths: 2,
        noticePeriodDays: 30,
        electricityType: 'metered',
        electricityUnitRate: 10,
        estimatedElectricityMonthly: 800,
        messIncluded: true,
        messMonthlyCharge: 0,
        maintenanceMonthly: 0,
        laundryCharge: 0
      },
      rules: {
        curfewTime: newCurfew,
        quietHours: '10:00 PM - 06:00 AM',
        visitorPolicy: 'Parents allowed in AC reception lounge until 8 PM',
        biometricGate: true,
        smokingAlcoholAllowed: false,
        nightOutPermitRequired: true
      },
      overallRating: 4.9,
      reviewCount: 1,
      policeVerified: true,
      fssaiNumber: newFssai,
      physicallyInspected: true,
      description: 'Newly listed student PG offering high discipline, nutritious Rajasthani meals, and silent study zones.',
      owner: {
        id: `owner-${Date.now()}`,
        name: 'You (Owner)',
        phone: '+91 98290 12345',
        whatsapp: '+91 98290 12345',
        isSuperHost: true,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        responseTime: 'Within 10 mins'
      },
      featured: true,
      availableFrom: 'Available Immediately',
      viewCount: 12
    };

    onAddNewHostel(newListing);
    setIsSuccessToast(true);
    setTimeout(() => {
      setIsSuccessToast(false);
      setActiveTab('overview');
    }, 1500);
  };

  return (
    <div id="owner-portal-view" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-black shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900">Hostel & PG Manager Hub</h1>
                <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Verified Partner
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Manage your Jaipur properties, track live bed vacancy, sub-meter billing & incoming student visits.
              </p>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200 flex flex-wrap gap-1 text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
              activeTab === 'overview' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Occupancy & Metrics
          </button>
          <button
            onClick={() => setActiveTab('visits')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'visits' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Visit Schedule ({bookings.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('meter_calc')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'meter_calc' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Sub-Meter Calculator</span>
          </button>
          <button
            onClick={() => setActiveTab('add_property')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'add_property' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add New Listing</span>
          </button>
        </div>
      </div>

      {/* SUCCESS TOAST */}
      {isSuccessToast && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs flex items-center gap-2 font-bold animate-in fade-in duration-200 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>New Jaipur Hostel Listing published successfully to PinkCity Stays network!</span>
        </div>
      )}

      {/* TAB 1: OVERVIEW & METRICS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>Total Managed Capacity</span>
                <Users className="w-4 h-4 text-rose-600" />
              </div>
              <p className="text-2xl font-black text-slate-900">{totalBeds} Beds</p>
              <span className="text-[11px] text-slate-400 block">Across {hostels.length} Jaipur properties</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>Occupied Beds</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-2xl font-black text-emerald-600">{occupiedBeds} Beds</p>
              <span className="text-[11px] text-emerald-700 font-semibold block">
                {Math.round((occupiedBeds / (totalBeds || 1)) * 100)}% Occupancy Rate
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>Available Vacancies</span>
                <CheckCircle2 className="w-4 h-4 text-rose-600" />
              </div>
              <p className="text-2xl font-black text-rose-600">{vacantBeds} Beds</p>
              <span className="text-[11px] text-slate-500 block">Ready for immediate move-in</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>Zero Brokerage Inquiries</span>
                <IndianRupee className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-2xl font-black text-slate-900">{bookings.length + 18}</p>
              <span className="text-[11px] text-slate-500 block">Direct student visits booked</span>
            </div>
          </div>

          {/* Managed Properties Inventory */}
          <div className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">Live Managed Properties</h2>
              <button
                onClick={() => setActiveTab('add_property')}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" /> Add Property
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {hostels.map((hostel) => (
                <div key={hostel.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={hostel.images.cover}
                        alt={hostel.name}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <strong className="text-sm font-bold text-slate-900 block">{hostel.name}</strong>
                        <span className="text-xs text-rose-600 font-semibold">{hostel.zoneDisplayName}</span>
                        <span className="text-[11px] text-slate-500 block capitalize">{hostel.category.replace('_', ' ')} • {hostel.gender}</span>
                      </div>
                    </div>

                    <span className="text-xs px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                      Active
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-slate-200">
                    <div className="p-2 rounded-xl bg-white border border-slate-200/60 shadow-xs">
                      <span className="text-slate-400 block text-[10px]">Total Beds</span>
                      <strong className="text-slate-800 font-bold">{hostel.rooms.reduce((a, b) => a + b.totalBeds, 0)}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white border border-slate-200/60 shadow-xs">
                      <span className="text-slate-400 block text-[10px]">Vacant</span>
                      <strong className="text-rose-600 font-black">{hostel.rooms.reduce((a, b) => a + b.availableBeds, 0)}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white border border-slate-200/60 shadow-xs">
                      <span className="text-slate-400 block text-[10px]">Min Rent</span>
                      <strong className="text-slate-800 font-bold">₹{Math.min(...hostel.rooms.map(r => r.monthlyRent))}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VISIT SCHEDULE QUEUE */}
      {activeTab === 'visits' && (
        <div className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">Scheduled Physical Student Visits</h2>
              <p className="text-xs text-slate-500">Manage upcoming seeker appointments and room walkthroughs</p>
            </div>
            <span className="text-xs bg-rose-50 text-rose-700 px-3 py-1 rounded-xl border border-rose-200 font-bold">
              {bookings.length} Appointments
            </span>
          </div>

          <div className="space-y-3">
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <div key={booking.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <strong className="text-sm font-bold text-slate-900">{booking.seekerName}</strong>
                      <span className="text-[10px] font-mono bg-white text-rose-600 px-2 py-0.5 rounded border border-rose-200 font-bold">
                        {booking.tokenNumber}
                      </span>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                        booking.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {booking.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      Property: <strong className="text-slate-800">{booking.hostelName}</strong>
                    </p>
                    <p className="text-xs text-rose-700 font-semibold">
                      Date & Slot: {booking.visitDate} ({booking.visitTimeSlot})
                    </p>
                    {booking.notes && (
                      <p className="text-[11px] text-slate-500 italic">"{booking.notes}"</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <a
                      href={`tel:${booking.seekerPhone}`}
                      className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1.5 font-medium transition-colors shadow-xs"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{booking.seekerPhone}</span>
                    </a>

                    {booking.status === 'confirmed' ? (
                      <button
                        onClick={() => onUpdateBookingStatus(booking.id, 'completed')}
                        className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors"
                      >
                        Mark Completed
                      </button>
                    ) : (
                      <span className="text-slate-400 text-xs font-medium">Visit Completed</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-400 text-xs">
                No active visit appointments scheduled yet.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SUB-METER POWER CALCULATOR */}
      {activeTab === 'meter_calc' && (
        <div className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 space-y-4 max-w-2xl mx-auto shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center shadow-xs">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">Transparent Sub-Meter Power Billing</h2>
              <p className="text-xs text-slate-500">Calculate transparent monthly AC power units and prevent disputes</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Previous Reading</label>
                <input
                  type="number"
                  value={prevMeterReading}
                  onChange={(e) => setPrevMeterReading(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Current Reading</label>
                <input
                  type="number"
                  value={currMeterReading}
                  onChange={(e) => setCurrMeterReading(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Unit Tariff (₹/unit)</label>
                <input
                  type="number"
                  value={perUnitRate}
                  onChange={(e) => setPerUnitRate(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between text-slate-900">
              <div>
                <span className="text-xs text-slate-600 block">Units Consumed: {unitsConsumed} kWh</span>
                <strong className="text-sm text-rose-700 font-bold">Total Monthly Electricity Bill</strong>
              </div>
              <span className="text-2xl font-black text-rose-600">₹{totalPowerBill.toLocaleString('en-IN')}</span>
            </div>

            <button
              onClick={() => alert(`Electricity slip generated for ₹${totalPowerBill} (${unitsConsumed} units). Direct WhatsApp receipt ready to dispatch to tenant.`)}
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              Generate Digital Power Invoice for Room
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: ADD NEW PROPERTY WIZARD */}
      {activeTab === 'add_property' && (
        <form onSubmit={handleCreateListing} className="bg-white rounded-3xl border border-rose-100 p-4 sm:p-6 space-y-4 max-w-3xl mx-auto text-xs shadow-sm">
          <div>
            <h2 className="text-base font-bold text-slate-900">List New Hostel / PG in Jaipur</h2>
            <p className="text-xs text-slate-500">Publish your property with verified zero-brokerage badges</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Hostel / PG Name</label>
              <input
                type="text"
                required
                value={newHostelName}
                onChange={(e) => setNewHostelName(e.target.value)}
                placeholder="e.g. Royal Rajputana Boys Residency"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Tagline</label>
              <input
                type="text"
                value={newTagline}
                onChange={(e) => setNewTagline(e.target.value)}
                placeholder="e.g. 2 min walk to Allen Sangyan with AC Library"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Jaipur Locality Hub</label>
              <select
                value={newZone}
                onChange={(e) => setNewZone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
              >
                {JAIPUR_ZONES_CONFIG.map(z => (
                  <option key={z.id} value={z.id}>{z.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Category & Demographic</label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
                >
                  <option value="student_pg">Student PG</option>
                  <option value="backpacker_hostel">Backpacker Hostel</option>
                  <option value="professional_coliving">Co-Living</option>
                </select>

                <select
                  value={newGender}
                  onChange={(e) => setNewGender(e.target.value as any)}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
                >
                  <option value="boys">Boys Only</option>
                  <option value="girls">Girls Only</option>
                  <option value="coed">Co-ed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Starting Monthly Rent (₹)</label>
              <input
                type="number"
                required
                value={newRent}
                onChange={(e) => setNewRent(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Curfew Gate Closing Time</label>
              <input
                type="text"
                value={newCurfew}
                onChange={(e) => setNewCurfew(e.target.value)}
                placeholder="e.g. 9:30 PM (Biometric)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Full Property Address</label>
              <input
                type="text"
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                placeholder="e.g. Plot 42, Triveni Nagar, Gopalpura Bypass, Jaipur"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Publish Jaipur Listing with Verified Badges</span>
          </button>
        </form>
      )}
    </div>
  );
};
