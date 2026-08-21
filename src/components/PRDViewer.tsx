import React, { useState } from 'react';
import { 
  FileText, 
  Layers, 
  Database, 
  Milestone, 
  Sparkles, 
  CheckCircle2, 
  Copy, 
  Check, 
  Download, 
  ShieldCheck, 
  MapPin, 
  Zap, 
  Utensils, 
  Users, 
  ArrowRight,
  Code2,
  Server,
  Smartphone,
  Cloud
} from 'lucide-react';

export const PRDViewer: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'prd' | 'tech_stack' | 'database' | 'roadmap' | 'moat_features'>('prd');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, sectionKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionKey);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const FULL_PRD_MARKDOWN = `# PinkCity Stays - Product Requirements Document (PRD)
**Version:** 1.0 (MVP to V2.0 Specification)
**Target Region:** Jaipur, Rajasthan, India
**Demographics:** IIT-JEE/NEET/Govt Exam Students, Working IT Professionals, Short-Term Backpackers

---

## 1. Executive Summary & Problem Statement
Jaipur attracts over 150,000+ students annually to premier coaching hubs (Gopalpura Bypass, Pratap Nagar, Mansarovar) and 2M+ domestic and international backpackers.
### Key Market Pain Points:
1. **Opaque & Predatory Brokerage Cartels:** Local brokers charge 50%-100% of the first month's rent without verifying property hygiene or security.
2. **Hidden Electricity & Sub-meter Scams:** Landlords quote low base rent (₹6,000/mo) but charge inflated commercial electricity rates (₹14-16/unit) and unannounced maintenance fines.
3. **Unverified Mess Food & Water Quality:** False claims about "nutritious home-cooked food", resulting in frequent student illnesses and dropout stress.
4. **Safety & Curfew Ambiguity for Female Students:** Confusing visitor policies, absence of verified wardens, and lack of biometric audit trails.

---

## 2. User Roles & Core Workflows

### Role A: The Seeker (Student / Professional / Backpacker)
- **Discovery:** Filter by proximity to specific coaching institutes (e.g. within 500m of Allen Sangyan / PW Vidyapeeth / Motion) or tourist hubs (Hawa Mahal, C-Scheme).
- **Transparency Engine:** Full price calculator (Rent + Security Deposit + Metered Electricity Estimate + Mess + Laundry).
- **Physical Visit Pass:** Instant QR token generation with zero-brokerage direct landlord contact and directions.
- **AI Compatibility Matcher:** Find study-compatible roommates based on wake/sleep cycle, diet, and exam focus.

### Role B: The Hostel Owner / PG Manager
- **Inventory & Bed Management:** Track single, double, triple room occupancy in real-time.
- **Listing Transparency Verification:** Upload FSSAI mess certificate, electricity meter rate, weekly mess menu, and house curfew rules.
- **Lead & Visit Management:** Accept or reschedule physical visit requests, chat directly with verified seekers.
- **Monthly Sub-meter Invoicing:** Compute accurate electricity charges based on sub-meter photo logs.

### Role C: Platform Admin & Moderation Team
- **Physical & Document Verification:** Review landlord Aadhaar, property ownership/lease, and FSSAI mess hygiene registration.
- **Dispute Resolution & Deposit Escrow:** Mediate lock-in security deposit refund claims.
- **Platform Analytics:** Real-time demand tracking across Jaipur coaching clusters.
`;

  return (
    <div id="prd-viewer-container" className="bg-white text-slate-800 rounded-3xl border border-rose-100 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-xs">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Jaipur Hostel Finder: PRD & Architecture Engine</h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-bold">
                Production Ready
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Comprehensive Product Requirements, Tech Stack, Database Schemas, & Moat Features
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="copy-prd-markdown-btn"
            onClick={() => copyToClipboard(FULL_PRD_MARKDOWN, 'full_prd')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700 transition-colors border border-rose-200 shadow-xs"
          >
            {copiedSection === 'full_prd' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedSection === 'full_prd' ? 'Copied Full PRD!' : 'Copy PRD Markdown'}
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors"
            >
              Close
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 bg-slate-50/70 px-6 gap-2 overflow-x-auto">
        {[
          { id: 'prd', label: '1. PRD & User Stories', icon: FileText },
          { id: 'tech_stack', label: '2. Recommended Tech Stack', icon: Layers },
          { id: 'database', label: '3. Database Schema (SQL/JSON)', icon: Database },
          { id: 'roadmap', label: '4. MVP to V2.0 Roadmap', icon: Milestone },
          { id: 'moat_features', label: '5. Indian Market Moat Features', icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`prd-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-3.5 px-3 border-b-2 text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'border-rose-600 text-rose-600 bg-white shadow-xs'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm leading-relaxed text-slate-600">
        {/* TAB 1: PRD */}
        {activeTab === 'prd' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100">
              <h3 className="text-base font-bold text-rose-700 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Strategic Context: The Jaipur Student & Backpacker Ecosystem
              </h3>
              <p className="text-xs text-slate-700 leading-normal">
                Jaipur serves as Western India's primary educational alternative to Kota, with major institutional clusters in 
                <strong className="text-slate-900"> Gopalpura Bypass</strong> (Allen, Motion, PW, Unacademy), 
                <strong className="text-slate-900"> Pratap Nagar RHB Coaching Hub</strong> (Rajasthan's ₹250 Cr dedicated coaching city), and 
                <strong className="text-slate-900"> Mansarovar</strong>. Simultaneously, Jaipur's UNESCO Walled City and C-Scheme are prime destinations for international digital nomads and domestic backpackers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                  <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-black">1</span>
                  Seeker Persona (Student/Tourist)
                </div>
                <ul className="text-xs space-y-2 text-slate-600">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Walking-Radius Search:</strong> Locate stays within 5-10 min walk of specific Allen/PW batches.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Transparent Cost Breakdown:</strong> Avoid hidden ₹15/unit electric billing surcharges.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Mess Thali Transparency:</strong> View real weekly menus and FSSAI hygiene ratings.</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                  <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-black">2</span>
                  Hostel Owner (PG Manager)
                </div>
                <ul className="text-xs space-y-2 text-slate-600">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Direct Leads & Zero Brokerage:</strong> Receive pre-qualified student visits without 1-month broker fees.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Verified Badge Credibility:</strong> Showcase police-verification and FSSAI certified mess status.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Automated Inquiries:</strong> Handle batch scheduling for JEE/NEET summer intake waves.</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                  <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-black">3</span>
                  Platform Admin
                </div>
                <ul className="text-xs space-y-2 text-slate-600">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Physical Verification Field Agent Audits:</strong> Verify room dimensions, geysers, and food hygiene.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Anti-Fraud Protection:</strong> Flag duplicate fake photos or misleading prices.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Security Deposit Escrow:</strong> Mediate refund disputes when students vacate after exams.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <h4 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-3">Key Functional Specifications</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block mb-1">FS-01: Jaipur Micro-Hub Geofencing</strong>
                  <p className="text-slate-600">Calculates real walking times to specific institutes: Allen Sangyan 1-4, Motion Drone, PW Vidyapeeth, Unacademy, JECRC Sitapura, MNIT Malviya Nagar.</p>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block mb-1">FS-02: Transparent Price Model Engine</strong>
                  <p className="text-slate-600">Explicitly segregates Rent + Security Deposit + Metered Unit Rate (₹/kWh) + Mess Charge + Laundry. Strict penalty for unlisted surprise charges.</p>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block mb-1">FS-03: QR-Verified Physical Visit Pass</strong>
                  <p className="text-slate-600">Generates unique token and SMS directions to student and owner. Notifies owner via WhatsApp with seeker's target batch details.</p>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block mb-1">FS-04: Curfew & Biometric Transparency</strong>
                  <p className="text-slate-600">Clear display of gate closing times, visitor policy for parents vs friends, late fines, and biometric automated alerts.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TECH STACK */}
        {activeTab === 'tech_stack' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-rose-600 font-bold">
                  <Smartphone className="w-5 h-5" /> Mobile & Client Layer (Cross-Platform)
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Mobile Framework:</strong> React Native / Expo (or Flutter) for iOS & Android
                    <p className="text-slate-600 mt-1">Single codebase supporting offline caching for offline student campus usage.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Web App (PWA):</strong> React 19 + TypeScript + Tailwind CSS + Motion
                    <p className="text-slate-600 mt-1">Ultra-fast loading on mobile 4G/5G connections across Jaipur.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Maps & Navigation:</strong> Google Maps Platform JavaScript SDK & Places API
                    <p className="text-slate-600 mt-1">Distance Matrix API for walking/driving time from coaching institutes.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-blue-600 font-bold">
                  <Server className="w-5 h-5" /> Backend & Database Layer
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Backend Server:</strong> Node.js (Express / NestJS) or Go (Golang)
                    <p className="text-slate-600 mt-1">RESTful & WebSocket architecture for direct real-time chat and visit pass notifications.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Primary Database:</strong> PostgreSQL + PostGIS Extension
                    <p className="text-slate-600 mt-1">PostGIS enables hyper-accurate geospatial queries (e.g. <code>ST_DWithin</code> radius filtering from coaching hubs).</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Caching & State:</strong> Redis
                    <p className="text-slate-600 mt-1">Sub-millisecond caching of popular Jaipur zone listings and session tokens.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-emerald-600 font-bold">
                  <Cloud className="w-5 h-5" /> Cloud, Storage & Communication
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Cloud Host:</strong> Google Cloud Platform (Cloud Run / GKE + Cloud SQL)
                    <p className="text-slate-600 mt-1">Containerized auto-scaling during peak April-July admission intake rush.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Object Storage:</strong> Google Cloud Storage / AWS S3 with CloudFront CDN
                    <p className="text-slate-600 mt-1">Optimized WebP compressed hostel photos and video walk-through tours.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Notifications & SMS:</strong> Firebase Cloud Messaging (FCM) + Gupshup / Fast2SMS
                    <p className="text-slate-600 mt-1">Instant WhatsApp notification to PG owner when a student books a visit.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-purple-600 font-bold">
                  <Zap className="w-5 h-5" /> AI & Indian Payments Infrastructure
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">AI Intelligence:</strong> Google Gemini 3.7 Flash API (Server-side)
                    <p className="text-slate-600 mt-1">Powering Padharo AI Assistant, Roommate Compatibility Matcher, and Mess Review synthesizers.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900">Payment Gateway:</strong> Razorpay / Cashfree UPI Intent
                    <p className="text-slate-600 mt-1">UPI, RuPay, Net Banking for token booking fee and security deposit escrow holding.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DATABASE SCHEMA */}
        {activeTab === 'database' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-4 h-4 text-rose-600" /> Relational PostgreSQL & PostGIS Schema Architecture
              </h3>
              <button
                onClick={() => copyToClipboard(SQL_SCHEMA_SNIPPET, 'sql_schema')}
                className="text-xs flex items-center gap-1 text-rose-700 hover:text-rose-800 font-bold bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 shadow-xs"
              >
                {copiedSection === 'sql_schema' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                {copiedSection === 'sql_schema' ? 'Copied SQL!' : 'Copy SQL Schema'}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-100 shadow-inner">
              <pre className="text-slate-200">{SQL_SCHEMA_SNIPPET}</pre>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-xs">
              <h4 className="text-xs font-bold text-rose-700 uppercase tracking-wider">JSON Data Models Structure</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-900 font-bold block mb-1">Users Table</span>
                  <code className="text-slate-600 text-[11px] block">
                    id, role ('seeker'|'owner'|'admin'), full_name, phone, email, whatsapp_number, student_profile (coaching_target, batch_time), is_phone_verified, created_at
                  </code>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-900 font-bold block mb-1">Hostels Table</span>
                  <code className="text-slate-600 text-[11px] block">
                    id, owner_id, name, category, gender_type, zone, address, geo_location (POINT), fssai_license, electric_unit_rate, curfew_time, is_police_verified, is_published
                  </code>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-900 font-bold block mb-1">Bookings & Visits Table</span>
                  <code className="text-slate-600 text-[11px] block">
                    id, hostel_id, seeker_id, visit_date, time_slot, token_qr_code, status ('scheduled'|'visited'|'converted'|'cancelled'), target_room_type, created_at
                  </code>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-4">
            {[
              {
                phase: 'Phase 1: MVP Core (Weeks 1 - 4)',
                focus: 'Jaipur Coaching Hub Seeker Experience & Owner Onboarding',
                milestones: [
                  'Map & Search engine with Jaipur zone filters (Gopalpura, Mansarovar, Pratap Nagar, MI Road, C-Scheme).',
                  'High-res photo galleries, transparent pricing breakdown (rent + security deposit + electricity ₹/unit).',
                  'Instant "Schedule a Free Visit" with QR visit pass generation & WhatsApp notification.',
                  'Direct Chat between seekers and hostel managers.',
                  'Owner portal: add property, upload images, manage room occupancy & rules.',
                  'Admin Hub: Approve/Reject listings and verify FSSAI/Aadhaar documents.',
                ],
                tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
              },
              {
                phase: 'Phase 2: Trust & Intelligence Engine (Weeks 5 - 8)',
                focus: 'Student Trust Verification & AI Assistant',
                milestones: [
                  'Google Maps Distance Matrix for accurate walking minutes to Allen, Motion, PW, and Metro.',
                  'Padharo AI: Natural language hostel advisor and coaching batch commute analyzer.',
                  'Verified Tenant Reviews system (verified through visit OTP confirmation).',
                  'Mess food daily menu tracker & Sunday special meal logs.',
                  'AI Roommate Compatibility Matcher based on study hours, hygiene, and diet.',
                ],
                tagColor: 'bg-blue-50 text-blue-700 border-blue-200'
              },
              {
                phase: 'Phase 3: Monetization & Transaction Layer (Weeks 9 - 12)',
                focus: 'Escrow Booking, Sub-meter Billing & Featured Placements',
                milestones: [
                  'Token deposit booking via UPI / Razorpay with 48-hour cancellation guarantee.',
                  'Automated sub-meter electricity photo logger and monthly rent invoice generation.',
                  'Owner premium subscription: Featured badge, top-of-search ranking, verified video badge.',
                  'Parent Companion Mode: Receive biometric check-in alerts and pay monthly mess bills directly.',
                ],
                tagColor: 'bg-purple-50 text-purple-700 border-purple-200'
              },
              {
                phase: 'Phase 4: V2.0 Smart Living Ecosystem (Months 4+)',
                focus: 'Expansion Across Rajasthan Education Hubs (Kota, Sikar, Jodhpur)',
                milestones: [
                  'Multi-city expansion: Replicating Jaipur architecture for Kota (Landmark/Vigyan Nagar) and Sikar.',
                  'Smart IoT Door lock & Biometric attendance synchronization with parent app.',
                  'Coaching tie-ups: Integrated hostel selection directly at Allen / PW counseling desks.',
                  'Community marketplace: Buy/Sell secondhand NCERT, HC Verma, and study lamps between alumni.',
                ],
                tagColor: 'bg-rose-50 text-rose-700 border-rose-200'
              }
            ].map((p, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{p.phase}</span>
                  <span className={`text-[11px] px-2.5 py-0.5 rounded-full border font-bold ${p.tagColor}`}>
                    {p.focus}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                  {p.milestones.map((m, mIdx) => (
                    <div key={mIdx} className="flex items-start gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: UNIQUE MOAT FEATURES */}
        {activeTab === 'moat_features' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              <strong className="font-bold">Why generic real-estate apps (MagicBricks, 99acres, Housing) fail in Tier-2 Indian student hubs:</strong>
              <p className="mt-1 text-slate-700">
                Generic portals are cluttered with spam brokers, do not verify daily mess food hygiene, hide electricity surcharges, and lack coaching-institute-specific walking routes. Here are the 5 core differentiators designed for Jaipur:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                  <Utensils className="w-4 h-4" /> 1. FSSAI & Weekly "Jaipur Thali" Transparency Log
                </div>
                <p className="text-xs text-slate-600">
                  Mess food is the #1 reason students vacate PGs. The app displays real daily weekly menus (including authentic Sunday Dal Baati Churma, pure ghee roti count), verified FSSAI registration numbers, and real-time student food ratings.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                  <Zap className="w-4 h-4" /> 2. Electric Sub-Meter Rate Transparency Calculator
                </div>
                <p className="text-xs text-slate-600">
                  Prevents landlords from shocking students with ₹16/unit bills. Every listing declares exact government-approved unit rate (e.g. ₹9.5 - ₹11/unit) and an AI simulator estimates monthly summer AC vs winter power cost.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                  <MapPin className="w-4 h-4" /> 3. Allen / PW Coaching Campus Walking-Radar
                </div>
                <p className="text-xs text-slate-600">
                  Students don't search by "Jaipur South". They search by "Sangyan-1", "Satyarth", "PW Vidyapeeth Gopalpura", or "RHB Coaching Hub". Real walking route lines show safe, well-lit street paths under 500m.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-purple-600 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" /> 4. Zero-Brokerage Guaranteed Physical Visit Pass
                </div>
                <p className="text-xs text-slate-600">
                  Direct digital pass with instant QR code. Locks in zero-brokerage direct contact with verified owner/resident warden, preventing street touts from intercepting students at bus stands and railway stations.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 md:col-span-2 shadow-xs">
                <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                  <Users className="w-4 h-4" /> 5. AI Study Habit & Exam Compatibility Roommate Matcher
                </div>
                <p className="text-xs text-slate-600">
                  Pairs students based on target exam (JEE 2026 dropper vs NEET vs UPSC), study cycles (Night Owl vs 5 AM Early Bird), silence requirements, and native hometown comfort (e.g. Shekhawati, Marwar, Gujarat, Delhi).
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100 bg-white flex flex-wrap items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Architectural Specification: Aligned with GCP & Indian Tier-2 Real Estate Compliance</span>
        </div>
        <button
          onClick={() => copyToClipboard(FULL_PRD_MARKDOWN, 'footer_copy')}
          className="text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1"
        >
          {copiedSection === 'footer_copy' ? 'PRD Copied!' : 'Export Full Specification'}
        </button>
      </div>
    </div>
  );
};

const SQL_SCHEMA_SNIPPET = `-- ==========================================
-- PinkCity Stays Database Schema (PostgreSQL)
-- ==========================================

CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table (Seekers, Owners, Admins)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role VARCHAR(20) NOT NULL CHECK (role IN ('seeker', 'owner', 'admin')),
    full_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15) UNIQUE NOT NULL,
    whatsapp_number VARCHAR(15),
    email VARCHAR(120) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    is_phone_verified BOOLEAN DEFAULT FALSE,
    is_police_verified BOOLEAN DEFAULT FALSE,
    student_meta JSONB, -- { target_exam: 'IIT-JEE', coaching: 'Allen Sangyan', batch_shift: 'Morning' }
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Hostels & PGs Table
CREATE TABLE hostels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    tagline VARCHAR(255),
    category VARCHAR(30) NOT NULL CHECK (category IN ('student_pg', 'professional_coliving', 'backpacker_hostel')),
    gender_allowed VARCHAR(15) NOT NULL CHECK (gender_allowed IN ('boys', 'girls', 'coed')),
    zone VARCHAR(50) NOT NULL, -- 'gopalpura_bypass', 'mansarovar', 'pratap_nagar', 'old_city_hawa_mahal', etc.
    address TEXT NOT NULL,
    landmark_desc VARCHAR(255),
    coordinates GEOMETRY(Point, 4326) NOT NULL, -- Lat/Lng for spatial radius queries
    fssai_license_no VARCHAR(30),
    fssai_rating NUMERIC(2, 1),
    electric_unit_rate NUMERIC(5, 2) DEFAULT 10.00, -- Rate per kWh in INR
    curfew_time VARCHAR(50) DEFAULT '10:00 PM',
    visitor_policy TEXT,
    biometric_entry BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    featured_rank INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Room Inventory Table
CREATE TABLE hostel_rooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hostel_id UUID NOT NULL REFERENCES hostels(id) ON DELETE CASCADE,
    sharing_type VARCHAR(20) NOT NULL CHECK (sharing_type IN ('single', 'double', 'triple', 'four_sharing', 'dormitory')),
    room_name VARCHAR(80),
    monthly_rent INT NOT NULL,
    daily_tariff INT, -- For short-term backpackers
    security_deposit INT NOT NULL,
    total_beds INT NOT NULL,
    available_beds INT NOT NULL,
    has_attached_washroom BOOLEAN DEFAULT TRUE,
    has_ac BOOLEAN DEFAULT TRUE,
    has_balcony BOOLEAN DEFAULT FALSE,
    room_photos TEXT[]
);

-- 4. Visits & Booking Requests Table
CREATE TABLE visit_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hostel_id UUID NOT NULL REFERENCES hostels(id) ON DELETE CASCADE,
    seeker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    visit_date DATE NOT NULL,
    time_slot VARCHAR(30) NOT NULL,
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'visited', 'converted', 'cancelled')),
    token_code VARCHAR(12) UNIQUE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Verified Reviews Table
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hostel_id UUID NOT NULL REFERENCES hostels(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    overall_rating NUMERIC(2, 1) NOT NULL CHECK (overall_rating BETWEEN 1.0 AND 5.0),
    food_rating NUMERIC(2, 1),
    cleanliness_rating NUMERIC(2, 1),
    safety_rating NUMERIC(2, 1),
    comment TEXT NOT NULL,
    is_verified_tenant BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Geospatial Index for 1-click Radius Queries
CREATE INDEX idx_hostels_geo ON hostels USING GIST(coordinates);`;
