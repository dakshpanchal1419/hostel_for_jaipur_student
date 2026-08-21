import React from 'react';
import { 
  Building2, 
  MapPin, 
  Sparkles, 
  FileText, 
  Users, 
  Heart, 
  ShieldCheck, 
  Compass, 
  UserCheck, 
  PlusCircle, 
  Layers
} from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenPRD: () => void;
  onOpenAiAdvisor: () => void;
  onOpenRoommateFinder: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  compareCount: number;
  onOpenCompare: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  onOpenPRD,
  onOpenAiAdvisor,
  onOpenRoommateFinder,
  favoritesCount,
  onOpenFavorites,
  compareCount,
  onOpenCompare,
}) => {
  return (
    <header id="main-app-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-sm transition-colors">
      {/* Top micro-bar for Jaipur locality badge */}
      <div className="bg-gradient-to-r from-rose-500 via-orange-500 to-rose-600 text-white text-[11px] font-semibold py-1 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-white animate-ping"></span>
        <span>Padharo Sa! Verified Jaipur Student PGs & Backpacker Hostels • Zero Brokerage Direct Landlord Connect</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & City Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-400 flex items-center justify-center text-white font-black text-xl shadow-md shadow-rose-500/20 rotate-2">
              J
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl font-black text-rose-600 tracking-tight">
                  Padharo Jaipur <span className="text-slate-400 font-light text-xs tracking-normal hidden sm:inline">Hostel & PG Finder</span>
                </h1>
              </div>
              <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3 text-rose-500" /> Gopalpura • Mansarovar • Pratap Nagar • Old City
              </p>
            </div>
          </div>

          {/* Center: Quick Utility Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              id="header-open-ai-advisor-btn"
              onClick={onOpenAiAdvisor}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 text-xs font-bold shadow-sm transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              Padharo AI Advisor
            </button>

            <button
              id="header-open-roommate-finder-btn"
              onClick={onOpenRoommateFinder}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-blue-500" />
              Roommate Matcher
            </button>

            <button
              id="header-open-prd-btn"
              onClick={onOpenPRD}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              PRD & Specs
            </button>
          </div>

          {/* Right Side: Role Selector & Saved Items */}
          <div className="flex items-center gap-2.5">
            {/* Compare Drawer Trigger */}
            {compareCount > 0 && (
              <button
                id="header-compare-btn"
                onClick={onOpenCompare}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold shadow-sm"
              >
                <Layers className="w-3.5 h-3.5 text-rose-500" />
                <span>Compare ({compareCount})</span>
              </button>
            )}

            {/* Saved Favorites Trigger */}
            <button
              id="header-favorites-btn"
              onClick={onOpenFavorites}
              className="relative p-2 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 transition-colors"
              title="Saved Hostels"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Role Switcher Pills */}
            <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 flex items-center text-xs">
              <button
                id="role-btn-seeker"
                onClick={() => onRoleChange('seeker')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  currentRole === 'seeker'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Seeker</span>
              </button>

              <button
                id="role-btn-owner"
                onClick={() => onRoleChange('owner')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  currentRole === 'owner'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Owner</span>
              </button>

              <button
                id="role-btn-admin"
                onClick={() => onRoleChange('admin')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  currentRole === 'admin'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
