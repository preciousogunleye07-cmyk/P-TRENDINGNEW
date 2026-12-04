import React, { useState, useEffect } from 'react';
import { Mail, Clock, Shield, CheckCircle2 } from 'lucide-react';
import { InteractiveForm } from '../components/InteractiveForm';
import CalendarBooking from '../components/CalendarBooking';

interface ContactPageProps {
  onOpenToast: (text: string, type: 'success' | 'info' | 'error') => void;
}

export default function ContactPage({ onOpenToast }: ContactPageProps) {
  const [activeTab, setActiveTab] = useState<'wizard' | 'calendar'>('wizard');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  return (
    <div className="pt-28 pb-32 bg-[#0C0C0C] min-h-screen text-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 space-y-16">
        {/* Masthead */}
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-white">
            CONSULTATION.
          </h1>
          <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
            Choose your preferred approach: send a project inquiry or schedule a live consultation directly on the calendar.
          </p>

          {/* Plain Text Tabs */}
          <div className="flex items-center justify-center gap-8 border-b border-white/10 pb-3 pt-2">
            <button
              onClick={() => setActiveTab('wizard')}
              className={`text-xs sm:text-sm pb-2 -mb-[13px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'wizard'
                  ? 'text-white font-semibold border-white'
                  : 'text-stone-400 hover:text-white border-transparent'
              }`}
            >
              Project Inquiry
            </button>
            <button
              onClick={() => setActiveTab('calendar')}
              className={`text-xs sm:text-sm pb-2 -mb-[13px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'calendar'
                  ? 'text-white font-semibold border-white'
                  : 'text-stone-400 hover:text-white border-transparent'
              }`}
            >
              Calendar Schedule
            </button>
          </div>
        </div>

        {/* Dynamic Consultation Body */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.01] p-2 sm:p-6 overflow-hidden">
          {activeTab === 'wizard' ? (
            <InteractiveForm onOpenToast={onOpenToast} />
          ) : (
            <div className="py-8">
              <CalendarBooking
                ownerEmail="preciousogunleye07@gmail.com"
                onOpenToast={(text, type) => onOpenToast(text, type === 'error' ? 'error' : 'success')}
              />
            </div>
          )}
        </div>

        {/* Operations & Direct Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-white/5">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
            <Mail className="w-5 h-5 text-stone-300" />
            <h4 className="text-sm font-bold text-white">Direct Channel</h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              For urgent RFPs, enterprise inquiries, or speaking engagements:
            </p>
            <a
              href="mailto:preciousogunleye07@gmail.com"
              className="text-xs font-mono text-emerald-400 hover:underline block pt-1"
            >
              preciousogunleye07@gmail.com
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
            <Clock className="w-5 h-5 text-stone-300" />
            <h4 className="text-sm font-bold text-white">Operations Center</h4>
            <div className="text-xs font-mono text-stone-400 space-y-1">
              <div>TIME: {formatTime(currentTime)}</div>
              <div>AVAILABILITY: Projects Open</div>
            </div>
            <p className="text-xs text-stone-500 font-light">
              Response turnaround within 24 hours.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
            <Shield className="w-5 h-5 text-stone-300" />
            <h4 className="text-sm font-bold text-white">Client NDA & Confidentiality</h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              All discussions, IP documents, and scope architectures are handled under strict confidentiality.
            </p>
            <div className="text-xs text-stone-400 pt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Bilateral NDA ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
