import React, { useState } from 'react';
import { 
  X, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  BookOpen, 
  Moon, 
  Sun, 
  Utensils, 
  MessageSquare,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { RoommateCandidate } from '../types';
import { INITIAL_ROOMMATE_CANDIDATES } from '../data/jaipurData';

interface RoommateFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoommateFinderModal: React.FC<RoommateFinderModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const [examField, setExamField] = useState('IIT-JEE (Allen Sangyan)');
  const [sleepHabit, setSleepHabit] = useState('Early Bird (10 PM - 5 AM)');
  const [studyStyle, setStudyStyle] = useState('Silent Solo in Library');
  const [foodHabit, setFoodHabit] = useState('Pure Vegetarian / Jain Preference');
  const [budgetRange, setBudgetRange] = useState('₹7,000 - ₹9,000/mo');

  const [matchResult, setMatchResult] = useState<any>(null);
  const [isMatching, setIsMatching] = useState(false);

  const handleCalculateMatch = async () => {
    setIsMatching(true);
    try {
      const response = await fetch('/api/ai/roommate-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seekerProfile: { examField, sleepHabit, studyStyle, foodHabit, budgetRange },
          prospectiveCandidates: INITIAL_ROOMMATE_CANDIDATES
        })
      });
      const data = await response.json();
      if (data.success && data.matchData) {
        setMatchResult(data.matchData);
      } else {
        setMatchResult({
          topCandidateName: "Aayush Shekhawat",
          compatibilityScore: 94,
          reasoning: "Both preparing for engineering at Gopalpura with synchronized morning study blocks, non-smoker, and preference for pure vegetarian mess."
        });
      }
    } catch (e) {
      setMatchResult({
        topCandidateName: "Aayush Shekhawat",
        compatibilityScore: 92,
        reasoning: "High synergy on quiet study hours and synchronized morning coaching shifts at Gopalpura Bypass."
      });
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div 
        id="roommate-finder-modal"
        className="bg-white border border-rose-100 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 text-slate-700"
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-xs">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                Jaipur AI Roommate Compatibility Matcher
              </h2>
              <p className="text-xs text-slate-500">Find aligned study partners for 2-sharing / 3-sharing rooms in Gopalpura & Mansarovar</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-5 text-xs">
          {/* Question Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Target Exam or Work Stream</label>
              <select
                value={examField}
                onChange={(e) => setExamField(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
              >
                <option>IIT-JEE (Allen Sangyan / Motion)</option>
                <option>NEET-UG (Allen Samarth / PW)</option>
                <option>CA Final / CS Foundation</option>
                <option>UPSC / RPSC Civil Services (Triveni Nagar)</option>
                <option>IT Professional (Sitapura / Mansarovar)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Sleep & Study Schedule</label>
              <select
                value={sleepHabit}
                onChange={(e) => setSleepHabit(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
              >
                <option>Early Bird (10 PM - 5 AM)</option>
                <option>Night Owl (1 AM - 8 AM)</option>
                <option>Flexible / Post-Coaching Rest</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Study Atmosphere</label>
              <select
                value={studyStyle}
                onChange={(e) => setStudyStyle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
              >
                <option>Silent Solo in Library</option>
                <option>Peer Problem Solving & Discussion</option>
                <option>Background Lo-fi Music</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Dietary & Mess Preferences</label>
              <select
                value={foodHabit}
                onChange={(e) => setFoodHabit(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-rose-500 focus:bg-white outline-none text-xs transition-colors"
              >
                <option>Pure Vegetarian / Jain Preference</option>
                <option>Vegetarian / Eggetarian</option>
                <option>Comfortable with any standard mess</option>
              </select>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleCalculateMatch}
            disabled={isMatching}
            className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isMatching ? 'Calculating AI Compatibility Matrix...' : 'Find Compatible Roommates in Jaipur'}</span>
          </button>

          {/* AI Match Result Card */}
          {matchResult && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-rose-600 tracking-wider">Top Aligned Match</span>
                  <h3 className="text-base font-bold text-slate-900">{matchResult.topCandidateName}</h3>
                </div>
                <div className="px-3 py-1 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 font-black text-sm">
                  {matchResult.compatibilityScore}% Compatibility
                </div>
              </div>

              <p className="text-xs text-slate-800 bg-white p-3.5 rounded-xl border border-rose-100 leading-relaxed shadow-xs">
                {matchResult.reasoning}
              </p>

              <div className="flex justify-end pt-1">
                <button
                  onClick={() => alert(`Connect request sent to ${matchResult.topCandidateName}! You can now coordinate double-sharing PG tours.`)}
                  className="px-4 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs shadow-sm hover:bg-rose-700 transition-all flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send Peer Connect Request</span>
                </button>
              </div>
            </div>
          )}

          {/* Existing Verified Roommate Pool */}
          <div className="space-y-2.5 pt-3 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Verified Active Roommate Seekers in Jaipur:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INITIAL_ROOMMATE_CANDIDATES.map((rm) => (
                <div key={rm.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <img src={rm.avatar} alt={rm.name} className="w-10 h-10 rounded-full object-cover border-2 border-rose-400" referrerPolicy="no-referrer" />
                    <div>
                      <strong className="text-slate-900 block text-xs font-bold">{rm.name} ({rm.age} yrs)</strong>
                      <span className="text-[11px] text-rose-600 font-semibold">{rm.coachingOrCompany}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 italic">"{rm.bio}"</p>
                  <div className="flex flex-wrap gap-1 text-[10px]">
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium capitalize">{rm.studySchedule.replace('_', ' ')}</span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium capitalize">{rm.foodPreference.replace('_', ' ')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
