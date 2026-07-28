import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Search, Globe, User, Stethoscope, 
  Video, Clock, CreditCard, CheckCircle2, 
  Building2, ChevronRight, Star, Calendar, 
  Activity, X, MessageSquare, Mic, Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OnlineConsultationPortalProps {
  onBack: () => void;
}

type ConsultationStep = 'search' | 'booking' | 'schedule' | 'call' | 'payment' | 'success';

const CALENDAR_DAYS = [
  { day: 'Mon', date: 'Feb 17', active: true },
  { day: 'Tue', date: 'Feb 18', active: false },
  { day: 'Wed', date: 'Feb 19', active: false },
  { day: 'Thu', date: 'Feb 20', active: false },
  { day: 'Fri', date: 'Feb 21', active: false },
];

const TIME_SLOTS = ['09:00', '10:30', '11:45', '14:20', '15:40', '16:15'];

const DEPARTMENTS = [
  { id: 'rad', name: 'Radiology', icon: <Activity size={24} />, count: 12 },
  { id: 'nep', name: 'Nephrology', icon: <Building2 size={24} />, count: 8 },
  { id: 'car', name: 'Cardiology', icon: <Activity size={24} />, count: 15 },
  { id: 'gyn', name: 'Gynecology', icon: <User size={24} />, count: 10 },
  { id: 'gen', name: 'General Medicine', icon: <Stethoscope size={24} />, count: 24 },
];

const DOCTORS = [
  { id: 'd1', name: 'Dr. Deropp Kurashima', dept: 'General Medicine', rating: 4.9, available: true },
  { id: 'd2', name: 'Dr. S. Tanaka', dept: 'Cardiology', rating: 4.8, available: true },
  { id: 'd3', name: 'Dr. M. Sato', dept: 'Radiology', rating: 4.7, available: false },
  { id: 'd4', name: 'Dr. K. Watanabe', dept: 'Gynecology', rating: 4.9, available: true },
];

