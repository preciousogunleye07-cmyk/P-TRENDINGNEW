import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  CalendarCheck, 
  User, 
  Mail, 
  MessageSquare,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  fetchOwnerAvailability, 
  addBookingToFirestore, 
  createGoogleCalendarEvent, 
  googleSignIn, 
  getAccessToken 
} from '../lib/firebase';

interface CalendarBookingProps {
  onOpenToast: (text: string, type: 'success' | 'error') => void;
  ownerEmail: string;
}

export default function CalendarBooking({ onOpenToast, ownerEmail }: CalendarBookingProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [busyIntervals, setBusyIntervals] = useState<{ start: string; end: string }[]>([]);
  const [syncedAt, setSyncedAt] = useState<string | null>(null);
  const [workingHoursStart, setWorkingHoursStart] = useState('09:00');
  const [workingHoursEnd, setWorkingHoursEnd] = useState('17:00');
  const [workingDays, setWorkingDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Booking Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [bookingStep, setBookingStep] = useState<'date' | 'details' | 'success'>('date');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Visitor Google Token for auto-creation
  const [visitorUser, setVisitorUser] = useState<any>(null);
  const [visitorToken, setVisitorToken] = useState<string | null>(null);
  const [isVisitorLoggingIn, setIsVisitorLoggingIn] = useState(false);
  const [bookingResult, setBookingResult] = useState<{ meetLink?: string; htmlLink?: string } | null>(null);

  // Fetch owner's synced availability on load
  useEffect(() => {
    loadAvailability();
  }, []);

  const loadAvailability = async () => {
    setLoading(true);
    try {
      const data = await fetchOwnerAvailability();
      if (data) {
        setBusyIntervals(data.busyIntervals || []);
        setSyncedAt(data.syncedAt || null);
        if (data.workingHoursStart) setWorkingHoursStart(data.workingHoursStart);
        if (data.workingHoursEnd) setWorkingHoursEnd(data.workingHoursEnd);
        if (data.workingDays) setWorkingDays(data.workingDays);
        if (data.blockedDates) setBlockedDates(data.blockedDates);
      }
    } catch (err) {
      console.error("Error loading owner availability:", err);
    } finally {
      setLoading(false);
    }
  };

  // Connect visitor's Google Account
  const handleConnectVisitorGoogle = async () => {
    setIsVisitorLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setVisitorUser(result.user);
        setVisitorToken(result.accessToken);
        // Autofill name and email if available
        if (result.user.displayName) setName(result.user.displayName);
        if (result.user.email) setEmail(result.user.email);
        onOpenToast("Google Calendar integrated! We'll auto-create an invite & Meet room.", "success");
      }
    } catch (err) {
      console.error("Visitor login error:", err);
      onOpenToast("Failed to connect your Google Account.", "error");
    } finally {
      setIsVisitorLoggingIn(false);
    }
  };

  // Format Helper: date format
  const formatDateString = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  // Generate days in the current month view
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const days: Date[] = [];
    
    // Fill previous month days for alignment
    const startOfWeek = firstDay.getDay();
    for (let i = startOfWeek - 1; i >= 0; i--) {
      days.push(new Date(year, month, -i));
    }
    
    // Current month days
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  };

  // Dynamic Time Slots definition derived from workingHoursStart & workingHoursEnd
  const TIME_SLOTS = (() => {
    const startH = parseInt(workingHoursStart.split(':')[0], 10) || 9;
    const endH = parseInt(workingHoursEnd.split(':')[0], 10) || 17;
    const slots: string[] = [];
    for (let h = startH; h <= endH; h++) {
      slots.push(`${h < 10 ? '0' : ''}${h}:00`);
    }
    return slots;
  })();

  // Check if a slot is in the past
  const isSlotInPast = (date: Date, time: string): boolean => {
    const [hours, minutes] = time.split(':').map(Number);
    const slotDate = new Date(date);
    slotDate.setHours(hours, minutes, 0, 0);
    return slotDate < new Date();
  };

  // Check if a time slot is busy/occupied based on owner's synced intervals
  const isSlotBusy = (date: Date, time: string): boolean => {
    const [hours, minutes] = time.split(':').map(Number);
    const slotStart = new Date(date);
    slotStart.setHours(hours, minutes, 0, 0);
    const slotEnd = new Date(slotStart.getTime() + 60 * 60 * 1000); // 1 hr slot

    return busyIntervals.some(interval => {
      const intervalStart = new Date(interval.start);
      const intervalEnd = new Date(interval.end);
      
      // Check if there is any overlap
      return (slotStart < intervalEnd && slotEnd > intervalStart);
    });
  };

  // Handle month navigation
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Submit Booking
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      onOpenToast("Please select a date and time slot first.", "error");
      return;
    }
    if (!name.trim()) {
      onOpenToast("Please input your name coordinate.", "error");
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      onOpenToast("Please input a valid email coordinate.", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const [hours, minutes] = selectedTime.split(':').map(Number);
      const bookingDateTime = new Date(selectedDate);
      bookingDateTime.setHours(hours, minutes, 0, 0);
      const isoBookingTime = bookingDateTime.toISOString();

      let googleEventId = '';
      let meetLink = '';
      let htmlLink = '';

      // Create on Google Calendar if visitorToken is available
      if (visitorToken) {
        try {
          const eventRes = await createGoogleCalendarEvent(
            visitorToken,
            name.trim(),
            email.trim(),
            isoBookingTime,
            message.trim() || "Consultation requested from Creative Studio Portfolio."
          );
          googleEventId = eventRes.id;
          if (eventRes.hangoutsLink) meetLink = eventRes.hangoutsLink;
          if (eventRes.htmlLink) htmlLink = eventRes.htmlLink;
        } catch (gErr: any) {
          console.error("Google event creation failed:", gErr);
          onOpenToast("Notice: Could not insert directly to Google Calendar, saving locally.", "error");
        }
      }

      // Save booking in Firestore
      await addBookingToFirestore(
        name.trim(),
        email.trim(),
        isoBookingTime,
        message.trim(),
        googleEventId,
        meetLink
      );

      // Save result for the success screen
      setBookingResult({ meetLink, htmlLink });
      setBookingStep('success');
      onOpenToast("Consultation booked successfully!", "success");

      // Auto-trigger a reload of owner availability to capture the newly booked slot (local prediction or refetch)
      loadAvailability();
    } catch (err: any) {
      console.error("Booking error:", err);
      onOpenToast("Failed to secure booking. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 bg-white/2 border border-white/10 rounded-3xl p-6 md:p-8 relative overflow-hidden liquid-glass">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/1 rounded-full blur-3xl pointer-events-none" />
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-white/5 text-white/80">
              <CalendarCheck className="w-5 h-5 text-stone-300" />
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">Private Consultation Scheduler</h3>
          </div>
          <p className="text-xs text-white/50 font-light leading-relaxed">
            Choose an available coordinate window directly on my schedule. Bookings sync instantly.
          </p>
        </div>
        
        {/* Sync Status / Action */}
        <div className="flex items-center gap-3">
          {syncedAt ? (
            <div className="text-right">
              <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold block">
                ● Live Google Calendar Connected
              </span>
              <span className="text-[9px] text-white/30 block">
                Synced: {new Date(syncedAt).toLocaleTimeString()}
              </span>
            </div>
          ) : (
            <span className="text-[9px] uppercase tracking-wider text-white/30 font-bold">
              Using local schedule
            </span>
          )}
          <button 
            onClick={loadAvailability}
            disabled={loading}
            className="p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/15 text-stone-400 hover:text-white transition-all cursor-pointer"
            title="Refresh Availability"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {bookingStep === 'date' && (
          <motion.div
            key="step-date"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            {/* Calendar Part (7 Cols) */}
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-white font-sans">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={prevMonth}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-stone-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={nextMonth}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-stone-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {daysOfWeek.map((day) => (
                  <span key={day} className="text-[10px] uppercase font-bold text-white/30 py-1.5">
                    {day}
                  </span>
                ))}
                
                {getDaysInMonth(currentMonth).map((date, idx) => {
                  const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
                  const isTodayStr = formatDateString(date) === formatDateString(new Date());
                  const isSelected = selectedDate && formatDateString(date) === formatDateString(selectedDate);
                  const isDayOff = !workingDays.includes(date.getDay());
                  const isBlockedDate = blockedDates.includes(formatDateString(date));
                  const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
                  const isDisabled = !isCurrentMonth || isDayOff || isBlockedDate || isPast;

                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        if (!isDisabled) {
                          setSelectedDate(date);
                          setSelectedTime(null);
                        }
                      }}
                      disabled={isDisabled}
                      className={`
                        aspect-square flex flex-col items-center justify-center rounded-xl text-xs font-sans transition-all relative
                        ${isDisabled ? 'text-white/10 cursor-not-allowed' : 'text-white/85 hover:bg-white/5 hover:text-white cursor-pointer'}
                        ${isSelected ? 'bg-white text-stone-950 font-bold hover:bg-white hover:text-stone-950' : ''}
                        ${isTodayStr && !isSelected ? 'border border-white/20' : ''}
                      `}
                    >
                      {date.getDate()}
                      {isTodayStr && (
                        <span className={`w-1 h-1 rounded-full absolute bottom-1.5 ${isSelected ? 'bg-stone-950' : 'bg-white'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Slots Part (5 Cols) */}
            <div className="md:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-wider text-white/50 font-bold block mb-2">
                {selectedDate ? (
                  <>Slots for {selectedDate.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</>
                ) : (
                  <>Select a Date Coordinate</>
                )}
              </span>

              {selectedDate ? (
                <div className="grid grid-cols-2 gap-2 max-h-[280px] overflow-y-auto pr-1">
                  {TIME_SLOTS.map((time) => {
                    const isBusy = isSlotBusy(selectedDate, time);
                    const isPast = isSlotInPast(selectedDate, time);
                    const isSelected = selectedTime === time;
                    const isDisabled = isBusy || isPast;

                    return (
                      <button
                        key={time}
                        onClick={() => {
                          if (!isDisabled) setSelectedTime(time);
                        }}
                        disabled={isDisabled}
                        className={`
                          py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer
                          ${isDisabled 
                            ? 'bg-white/2 border-white/5 text-white/20 cursor-not-allowed line-through' 
                            : isSelected
                            ? 'bg-white border-white text-stone-950 font-bold'
                            : 'bg-white/5 border-white/5 hover:border-white/20 text-white hover:bg-white/10'
                          }
                        `}
                      >
                        <Clock className="w-3.5 h-3.5 opacity-65" />
                        {time}
                        {isBusy && <span className="text-[8px] uppercase tracking-widest text-orange-400 font-bold ml-1">Full</span>}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 border border-dashed border-white/10 rounded-2xl text-white/30 text-xs text-center px-4">
                  <CalendarIcon className="w-8 h-8 opacity-45 mb-2.5" />
                  Please click an available weekday in the calendar grid to retrieve live booking blocks.
                </div>
              )}

              {/* Action */}
              {selectedDate && selectedTime && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  type="button"
                  onClick={() => setBookingStep('details')}
                  className="w-full bg-white text-stone-950 hover:bg-white/90 font-bold tracking-[0.2em] text-[10px] uppercase py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  Continue booking window
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </motion.div>
        )}

        {bookingStep === 'details' && (
          <motion.div
            key="step-details"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="max-w-xl mx-auto space-y-6"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white">
                  <CalendarIcon className="w-5 h-5 text-stone-300" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold block">Selected Window</span>
                  <span className="text-sm font-semibold text-white">
                    {selectedDate?.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedTime}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBookingStep('date')}
                className="text-xs text-white/50 hover:text-white underline transition-colors cursor-pointer"
              >
                Change Date
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleBookingSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                    <User className="w-3.5 h-3.5" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jacqueline Vance"
                    className="w-full bg-[#121212] border border-white/10 rounded-xl px-4 py-3 text-xs text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="j.vance@studio.com"
                    className="w-full bg-[#121212] border border-white/10 rounded-xl px-4 py-3 text-xs text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5" />
                  Consultation Focus / Questions
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me briefly about what you'd like to discuss during our session..."
                  rows={3}
                  className="w-full bg-[#121212] border border-white/10 rounded-xl px-4 py-3 text-xs text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans resize-none"
                />
              </div>

              {/* Google integration option for Visitor */}
              <div className="p-4 rounded-2xl bg-white/2 border border-white/5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans font-bold text-white/70 uppercase tracking-wider">
                    Google Calendar Integration (Recommended)
                  </span>
                  
                  {visitorToken ? (
                    <span className="text-[9px] uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md font-bold">
                      Linked
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleConnectVisitorGoogle}
                      disabled={isVisitorLoggingIn}
                      className="text-[9px] uppercase tracking-wider text-white hover:text-white/80 font-bold underline transition-colors cursor-pointer"
                    >
                      {isVisitorLoggingIn ? 'Connecting...' : 'Connect Google'}
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-white/40 leading-relaxed font-sans font-light">
                  {visitorToken 
                    ? `Excellent! We will insert the calendar event and a Google Meet video conference link directly into your Google Calendar, inviting both of us.`
                    : 'Connect your Google account to automatically receive a Google Calendar invite and real-time video call link directly upon booking.'
                  }
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setBookingStep('date')}
                  className="w-1/3 border border-white/10 hover:border-white/25 text-white font-bold tracking-[0.2em] text-[10px] uppercase py-3.5 rounded-full transition-all duration-300 cursor-pointer text-center"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-2/3 bg-white text-stone-950 hover:bg-white/90 font-bold tracking-[0.2em] text-[10px] uppercase py-3.5 rounded-full transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Securing Booking...' : 'Secure Booking Window'}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {bookingStep === 'success' && (
          <motion.div
            key="step-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="max-w-md mx-auto text-center space-y-6 py-8"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-bold text-white tracking-tight">Consultation Secured!</h4>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Thank you, <span className="font-semibold text-white">{name}</span>. Your consultation booking at <span className="font-semibold text-white">{selectedTime}</span> on <span className="font-semibold text-white">{selectedDate?.toLocaleDateString()}</span> is confirmed and integrated.
              </p>
            </div>

            {bookingResult?.meetLink && (
              <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 space-y-2 text-left">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Video className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Google Meet Link Created</span>
                </div>
                <p className="text-[10px] text-white/50 leading-relaxed font-light">
                  A Google Meet conference room has been generated and included in your calendar invitation.
                </p>
                <a
                  href={bookingResult.meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-400 hover:text-emerald-300 underline font-medium block mt-1 transition-colors"
                >
                  Join Google Meet Conference
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setSelectedDate(null);
                setSelectedTime(null);
                setBookingStep('date');
              }}
              className="w-full border border-white/10 hover:border-white/20 text-white font-bold tracking-[0.2em] text-[10px] uppercase py-3.5 rounded-full transition-all duration-300 cursor-pointer"
            >
              Book another consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
