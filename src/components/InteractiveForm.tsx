import React, { useState, useEffect } from 'react';
import { 
  Send, 
  ShieldCheck, 
  Mail, 
  User, 
  Briefcase, 
  TableProperties, 
  Trash2, 
  CheckCircle2, 
  Archive, 
  Filter, 
  RefreshCw, 
  CheckCircle,
  Inbox,
  Calendar,
  Clock,
  Video,
  Plus,
  X,
  Settings,
  Clock3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  initAuth, 
  googleSignIn, 
  logout, 
  sendGmailMessage, 
  appendRowToSheets,
  addInquiryToFirestore,
  updateInquiryStatusInFirestore,
  deleteInquiryFromFirestore,
  subscribeToInquiries,
  InquiryData,
  syncOwnerCalendarEvents,
  subscribeToBookings,
  updateBookingStatusInFirestore,
  BookingData,
  saveOwnerAvailabilitySettings,
  fetchOwnerAvailability
} from '../lib/firebase';
import CalendarBooking from './CalendarBooking';
import TextPressure from './TextPressure';

interface InteractiveFormProps {
  onOpenToast: (text: string, type: 'success' | 'error') => void;
}

export default function InteractiveForm({ onOpenToast }: InteractiveFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [gmailUser, setGmailUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [spreadsheetId, setSpreadsheetId] = useState<string | null>(
    localStorage.getItem('portfolio_spreadsheet_id')
  );
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminClickCount, setAdminClickCount] = useState(0);
  
  // Inquiries management states
  const [inquiries, setInquiries] = useState<InquiryData[]>([]);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Reviewed' | 'Archived'>('All');
  const [isUpdatingStatusId, setIsUpdatingStatusId] = useState<string | null>(null);

  // Calendar & Bookings states
  const [activeTab, setActiveTab] = useState<'message' | 'schedule'>('message');
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [isSyncingCalendar, setIsSyncingCalendar] = useState(false);
  const [adminView, setAdminView] = useState<'inquiries' | 'bookings' | 'availability'>('inquiries');
  const [adminBookingFilter, setAdminBookingFilter] = useState<'All' | 'Booked' | 'Cancelled'>('All');

  // Owner Availability settings
  const [availStart, setAvailStart] = useState('09:00');
  const [availEnd, setAvailEnd] = useState('17:00');
  const [availDays, setAvailDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [availBlockedDates, setAvailBlockedDates] = useState<string[]>([]);
  const [newBlockedDate, setNewBlockedDate] = useState('');
  const [isSavingAvail, setIsSavingAvail] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  useEffect(() => {
    if (isAdminMode) {
      loadAvailabilitySettings();
    }
  }, [isAdminMode]);

  const loadAvailabilitySettings = async () => {
    const data = await fetchOwnerAvailability();
    if (data) {
      if (data.workingHoursStart) setAvailStart(data.workingHoursStart);
      if (data.workingHoursEnd) setAvailEnd(data.workingHoursEnd);
      if (data.workingDays) setAvailDays(data.workingDays);
      if (data.blockedDates) setAvailBlockedDates(data.blockedDates);
      if (data.syncedAt) setLastSyncedAt(data.syncedAt);
    }
  };

  const handleSaveAvailability = async () => {
    setIsSavingAvail(true);
    try {
      await saveOwnerAvailabilitySettings({
        workingHoursStart: availStart,
        workingHoursEnd: availEnd,
        workingDays: availDays,
        blockedDates: availBlockedDates
      });
      onOpenToast("Availability settings saved & applied to booking calendar!", "success");
    } catch (err) {
      console.error("Error saving availability settings:", err);
      onOpenToast("Failed to save availability settings.", "error");
    } finally {
      setIsSavingAvail(false);
    }
  };

  const handleToggleDay = (dayIndex: number) => {
    setAvailDays(prev => 
      prev.includes(dayIndex) 
        ? prev.filter(d => d !== dayIndex) 
        : [...prev, dayIndex].sort((a, b) => a - b)
    );
  };

  const handleAddBlockedDate = () => {
    if (!newBlockedDate) return;
    if (availBlockedDates.includes(newBlockedDate)) {
      onOpenToast("Date is already in the blocklist.", "error");
      return;
    }
    setAvailBlockedDates(prev => [...prev, newBlockedDate].sort());
    setNewBlockedDate('');
  };

  const handleRemoveBlockedDate = (dateStr: string) => {
    setAvailBlockedDates(prev => prev.filter(d => d !== dateStr));
  };

  useEffect(() => {
    if (window.location.search.includes('admin=true') || window.location.hash.includes('admin')) {
      setIsAdminMode(true);
    }
  }, []);

  const handleAdminClick = () => {
    setAdminClickCount(prev => {
      const next = prev + 1;
      if (next >= 5) {
        setIsAdminMode(curr => !curr);
        onOpenToast(isAdminMode ? "Admin settings panel hidden." : "Admin settings panel activated!", "success");
        return 0;
      }
      return next;
    });
  };

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, userToken) => {
        setGmailUser(user);
        setToken(userToken);
      },
      () => {
        setGmailUser(null);
        setToken(null);
      }
    );
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Listen to inquiries in admin mode
  useEffect(() => {
    if (!isAdminMode) return;
    
    const unsubscribe = subscribeToInquiries(
      (data) => {
        setInquiries(data);
      },
      (err) => {
        console.error("Firestore listening error:", err);
        onOpenToast("Notice: Elevate credentials to fetch inquiries from Firestore.", "error");
      }
    );
    
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isAdminMode]);

  // Listen to bookings in admin mode
  useEffect(() => {
    if (!isAdminMode) return;

    const unsubscribe = subscribeToBookings(
      (data) => {
        setBookings(data);
      },
      (err) => {
        console.error("Firestore bookings listening error:", err);
      }
    );

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isAdminMode]);

  const handleConnectGmail = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setGmailUser(result.user);
        setToken(result.accessToken);
        onOpenToast("Google Account (Gmail & Sheets) integrated successfully!", "success");
      }
    } catch (error: any) {
      console.error("Google integration error:", error);
      onOpenToast("Failed to connect Google Account. Please try again.", "error");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleDisconnectGmail = async () => {
    try {
      await logout();
      setGmailUser(null);
      setToken(null);
      onOpenToast("Google account disconnected.", "success");
    } catch (error: any) {
      console.error("Gmail disconnect error:", error);
      onOpenToast("Error disconnecting Gmail.", "error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onOpenToast("Please input a valid contact name.", "error");
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      onOpenToast("Please input a valid email coordinate.", "error");
      return;
    }
    if (!message.trim() || message.length < 3) {
      onOpenToast("Please provide a brief message about your project (min 3 characters).", "error");
      return;
    }

    setSubmitting(true);

    try {
      // 1. Persist submission durably to Firestore (Master Source of Truth)
      await addInquiryToFirestore(name.trim(), email.trim(), message.trim());
      
      // 2. Submit to Formspree for reliable email delivery to your inbox
      let formspreeSucceeded = false;
      try {
        const formspreeResponse = await fetch('https://formspree.io/f/xkodgenq', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `New Portfolio Inquiry from ${name.trim()}`
          })
        });
        if (formspreeResponse.ok) {
          formspreeSucceeded = true;
        }
      } catch (fErr) {
        console.error("Formspree submit error:", fErr);
      }

      // 3. Try Google Workspace notifications if connected
      let gmailSucceeded = false;
      let sheetsSucceeded = false;
      let sheetErr = '';
      const hasActiveToken = !!gmailUser && !!token;

      if (hasActiveToken) {
        // Send Gmail notification
        try {
          await sendGmailMessage(gmailUser.email || 'me', name, email, message);
          gmailSucceeded = true;
        } catch (err: any) {
          console.error("Gmail send error:", err);
        }

        // Append to Google Sheets
        try {
          const sheetResult = await appendRowToSheets(name, email, message);
          sheetsSucceeded = true;
          if (sheetResult?.spreadsheetId) {
            setSpreadsheetId(sheetResult.spreadsheetId);
          }
        } catch (err: any) {
          console.error("Sheets append error:", err);
          sheetErr = err.message || String(err);
        }
      }

      setSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');

      if (hasActiveToken) {
        if (gmailSucceeded && sheetsSucceeded) {
          onOpenToast(
            `Inquiry saved to Firestore, sent via Formspree, and recorded in Google Sheets!`,
            "success"
          );
        } else {
          onOpenToast(
            `Inquiry saved & sent successfully via Formspree! Google Sheet sync failed: ${sheetErr || 'Unknown error'}`,
            "success"
          );
        }
      } else {
        if (formspreeSucceeded) {
          onOpenToast(
            `Thank you ${name}! Your inquiry has been sent to my inbox and saved securely in the database.`,
            "success"
          );
        } else {
          onOpenToast(
            `Thank you ${name}! Your inquiry has been saved securely to Firestore database.`,
            "success"
          );
        }
      }
    } catch (err: any) {
      console.error("Inquiry submission error:", err);
      setSubmitting(false);
      onOpenToast("Failed to save inquiry. Please try again or use direct email shortcut.", "error");
    }
  };

  const handleUpdateStatus = async (id: string, nextStatus: 'Pending' | 'Reviewed' | 'Archived') => {
    setIsUpdatingStatusId(id);
    try {
      await updateInquiryStatusInFirestore(id, nextStatus);
      onOpenToast(`Inquiry status updated to ${nextStatus}`, "success");
    } catch (err: any) {
      console.error("Failed to update status:", err);
      onOpenToast("Permission Denied: Only verified administrator can edit state.", "error");
    } finally {
      setIsUpdatingStatusId(null);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this inquiry from the database?")) {
      return;
    }
    try {
      await deleteInquiryFromFirestore(id);
      onOpenToast("Inquiry deleted from database.", "success");
    } catch (err: any) {
      console.error("Failed to delete:", err);
      onOpenToast("Permission Denied: Only verified administrator can delete entries.", "error");
    }
  };

  const handleSyncCalendar = async () => {
    if (!token) {
      onOpenToast("Please connect your Google Account in the admin section first.", "error");
      return;
    }
    setIsSyncingCalendar(true);
    try {
      await syncOwnerCalendarEvents(token);
      onOpenToast("Google Calendar availability slots synchronized successfully!", "success");
    } catch (err: any) {
      console.error("Calendar sync error:", err);
      onOpenToast("Failed to sync calendar: " + (err.message || String(err)), "error");
    } finally {
      setIsSyncingCalendar(false);
    }
  };

  const handleCancelBooking = async (id: string) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }
    try {
      await updateBookingStatusInFirestore(id, 'Cancelled');
      onOpenToast("Booking marked as Cancelled.", "success");
    } catch (err: any) {
      console.error("Failed to cancel booking:", err);
      onOpenToast("Error cancelling booking.", "error");
    }
  };

  const filteredInquiries = inquiries.filter(item => {
    if (statusFilter === 'All') return true;
    return item.status === statusFilter;
  });

  const filteredBookings = bookings.filter(item => {
    if (adminBookingFilter === 'All') return true;
    return item.status === adminBookingFilter;
  });

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0C0C0C] border-b border-white/5 relative overflow-hidden text-[#FAF6F0]">
      {/* Decorative background light */}
      <div className="absolute top-1/2 left-1/3 w-[450px] h-[450px] rounded-full bg-white/2 blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Info Column */}
        <div className="space-y-8 flex flex-col items-center w-full">
          <div className="space-y-4 text-center">
            <motion.span
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/50 flex items-center justify-center gap-2"
            >
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              Direct Bookings & Consultation
            </motion.span>
            
            <motion.div
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="w-full max-w-2xl mx-auto py-2"
            >
              <div className="h-28 sm:h-36 relative flex items-center justify-center">
                <TextPressure
                  text="CONSULTATION"
                  textColor="#FFFFFF"
                  strokeColor="#A8A29E"
                  stroke={false}
                  minFontSize={36}
                  width={true}
                  weight={true}
                  italic={true}
                  alpha={false}
                  flex={true}
                />
              </div>
              <p className="text-center font-light italic text-stone-400 text-lg sm:text-xl mt-1">
                Let's construct your design system.
              </p>
            </motion.div>
          </div>
          
          <motion.p
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="text-white/70 text-sm sm:text-base text-center leading-relaxed font-light font-sans max-w-xl"
            >
              Secure a private consultation window instantly synced to my calendar, or send a brief branding inquiry.
            </motion.p>

            {/* Tab Switcher */}
            <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-full">
              <button
                type="button"
                onClick={() => setActiveTab('schedule')}
                className={`text-[9px] uppercase tracking-[0.2em] px-5 py-2.5 rounded-full font-bold transition-all cursor-pointer ${
                  activeTab === 'schedule'
                    ? 'bg-white text-stone-950 shadow-sm font-black'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                Schedule Consultation
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`text-[9px] uppercase tracking-[0.2em] px-5 py-2.5 rounded-full font-bold transition-all cursor-pointer ${
                  activeTab === 'message'
                    ? 'bg-white text-stone-950 shadow-sm font-black'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                Direct Message
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'message' ? (
                <motion.form
                  key="contact-form"
                  id="portfolio-contact-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="w-full max-w-lg liquid-glass p-8 border border-white/10 bg-white/2 rounded-3xl space-y-6 text-left mt-4"
                >
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                      <User className="w-3.5 h-3.5" />
                      Your Coordinate Name
                    </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jacqueline Vance"
                className="w-full bg-[#121212] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. j.vance@studio.com"
                className="w-full bg-[#121212] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" />
                Brief description of your project
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your brand vision, core objectives, and timeline constraints..."
                rows={4}
                className="w-full bg-[#121212] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans resize-none"
              />
            </div>

            {/* Google Workspace Integration Status (Admin Only) */}
            {isAdminMode && (
              <div className="pt-4 pb-4 px-5 rounded-2xl bg-white/2 border border-white/5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${gmailUser && token ? 'bg-emerald-500 animate-pulse' : 'bg-stone-500'}`} />
                    <span className="text-[10px] font-sans font-medium text-white/70 uppercase tracking-wider">
                      {gmailUser && token ? 'Google Workspace Active' : gmailUser ? 'Workspace Offline (Reconnect)' : 'Google Workspace Offline'}
                    </span>
                  </div>
                  {gmailUser && token ? (
                    <button
                      type="button"
                      onClick={handleDisconnectGmail}
                      className="text-[9px] uppercase tracking-wider text-stone-400 hover:text-white underline transition-colors cursor-pointer"
                    >
                      Disconnect
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleConnectGmail}
                      disabled={isLoggingIn}
                      className="text-[9px] uppercase tracking-wider text-white hover:text-white/80 font-bold underline transition-colors cursor-pointer"
                    >
                      {isLoggingIn ? 'Connecting...' : gmailUser ? 'Reconnect' : 'Connect'}
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-white/40 leading-relaxed font-sans font-light">
                  {gmailUser && token 
                    ? `Submissions will send real email notifications to ${gmailUser.email} and instantly log them in your connected Google Sheet.`
                    : 'Connect your Google account to automatically receive email notifications AND log inquiries directly to a Google Sheet.'
                  }
                </p>
                {gmailUser && spreadsheetId && (
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] text-white/50">Tracking Spreadsheet:</span>
                    <a
                      href={`https://docs.google.com/spreadsheets/d/${spreadsheetId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1.5 transition-colors"
                    >
                      <TableProperties className="w-3.5 h-3.5" />
                      Open Google Sheet
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full group flex items-center justify-center gap-3 bg-white text-stone-950 hover:bg-white/90 font-bold tracking-[0.2em] text-[10px] uppercase py-4 rounded-full transition-all duration-300 disabled:opacity-50 cursor-pointer"
            >
              {submitting ? 'Transmitting Inquiries...' : 'Send Consultation Request'}
              <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="calendar-booking"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <CalendarBooking onOpenToast={onOpenToast} ownerEmail="preciousogunleye07@gmail.com" />
          </motion.div>
        )}
      </AnimatePresence>

          {/* Secure Live Inquiries Panel (Admin Only) */}
          <AnimatePresence>
            {isAdminMode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full mt-12 pt-12 border-t border-white/10 space-y-6"
              >
                {/* Admin Mode Sub-tab switcher */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/10 rounded-full">
                    <button
                      type="button"
                      onClick={() => setAdminView('inquiries')}
                      className={`text-[9px] uppercase tracking-wider px-4 py-2 rounded-full font-bold transition-all cursor-pointer ${
                        adminView === 'inquiries'
                          ? 'bg-white text-stone-950 shadow-sm'
                          : 'text-stone-400 hover:text-white'
                      }`}
                    >
                      Inbound Inquiries ({inquiries.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminView('bookings')}
                      className={`text-[9px] uppercase tracking-wider px-4 py-2 rounded-full font-bold transition-all cursor-pointer ${
                        adminView === 'bookings'
                          ? 'bg-white text-stone-950 shadow-sm'
                          : 'text-stone-400 hover:text-white'
                      }`}
                    >
                      Consultation Bookings ({bookings.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminView('availability')}
                      className={`text-[9px] uppercase tracking-wider px-4 py-2 rounded-full font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        adminView === 'availability'
                          ? 'bg-white text-stone-950 shadow-sm'
                          : 'text-stone-400 hover:text-white'
                      }`}
                    >
                      <Clock3 className="w-3 h-3" />
                      Availability Settings
                    </button>
                  </div>

                  {/* Sync Calendar shortcut button */}
                  {gmailUser && token && (
                    <button
                      type="button"
                      disabled={isSyncingCalendar}
                      onClick={handleSyncCalendar}
                      className="text-[9px] uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full font-bold hover:bg-emerald-500/20 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <RefreshCw className={`w-3 h-3 ${isSyncingCalendar ? 'animate-spin' : ''}`} />
                      Sync Calendar Slots
                    </button>
                  )}
                </div>

                {adminView === 'inquiries' ? (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1 text-left">
                        <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
                          <Inbox className="w-5 h-5 text-orange-500" />
                          Client Inquiries Database
                        </h3>
                        <p className="text-xs text-stone-400 font-light">
                          Live query stream secured by Firestore attribute-based access controls.
                        </p>
                      </div>

                      {/* Filter Toolbar */}
                      <div className="flex items-center gap-1.5 bg-white/5 border border-white/5 p-1 rounded-full">
                        {(['All', 'Pending', 'Reviewed', 'Archived'] as const).map((filter) => (
                          <button
                            key={filter}
                            type="button"
                            onClick={() => setStatusFilter(filter)}
                            className={`text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-full font-bold transition-all ${
                              statusFilter === filter
                                ? 'bg-white text-stone-950 shadow-sm'
                                : 'text-stone-400 hover:text-white'
                            }`}
                          >
                            {filter}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Inquiry Cards Grid */}
                    {filteredInquiries.length === 0 ? (
                      <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl text-stone-500 text-xs">
                        No client inquiries found matching filter: "{statusFilter}"
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredInquiries.map((inquiry) => (
                          <motion.div
                            key={inquiry.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="p-5 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between gap-4 relative group text-left"
                          >
                            <div className="space-y-2">
                              {/* Header row */}
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h4 className="text-sm font-semibold text-white font-sans tracking-tight">
                                    {inquiry.name}
                                  </h4>
                                  <a 
                                    href={`mailto:${inquiry.email}`}
                                    className="text-[10px] text-stone-400 underline hover:text-stone-200 transition-colors block"
                                  >
                                    {inquiry.email}
                                  </a>
                                </div>

                                {/* Status Pill */}
                                <span className={`text-[8px] uppercase tracking-widest px-2.5 py-1 rounded-full border font-bold ${
                                  inquiry.status === 'Pending'
                                    ? 'bg-orange-500/10 text-orange-500 border-orange-500/20'
                                    : inquiry.status === 'Reviewed'
                                    ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                    : 'bg-stone-500/10 text-stone-400 border-white/10'
                                }`}>
                                  {inquiry.status}
                                </span>
                              </div>

                              {/* Message */}
                              <p className="text-xs text-stone-300 font-light leading-relaxed line-clamp-4">
                                {inquiry.message}
                              </p>
                            </div>

                            {/* Footer details & Action Buttons */}
                            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[9px] text-stone-500">
                              <span>
                                {new Date(inquiry.timestamp).toLocaleString()}
                              </span>

                              <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                {inquiry.status === 'Pending' && (
                                  <button
                                    type="button"
                                    disabled={isUpdatingStatusId === inquiry.id}
                                    onClick={() => handleUpdateStatus(inquiry.id, 'Reviewed')}
                                    className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-all border border-emerald-500/10 cursor-pointer"
                                    title="Mark as Reviewed"
                                  >
                                    <CheckCircle className="w-3.5 h-3.5" />
                                  </button>
                                )}

                                {inquiry.status === 'Reviewed' && (
                                  <button
                                    type="button"
                                    disabled={isUpdatingStatusId === inquiry.id}
                                    onClick={() => handleUpdateStatus(inquiry.id, 'Archived')}
                                    className="p-1.5 rounded-lg bg-stone-500/10 text-stone-400 hover:bg-white/10 transition-all border border-white/10 cursor-pointer"
                                    title="Archive inquiry"
                                  >
                                    <Archive className="w-3.5 h-3.5" />
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleDeleteInquiry(inquiry.id)}
                                  className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all border border-red-500/10 cursor-pointer"
                                  title="Delete permanently"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : adminView === 'bookings' ? (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1 text-left">
                        <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
                          <Calendar className="w-5 h-5 text-emerald-500" />
                          Consultation Schedules
                        </h3>
                        <p className="text-xs text-stone-400 font-light">
                          Manage slots, view join coordinates, and cancel sessions.
                        </p>
                      </div>

                      {/* Filter Toolbar for bookings */}
                      <div className="flex items-center gap-1.5 bg-white/5 border border-white/5 p-1 rounded-full">
                        {(['All', 'Booked', 'Cancelled'] as const).map((filter) => (
                          <button
                            key={filter}
                            type="button"
                            onClick={() => setAdminBookingFilter(filter)}
                            className={`text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-full font-bold transition-all ${
                              adminBookingFilter === filter
                                ? 'bg-white text-stone-950 shadow-sm'
                                : 'text-stone-400 hover:text-white'
                            }`}
                          >
                            {filter}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Bookings cards grid */}
                    {filteredBookings.length === 0 ? (
                      <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl text-stone-500 text-xs">
                        No consultation sessions found matching filter: "{adminBookingFilter}"
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredBookings.map((booking) => (
                          <motion.div
                            key={booking.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="p-5 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between gap-4 relative group text-left"
                          >
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h4 className="text-sm font-semibold text-white font-sans tracking-tight">
                                    {booking.visitorName}
                                  </h4>
                                  <a 
                                    href={`mailto:${booking.visitorEmail}`}
                                    className="text-[10px] text-stone-400 underline hover:text-stone-200 transition-colors block"
                                  >
                                    {booking.visitorEmail}
                                  </a>
                                </div>

                                <span className={`text-[8px] uppercase tracking-widest px-2.5 py-1 rounded-full border font-bold ${
                                  booking.status === 'Booked'
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 animate-pulse'
                                    : 'bg-stone-500/10 text-stone-400 border-white/10'
                                }`}>
                                  {booking.status}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 text-[11px] text-stone-300 font-medium">
                                <Clock className="w-3.5 h-3.5 text-stone-400" />
                                {new Date(booking.dateTime).toLocaleString(undefined, { 
                                  weekday: 'short', 
                                  month: 'short', 
                                  day: 'numeric', 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })}
                              </div>

                              {booking.message && (
                                <p className="text-xs text-stone-400 font-light leading-relaxed line-clamp-3">
                                  "{booking.message}"
                                </p>
                              )}
                            </div>

                            {/* Footer / Meet Link / Cancel actions */}
                            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[9px] text-stone-500">
                              <span>
                                Booked: {new Date(booking.timestamp).toLocaleDateString()}
                              </span>

                              <div className="flex items-center gap-1.5">
                                {booking.googleMeetLink && (
                                  <a
                                    href={booking.googleMeetLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all flex items-center justify-center gap-1"
                                    title="Join Google Meet Session"
                                  >
                                    <Video className="w-3.5 h-3.5" />
                                    <span className="text-[8px] font-bold">Join Meet</span>
                                  </a>
                                )}

                                {booking.status === 'Booked' && (
                                  <button
                                    type="button"
                                    onClick={() => handleCancelBooking(booking.id)}
                                    className="p-1.5 rounded-lg bg-stone-500/10 text-stone-400 hover:bg-white/10 transition-all border border-white/10 cursor-pointer"
                                    title="Cancel booking session"
                                  >
                                    Cancel Session
                                  </button>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Availability Settings View */
                  <div className="space-y-6 text-left">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
                          <Settings className="w-5 h-5 text-indigo-400" />
                          Consultation Availability Rules
                        </h3>
                        <p className="text-xs text-stone-400 font-light">
                          Configure your daily working hours, active days, and custom blocked dates.
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isSavingAvail}
                        onClick={handleSaveAvailability}
                        className="text-xs font-bold uppercase tracking-wider bg-white text-stone-950 hover:bg-stone-200 px-5 py-2.5 rounded-full transition-all cursor-pointer flex items-center gap-2 shadow-sm"
                      >
                        {isSavingAvail ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
                        Save Availability Rules
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Working Hours Card */}
                      <div className="p-5 rounded-2xl bg-white/2 border border-white/5 space-y-4">
                        <div className="flex items-center gap-2 text-sm font-bold text-white">
                          <Clock className="w-4 h-4 text-emerald-400" />
                          Daily Consultation Window
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block mb-1">
                              Start Time
                            </label>
                            <select
                              value={availStart}
                              onChange={(e) => setAvailStart(e.target.value)}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-white/30"
                            >
                              {['08:00', '09:00', '10:00', '11:00', '12:00'].map(t => (
                                <option key={t} value={t} className="bg-stone-900 text-white">{t}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block mb-1">
                              End Time
                            </label>
                            <select
                              value={availEnd}
                              onChange={(e) => setAvailEnd(e.target.value)}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-white/30"
                            >
                              {['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map(t => (
                                <option key={t} value={t} className="bg-stone-900 text-white">{t}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Active Days */}
                        <div className="pt-2">
                          <label className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block mb-2">
                            Active Days of the Week
                          </label>
                          <div className="flex flex-wrap gap-1.5">
                            {[
                              { idx: 0, label: 'Sun' },
                              { idx: 1, label: 'Mon' },
                              { idx: 2, label: 'Tue' },
                              { idx: 3, label: 'Wed' },
                              { idx: 4, label: 'Thu' },
                              { idx: 5, label: 'Fri' },
                              { idx: 6, label: 'Sat' },
                            ].map(day => {
                              const isActive = availDays.includes(day.idx);
                              return (
                                <button
                                  key={day.idx}
                                  type="button"
                                  onClick={() => handleToggleDay(day.idx)}
                                  className={`text-[10px] uppercase font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                                    isActive
                                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                      : 'bg-white/2 text-stone-500 border-white/5 hover:text-white'
                                  }`}
                                >
                                  {day.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Custom Blocked Dates Card */}
                      <div className="p-5 rounded-2xl bg-white/2 border border-white/5 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm font-bold text-white">
                            <Calendar className="w-4 h-4 text-orange-400" />
                            Blocked Off Dates
                          </div>
                          <span className="text-[9px] text-stone-400 font-mono">
                            {availBlockedDates.length} blocked
                          </span>
                        </div>

                        {/* Add Blocked Date Input */}
                        <div className="flex items-center gap-2">
                          <input
                            type="date"
                            value={newBlockedDate}
                            onChange={(e) => setNewBlockedDate(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white/30 flex-1"
                          />
                          <button
                            type="button"
                            onClick={handleAddBlockedDate}
                            className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all cursor-pointer text-xs flex items-center gap-1 font-bold"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Block Date
                          </button>
                        </div>

                        {/* Blocked dates list */}
                        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pt-1">
                          {availBlockedDates.length === 0 ? (
                            <p className="text-[11px] text-stone-500 italic">No custom blocked dates added.</p>
                          ) : (
                            availBlockedDates.map(dateStr => (
                              <span
                                key={dateStr}
                                className="inline-flex items-center gap-1 text-[10px] font-mono bg-red-500/10 text-red-300 border border-red-500/20 px-2.5 py-1 rounded-full"
                              >
                                {dateStr}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveBlockedDate(dateStr)}
                                  className="hover:text-white cursor-pointer ml-1"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Google Calendar Sync Info Card */}
                    <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" />
                          Google Calendar Integration Status
                        </div>
                        <p className="text-xs text-stone-300 font-light">
                          {lastSyncedAt 
                            ? `Synced with Google Calendar on ${new Date(lastSyncedAt).toLocaleString()}. Busy events are automatically blocked.` 
                            : 'Sync your Google Calendar to automatically block busy slots from client consultation scheduling.'}
                        </p>
                      </div>

                      {gmailUser && token ? (
                        <button
                          type="button"
                          disabled={isSyncingCalendar}
                          onClick={handleSyncCalendar}
                          className="text-xs font-bold uppercase tracking-wider bg-emerald-500 text-stone-950 hover:bg-emerald-400 px-4 py-2 rounded-full transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isSyncingCalendar ? 'animate-spin' : ''}`} />
                          Sync Google Calendar
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleConnectGmail}
                          className="text-xs font-bold uppercase tracking-wider bg-white/10 text-white border border-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap"
                        >
                          Connect Google Account
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Direct coordinate shortcuts */}
          <div className="space-y-4 pt-12 border-t border-white/10 w-full max-w-md text-center">
            <h4 
              onClick={handleAdminClick}
              className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/50 cursor-pointer select-none hover:text-white/80 transition-colors"
            >
              Direct Channels
            </h4>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-xs">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white/30" />
                <a href="mailto:preciousogunleye07@gmail.com" className="text-white hover:text-white/80 font-bold underline transition-colors">
                  preciousogunleye07@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-white/30" />
                <span className="text-white/60">Hours: 09:00 - 18:00 (GMT+1)</span>
              </p>
            </div>
          </div>

          {/* Privacy note */}
          <div className="flex gap-3 items-center justify-center text-white/40 text-[11px] font-sans pt-4">
            <ShieldCheck className="w-4 h-4 text-white/30" />
            <span>All requests remain fully confidential.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
export { InteractiveForm };
