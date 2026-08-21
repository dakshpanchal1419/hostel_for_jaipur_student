export type UserRole = 'seeker' | 'owner' | 'admin';

export type StayCategory = 'student_pg' | 'professional_coliving' | 'backpacker_hostel';

export type GenderAllowed = 'boys' | 'girls' | 'coed';

export type RoomSharingType = 'single' | 'double' | 'triple' | 'four_sharing' | 'dormitory';

export type JaipurZone = 
  // Coaching & Education Hubs
  | 'gopalpura_bypass'
  | 'mansarovar'
  | 'pratap_nagar'
  | 'tonk_road'
  | 'lal_kothi'
  | 'malviya_nagar'
  | 'sitapura'
  // Tourist & Heritage Hubs
  | 'old_city_hawa_mahal'
  | 'mi_road'
  | 'c_scheme'
  | 'bani_park'
  | 'raja_park'
  | 'vaishali_nagar';

export interface RoomOption {
  id: string;
  type: RoomSharingType;
  name: string;
  monthlyRent: number;
  dailyTariff?: number; // for backpackers
  totalBeds: number;
  availableBeds: number;
  hasAttachedWashroom: boolean;
  hasBalcony: boolean;
  hasAc: boolean;
  securityDeposit: number;
  image: string;
}

export interface Amenity {
  id: string;
  name: string;
  category: 'comfort' | 'food' | 'study' | 'security' | 'hygiene' | 'utilities';
  icon: string;
  description?: string;
}

export interface PricingBreakdown {
  monthlyRent: number;
  dailyTariff?: number; // For short term/backpackers
  securityDeposit: number;
  electricityType: 'included' | 'metered';
  electricityUnitRate: number; // e.g. ₹10 per unit
  estimatedElectricityMonthly: number;
  messIncluded: boolean;
  messMonthlyCharge: number; // if separate
  maintenanceMonthly: number;
  laundryCharge: number;
  lockInMonths: number;
  noticePeriodDays: number;
}

export interface HouseRules {
  curfewTime: string; // e.g., "09:30 PM", "10:00 PM", "No Curfew"
  visitorPolicy: string; // e.g., "Parents allowed in reception lounge only", "Visitors allowed till 8 PM"
  biometricGate: boolean;
  smokingAlcoholAllowed: boolean;
  nightOutPermitRequired: boolean;
  quietHours: string; // e.g., "11:00 PM - 06:00 AM"
  lateEntryFine?: string;
}

export interface LandmarkProximity {
  name: string;
  type: 'coaching' | 'metro' | 'tourist' | 'hospital' | 'railway' | 'college';
  distanceKm: number;
  walkingMinutes: number;
  drivingMinutes: number;
}

export interface Review {
  id: string;
  authorName: string;
  authorRole: string; // e.g., "IIT-JEE Student @ Allen", "Backpacker from Germany", "Software Dev @ Infosys"
  rating: number; // overall 1-5
  foodRating: number;
  cleanlinessRating: number;
  safetyRating: number;
  wifiRating: number;
  comment: string;
  stayDuration: string; // e.g. "Stayed 8 months", "Stayed 3 nights"
  verifiedTenant: boolean;
  date: string;
  helpfulCount: number;
  ownerReply?: {
    text: string;
    date: string;
  };
}

export interface MessMenuDay {
  day: string;
  breakfast: string;
  lunch: string;
  eveningSnacks: string;
  dinner: string;
  specialHighlight?: string; // e.g. "Rajasthani Dal Baati Churma" or "Paneer Butter Masala"
}

export interface HostelListing {
  id: string;
  name: string;
  tagline: string;
  category: StayCategory;
  gender: GenderAllowed;
  zone: JaipurZone;
  zoneDisplayName: string;
  address: string;
  landmark: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  overallRating: number;
  reviewCount: number;
  images: {
    cover: string;
    rooms: string[];
    mess: string[];
    studyRoom?: string;
    washroom: string[];
    exterior: string;
  };
  rooms: RoomOption[];
  pricing: PricingBreakdown;
  amenities: string[]; // list of amenity IDs or names
  rules: HouseRules;
  landmarks: LandmarkProximity[];
  messMenu?: MessMenuDay[];
  fssaiNumber?: string;
  fssaiRating?: number;
  policeVerified: boolean;
  physicallyInspected: boolean;
  owner: {
    id: string;
    name: string;
    phone: string;
    whatsapp: string;
    isSuperHost: boolean;
    responseTime: string;
    avatar: string;
  };
  featured: boolean;
  discountOffer?: string; // e.g., "Flat ₹1000 off on 1st month rent"
  availableFrom: string;
  viewCount: number;
  description: string;
}

export interface VisitBooking {
  id: string;
  hostelId: string;
  hostelName: string;
  hostelAddress: string;
  hostelImage: string;
  seekerName: string;
  seekerPhone: string;
  seekerEmail: string;
  targetCategory: StayCategory;
  visitDate: string;
  visitTimeSlot: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  tokenNumber: string;
  createdAt: string;
  notes?: string;
}

export interface DirectChatMessage {
  id: string;
  conversationId: string;
  senderRole: 'seeker' | 'owner';
  senderName: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface RoommateCandidate {
  id: string;
  name: string;
  age: number;
  hometown: string;
  coachingOrCompany: string; // e.g. "Allen Sangyan - NEET Dropper", "Genpact SEZ"
  targetExam: string;
  studySchedule: 'night_owl' | 'early_bird' | 'balanced';
  foodPreference: 'pure_veg' | 'eggetarian' | 'non_veg';
  cleanliness: 'super_tidy' | 'moderate' | 'relaxed';
  acPreference: 'ac_always' | 'economy_cooler' | 'flexible';
  budgetMax: number;
  bio: string;
  avatar: string;
}

export interface FilterState {
  searchQuery: string;
  zone: string;
  category: string;
  gender: string;
  sharingType: string;
  minPrice: number;
  maxPrice: number;
  amenities: string[];
  maxCurfewMinutes: number; // e.g., 0 for no curfew, or 570 for 9:30 PM
  verifiedOnly: boolean;
  messIncludedOnly: boolean;
  sortBy: 'recommended' | 'price_low' | 'price_high' | 'rating' | 'distance';
  coachingProximity: string; // specific institute like 'allen' | 'motion' | 'pw'
}