export function OnlineConsultationPortal({ onBack }: OnlineConsultationPortalProps) {
  const [step, setStep] = useState<ConsultationStep>('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [selectedDay, setSelectedDay] = useState<string>(CALENDAR_DAYS[0].date);
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  const handleBackToSearch = () => {
    setStep('search');
    setSelectedTime('');
  };
  const [callTimer, setCallTimer] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isUsingMockFeed, setIsUsingMockFeed] = useState(false);

  const startCallCamera = async () => {
    setIsUsingMockFeed(false);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast.error("Camera API not supported in this browser");
      setIsUsingMockFeed(true);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error("Call camera error:", err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        toast.error("Camera Access Denied", {
          description: "Using simulated feed for demonstration purposes."
        });
        setIsUsingMockFeed(true);
      } else {
        toast.error("Camera error: " + err.message);
        setIsUsingMockFeed(true);
      }
    }
  };

  const stopCallCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    let interval: any;
    if (step === 'call') {
      startCallCamera();
      interval = setInterval(() => setCallTimer(prev => prev + 1), 1000);
    } else {
      stopCallCamera();
      setCallTimer(0);
    }
    return () => {
      clearInterval(interval);
      stopCallCamera();
    };
  }, [step]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredDoctors = DOCTORS.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.dept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <button 
          onClick={step === 'search' ? onBack : handleBackToSearch} 
          className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-[0.2em] hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={14} />
          {step === 'search' ? 'Back Home' : 'Back to Search'}
        </button>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Video Services Active</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'search' && (
          <motion.div 
            key="search"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900 rounded-[2rem] text-[#9DC3D1] shadow-xl mb-4">
                <Globe size={40} />
              </div>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic">Online Consultation</h1>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Connect with our specialists anywhere, anytime.</p>
            </div>

            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Doctor Name or Department (e.g. Cardiology)" 
                className="w-full bg-white border-4 border-slate-900 rounded-[2.5rem] pl-16 pr-8 py-6 text-xl font-black focus:outline-none focus:ring-8 focus:ring-[#9DC3D1]/20 transition-all placeholder:text-slate-300"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {DEPARTMENTS.map(dept => (
                <button 
                  key={dept.id}
                  onClick={() => setSearchQuery(dept.name)}
                  className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 group ${searchQuery === dept.name ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-100 hover:border-[#9DC3D1]'}`}
                >
                  <div className={`p-3 rounded-xl transition-colors ${searchQuery === dept.name ? 'bg-[#9DC3D1]/20 text-[#9DC3D1]' : 'bg-slate-50 text-slate-400 group-hover:bg-[#9DC3D1]/10 group-hover:text-[#9DC3D1]'}`}>
                    {dept.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-center">{dept.name}</span>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Featured Specialists</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDoctors.map(doc => (
                  <div key={doc.id} className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 flex items-center justify-between group hover:shadow-xl transition-all">
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                          <User size={32} />
                        </div>
                        {doc.available && <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>}
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-slate-900 tracking-tight">{doc.name}</h4>
                        <p className="text-xs font-bold text-[#9DC3D1] uppercase tracking-widest">{doc.dept}</p>
                        <div className="flex items-center gap-1 mt-1 text-slate-300">
                          <Star size={10} className="fill-[#F9B200] text-[#F9B200]" />
                          <span className="text-[10px] font-black">{doc.rating}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedDoctor(doc);
                        setStep('booking');
                      }}
                      className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 shadow-lg"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'booking' && (
          <motion.div 
            key="booking"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] border-4 border-slate-900 shadow-2xl overflow-hidden"
          >
            <div className="p-12 space-y-10">
              <div className="flex flex-col md:flex-row items-center gap-8 border-b-2 border-slate-50 pb-10">
                <div className="w-32 h-32 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-400 border-2 border-slate-100">
                  <User size={64} />
                </div>
                <div className="text-center md:text-left space-y-2">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">{selectedDoctor.name}</h2>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                     <span className="px-4 py-1.5 bg-[#9DC3D1]/10 text-[#9DC3D1] rounded-full text-[10px] font-black uppercase tracking-widest">{selectedDoctor.dept} Specialist</span>
                     <div className="flex items-center gap-1">
                        <Star size={14} className="fill-[#F9B200] text-[#F9B200]" />
                        <span className="text-sm font-black text-slate-900">{selectedDoctor.rating} (120+ reviews)</span>
                     </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Calendar size={14} /> Consultation Details
                  </h4>
                  <div className="space-y-4">
                    <div className="p-5 bg-slate-50 rounded-2xl flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase">Consultation Mode</span>
                      <span className="text-xs font-black text-slate-900 uppercase flex items-center gap-2">
                        <Video size={14} /> Video Call
                      </span>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-2xl flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase">Est. Duration</span>
                      <span className="text-xs font-black text-slate-900 uppercase flex items-center gap-2">
                        <Clock size={14} /> 20 Minutes
                      </span>
                    </div>
                    <div className="p-5 bg-emerald-50 rounded-2xl flex items-center justify-between border border-emerald-100">
                      <span className="text-xs font-black text-emerald-700 uppercase">Payment Info</span>
                      <span className="text-[10px] font-black text-emerald-700 uppercase bg-emerald-200/50 px-2 py-1 rounded">Pay After Call</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-xs font-black text-[#9DC3D1] uppercase tracking-[0.2em]">Availability</p>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                       <h3 className="text-2xl font-black italic">Available Now</h3>
                    </div>
                    <p className="text-slate-400 text-xs font-medium leading-relaxed">The doctor is online. You can start immediately or book a preferred time slot.</p>
                  </div>
                  
                  <div className="space-y-4 mt-8">
                    <button 
                      onClick={() => setStep('call')}
                      className="w-full bg-[#9DC3D1] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-xl hover:scale-[1.02] transition-transform active:scale-95 flex items-center justify-center gap-3"
                    >
                      <Video size={20} />
                      Join Video Call
                    </button>
                    
                    <button 
                      onClick={() => setStep('schedule')}
                      className="w-full bg-white/10 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-white/20 transition-all flex items-center justify-center gap-3 border border-white/20"
                    >
                      <Calendar size={18} />
                      Book for Later
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'schedule' && (
          <motion.div 
            key="schedule"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] border-4 border-slate-900 shadow-2xl overflow-hidden p-10"
          >
            <div className="space-y-10">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight italic uppercase">Pick a Date & Time</h2>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Schedule your consultation with {selectedDoctor.name}</p>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={14} /> February 2026
                </h4>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                   {CALENDAR_DAYS.map(day => (
                     <button 
                       key={day.date}
                       onClick={() => setSelectedDay(day.date)}
                       className={`flex flex-col items-center gap-1 p-4 rounded-2xl border-2 transition-all ${selectedDay === day.date ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-105' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}`}
                     >
                       <span className="text-[10px] font-black uppercase">{day.day}</span>
                       <span className="text-lg font-black">{day.date.split(' ')[1]}</span>
                     </button>
                   ))}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Clock size={14} /> Available Slots
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {TIME_SLOTS.map((time) => (
                    <button 
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-4 rounded-xl border-2 font-black text-sm transition-all ${selectedTime === time ? 'bg-[#9DC3D1] border-[#9DC3D1] text-white shadow-lg scale-105' : 'bg-slate-50 border-slate-50 text-slate-400 hover:border-slate-200'}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t-2 border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Slot</p>
                   <p className="text-xl font-black text-slate-900 italic">
                     {selectedTime ? `${selectedDay} @ ${selectedTime}` : 'Please select a time'}
                   </p>
                </div>
                <button 
                  onClick={() => {
                    if (!selectedTime) {
                      toast.error("Selection Required", { description: "Please pick a time slot first." });
                      return;
                    }
                    toast.success("Consultation Scheduled!", {
                      description: `Confirmed for ${selectedDay} at ${selectedTime}.`
                    });
                    setStep('success');
                  }}
                  disabled={!selectedTime}
                  className={`px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${selectedTime ? 'bg-slate-900 text-white hover:scale-105 shadow-xl' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
                >
                  Confirm Booking (¥1,000)
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'call' && (
          <motion.div 
            key="call"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center p-6"
          >
            <div className="w-full max-w-5xl h-[80vh] bg-slate-800 rounded-[3rem] overflow-hidden relative shadow-2xl border-4 border-slate-700">
              {/* Doctor Main View (Mock) */}
              <div className="absolute inset-0 flex items-center justify-center bg-slate-700">
                <div className="flex flex-col items-center gap-6 text-slate-400">
                   <div className="w-32 h-32 rounded-full border-4 border-slate-600 flex items-center justify-center animate-pulse">
                     <User size={64} />
                   </div>
                   <div className="text-center space-y-2">
                     <h2 className="text-3xl font-black text-white italic">{selectedDoctor.name}</h2>
                     <p className="text-xs font-black text-[#9DC3D1] uppercase tracking-widest">Consulting... ({formatTime(callTimer)})</p>
                   </div>
                </div>
              </div>

              {/* Patient PIP View */}
              <div className="absolute top-8 right-8 w-48 aspect-video bg-slate-900 rounded-2xl border-2 border-white/10 overflow-hidden shadow-2xl">
                 {isUsingMockFeed ? (
                   <div className="w-full h-full relative">
                     <ImageWithFallback 
                       src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" 
                       className="w-full h-full object-cover opacity-60 grayscale" 
                     />
                     <div className="absolute inset-0 flex items-center justify-center">
                        <User size={32} className="text-white/30" />
                     </div>
                   </div>
                 ) : (
                   <video 
                     ref={videoRef} 
                     autoPlay 
                     playsInline 
                     muted 
                     className="w-full h-full object-cover"
                   />
                 )}
                 <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/40 rounded text-[8px] font-black text-white uppercase tracking-widest">
                   {isUsingMockFeed ? 'Simulated Feed' : 'You (Live)'}
                 </div>
              </div>

              {/* Controls */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-slate-900/80 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5">
                <CallAction icon={<Mic size={24} />} color="bg-white/10 hover:bg-white/20 text-white" />
                <CallAction icon={<Video size={24} />} color="bg-white/10 hover:bg-white/20 text-white" />
                <CallAction icon={<MessageSquare size={24} />} color="bg-white/10 hover:bg-white/20 text-white" />
                <button 
                  onClick={() => setStep('payment')}
                  className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center text-white hover:bg-rose-600 transition-colors shadow-xl rotate-135"
                >
                  <Phone size={32} className="rotate-135" />
                </button>
              </div>

              {/* Top Details */}
              <div className="absolute top-8 left-8 flex items-center gap-4">
                 <div className="px-4 py-2 bg-slate-900/50 backdrop-blur-md rounded-xl border border-white/10">
                   <p className="text-[10px] font-black text-white uppercase tracking-widest">Consultation Room #EX-402</p>
                 </div>
                 <div className="px-4 py-2 bg-emerald-500/20 backdrop-blur-md rounded-xl border border-emerald-500/30 flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                   <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Encrypted Connection</p>
                 </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'payment' && (
          <motion.div 
            key="payment"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-white rounded-[3rem] border-4 border-slate-900 shadow-2xl overflow-hidden">
               <div className="bg-[#9DC3D1] p-10 text-white text-center space-y-2">
                 <CheckCircle2 size={48} className="mx-auto mb-4" />
                 <h2 className="text-3xl font-black italic tracking-tight">Consultation Finished</h2>
                 <p className="text-white/80 text-[10px] font-bold uppercase tracking-widest">Duration: {formatTime(callTimer)}</p>
               </div>

               <div className="p-10 space-y-8">
                 <div className="space-y-4">
                   <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Consultation Summary</h3>
                   <div className="space-y-4">
                     <div className="p-6 bg-slate-50 border-2 border-slate-100 rounded-3xl flex items-center justify-between">
                       <div className="flex items-center gap-4 text-slate-500 font-bold uppercase tracking-widest text-[10px]">
                         <Globe size={18} className="text-[#9DC3D1]" />
                         <span>Flat Service Fee</span>
                       </div>
                       <span className="text-xl font-black text-slate-900 italic">¥1,000</span>
                     </div>
                     <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                       <span className="text-xs font-black uppercase text-[#9DC3D1]">Total Charge</span>
                       <span className="text-4xl font-black italic text-slate-900 underline decoration-[#9DC3D1] decoration-4 underline-offset-8">¥1,000</span>
                     </div>
                   </div>
                 </div>

                 <div className="space-y-4">
                   <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Quick Payment</h3>
                   <div className="grid grid-cols-2 gap-4">
                     <button className="bg-slate-50 border-2 border-slate-900 p-4 rounded-2xl flex flex-col items-center gap-2 group hover:bg-slate-100 transition-colors">
                       <CreditCard size={20} className="text-[#9DC3D1]" />
                       <span className="text-[10px] font-black uppercase tracking-widest">Pay With Card</span>
                     </button>
                     <button className="bg-slate-50 border-2 border-slate-900 p-4 rounded-2xl flex flex-col items-center gap-2 group hover:bg-slate-100 transition-colors">
                       <div className="w-5 h-5 bg-[#ff0033] rounded-full"></div>
                       <span className="text-[10px] font-black uppercase tracking-widest">Pay with PayPay</span>
                     </button>
                   </div>
                   <button 
                    onClick={() => {
                      toast.success("Payment Successful!");
                      setStep('success');
                    }}
                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-xl hover:scale-[1.02] transition-transform active:scale-95"
                   >
                     Confirm Payment
                   </button>
                 </div>
               </div>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center space-y-8 py-20"
          >
            <div className="relative inline-block">
               <div className="absolute inset-0 bg-emerald-100 rounded-full blur-3xl animate-pulse"></div>
               <div className="relative w-32 h-32 bg-emerald-500 rounded-[3rem] flex items-center justify-center text-white shadow-2xl">
                 <CheckCircle2 size={64} />
               </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">
                {selectedTime ? 'Consultation Booked!' : 'Service Completed'}
              </h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs leading-loose">
                {selectedTime 
                  ? `Your appointment for ${selectedDay} at ${selectedTime} is confirmed. A link will be sent to your mobile.`
                  : 'Thank you for using our Online Consultation service. Your medical summary will be available in your Patient Portal within 30 minutes.'
                }
              </p>
            </div>

            <button 
              onClick={onBack}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:scale-[1.02] transition-transform"
            >
              Return Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CallAction({ icon, color }: { icon: React.ReactNode, color: string }) {
  return (
    <button className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all active:scale-90 ${color}`}>
      {icon}
    </button>
  );
}
