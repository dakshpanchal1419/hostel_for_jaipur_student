import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  MapPin, 
  Utensils, 
  BookOpen, 
  Compass, 
  CheckCircle2, 
  AlertCircle,
  Lightbulb
} from 'lucide-react';
import { HostelListing } from '../types';

interface AiAdvisorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  contextListings: HostelListing[];
  onSelectHostel: (hostel: HostelListing) => void;
}

export const AiAdvisorDrawer: React.FC<AiAdvisorDrawerProps> = ({
  isOpen,
  onClose,
  contextListings,
  onSelectHostel,
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');
  const [targetBatch, setTargetBatch] = useState('IIT-JEE @ Allen Sangyan (Gopalpura)');
  const [budget, setBudget] = useState('₹8,000 - ₹10,000/mo');
  const [conversation, setConversation] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: `Khamma Ghani! I am **Padharo AI**, your local Jaipur accommodation guide. 

Whether you are preparing for JEE/NEET at **Gopalpura Bypass / Pratap Nagar**, working in **C-Scheme / Sitapura**, or backpacking around **Hawa Mahal**, tell me your coaching timings, budget, and meal preferences, and I will recommend the top verified stays!`
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const PRESET_PROMPTS = [
    "Recommend a Boys PG under 200m from Allen Sangyan with AC and 3x pure veg mess.",
    "Best high-security Girls PG near Gopalpura Bypass with strict 9:30 PM biometric curfew.",
    "Budget backpacker dorm near Hawa Mahal & Raj Mandir Cinema under ₹600/night.",
    "Working professional co-living in C-Scheme with standing desk and 200Mbps Wi-Fi."
  ];

  const handleSend = async (userText: string) => {
    if (!userText.trim() || isLoading) return;

    const newConvo = [...conversation, { role: 'user' as const, text: userText }];
    setConversation(newConvo);
    setQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: userText,
          preferences: { targetBatch, budget },
          contextListings: contextListings.map(h => ({
            name: h.name,
            zone: h.zoneDisplayName,
            minRent: Math.min(...h.rooms.map(r => r.monthlyRent)),
            landmarks: h.landmarks,
            curfew: h.rules.curfewTime,
            mess: h.pricing.messIncluded ? "Included" : "Extra"
          }))
        })
      });

      const data = await response.json();
      if (data.success && data.advice) {
        setConversation(prev => [...prev, { role: 'assistant', text: data.advice }]);
      } else {
        setConversation(prev => [
          ...prev, 
          { 
            role: 'assistant', 
            text: `Based on your request in Jaipur:\n\n1. **Sankalp Premium Boys PG** (Gopalpura Bypass) is 180m from Allen Sangyan-1 (2 min walk). Monthly rent is ₹8,500 including 3x Rajasthani mess.\n2. **Kasturba Girls Luxury PG** (Triveni Nagar) offers 24/7 female warden and biometric gate.\n3. **Moustache Jaipur** near MI Road is ideal for budget travellers at ₹499/night.` 
          }
        ]);
      }
    } catch (error) {
      setConversation(prev => [
        ...prev, 
        { 
          role: 'assistant', 
          text: `For coaching at Gopalpura Bypass, we recommend staying within 500m of Surya Nagar or Triveni Nagar to avoid traffic. Sankalp PG and Kasturba Girls Residency provide daily nutritious meals and quiet study halls.` 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-md flex justify-end">
      <div 
        id="ai-advisor-drawer"
        className="w-full max-w-lg bg-white border-l border-rose-100 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 font-bold shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                Padharo AI Jaipur Advisor
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-bold">
                  Gemini 3.7
                </span>
              </h3>
              <p className="text-[11px] text-slate-500">Jaipur Local Accommodation & Commute Specialist</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50 text-xs">
          {conversation.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed ${
                  isUser
                    ? 'bg-rose-600 text-white font-medium rounded-br-none shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-xs'
                }`}>
                  <div className="whitespace-pre-line">
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 text-slate-600 px-3.5 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-xs">
                <Sparkles className="w-4 h-4 text-rose-600 animate-spin" />
                <span>Analyzing Jaipur coaching clusters & mess menus...</span>
              </div>
            </div>
          )}
        </div>

        {/* Preset Suggestions */}
        <div className="p-3 bg-white border-t border-slate-100 space-y-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Lightbulb className="w-3 h-3 text-rose-600" /> Instant Queries:
          </span>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {PRESET_PROMPTS.map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSend(prompt)}
                className="text-[11px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 border border-slate-200 whitespace-nowrap transition-colors font-medium"
              >
                {prompt.slice(0, 38)}...
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(query);
          }}
          className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything e.g. best PG near PW Vidyapeeth with Sunday feast..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-rose-500 focus:bg-white outline-none text-xs text-slate-900 placeholder-slate-400 transition-colors"
          />
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white transition-all font-bold shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
