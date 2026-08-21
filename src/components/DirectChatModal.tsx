import React, { useState } from 'react';
import { 
  X, 
  Send, 
  MessageSquare, 
  Phone, 
  Check, 
  CheckCheck, 
  Sparkles, 
  ShieldCheck,
  Building2
} from 'lucide-react';
import { HostelListing, DirectChatMessage } from '../types';

interface DirectChatModalProps {
  hostel: HostelListing | null;
  onClose: () => void;
}

export const DirectChatModal: React.FC<DirectChatModalProps> = ({
  hostel,
  onClose,
}) => {
  if (!hostel) return null;

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<DirectChatMessage[]>([
    {
      id: 'm1',
      conversationId: hostel.id,
      senderRole: 'owner',
      senderName: hostel.owner.name,
      message: `Namaste! I am ${hostel.owner.name}, manager of ${hostel.name}. How can I assist you with room availability or mess timings?`,
      timestamp: 'Just now',
      isRead: true,
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const QUICK_QUESTIONS = [
    "Is double sharing AC room vacant for next session?",
    "What is the exact electricity rate per unit?",
    "Can parents stay for 1 day during coaching admission?",
    "What are the mess timings for morning coaching batch?",
  ];

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: DirectChatMessage = {
      id: `msg-${Date.now()}`,
      conversationId: hostel.id,
      senderRole: 'seeker',
      senderName: 'You (Seeker)',
      message: text,
      timestamp: 'Just now',
      isRead: true,
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate smart landlord reply after 1.2s
    setTimeout(() => {
      let replyText = `Thanks for your inquiry! Yes, we have verified beds available. Feel free to schedule a free physical visit anytime between 10 AM to 7 PM.`;
      
      if (text.includes("electricity")) {
        replyText = `Our sub-meter rate is strictly ₹${hostel.pricing.electricityUnitRate}/unit with individual digital meters outside each room. No hidden surcharges.`;
      } else if (text.includes("parents")) {
        replyText = `Yes! We have an air-conditioned visitor lounge and parent guest rooms for ₹500/night including mess meals.`;
      } else if (text.includes("mess") || text.includes("timings")) {
        replyText = `Breakfast: 7:00 - 8:30 AM (before Allen morning shift), Lunch: 1:00 - 2:30 PM, Dinner: 8:00 - 9:45 PM. Sunday special is authentic Dal Baati Churma.`;
      }

      const ownerReply: DirectChatMessage = {
        id: `msg-reply-${Date.now()}`,
        conversationId: hostel.id,
        senderRole: 'owner',
        senderName: hostel.owner.name,
        message: replyText,
        timestamp: 'Just now',
        isRead: true,
      };

      setMessages(prev => [...prev, ownerReply]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div 
        id="direct-chat-modal-container"
        className="bg-white border border-rose-100 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col h-[580px] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Chat Header */}
        <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={hostel.owner.avatar}
                alt={hostel.owner.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-rose-500"
                referrerPolicy="no-referrer"
              />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white absolute bottom-0 right-0"></span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{hostel.owner.name}</h3>
              <p className="text-[11px] text-rose-600 font-semibold">{hostel.name} • Active Now</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/60">
          <div className="text-center my-1">
            <span className="text-[10px] bg-white text-slate-500 px-3 py-1 rounded-full border border-slate-200 shadow-sm font-medium">
              End-to-End Direct Landlord Connect • Zero Brokerage
            </span>
          </div>

          {messages.map((m) => {
            const isMe = m.senderRole === 'seeker';
            return (
              <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                  isMe 
                    ? 'bg-rose-600 text-white font-medium rounded-br-none shadow-sm' 
                    : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                }`}>
                  <p>{m.message}</p>
                  <span className={`text-[9px] block mt-1 text-right ${isMe ? 'text-rose-100' : 'text-slate-400'}`}>
                    {m.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 text-slate-500 px-3.5 py-2 rounded-2xl text-xs flex items-center gap-1.5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-bounce"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                <span className="text-[11px] ml-1 font-medium">{hostel.owner.name} is typing...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Question Chips */}
        <div className="p-2.5 bg-slate-50 border-t border-slate-100 overflow-x-auto flex gap-1.5">
          {QUICK_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => sendMessage(q)}
              className="text-[11px] px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 hover:border-rose-200 whitespace-nowrap transition-colors shadow-sm font-medium"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(inputMessage);
          }}
          className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message to landlord..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-rose-500 focus:bg-white outline-none text-xs text-slate-900 placeholder-slate-400 transition-colors"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white transition-all font-bold shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
