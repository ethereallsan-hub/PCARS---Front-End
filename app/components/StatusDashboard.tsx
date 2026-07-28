import React from 'react';
import { Patient } from '../App';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Receipt, 
  Pill, 
  Stethoscope,
  RefreshCw,
  Wallet,
  AlertCircle
} from 'lucide-react';

interface StatusDashboardProps {
  patient: Patient;
  billingCounter: string;
  pharmacyWindow: string;
  consultationPaid: boolean;
  medicinePaid: boolean;
  onReset: () => void;
}

export function StatusDashboard({ 
  patient, 
  billingCounter, 
  pharmacyWindow, 
  consultationPaid,
  medicinePaid,
  onReset
}: StatusDashboardProps) {
  
  const stages = [
    { name: 'Consultation', status: 'completed', icon: <Stethoscope size={20} /> },
    { name: 'Payment', status: medicinePaid ? 'completed' : 'current', icon: <Wallet size={20} /> },
    { name: 'Pharmacy', status: medicinePaid ? 'current' : 'pending', icon: <Pill size={20} /> },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-teal-500 p-2 rounded-xl text-slate-900 shadow-lg shadow-teal-500/20">
            <RefreshCw size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Post-Consultation Ops Board</h2>
            <p className="text-slate-500 font-medium">Real-time status monitoring for Station 04</p>
          </div>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-black text-xs uppercase tracking-widest transition-all"
        >
          <RefreshCw size={14} />
          <span>Reset Session</span>
        </button>
      </div>

      {/* Main Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 rounded-3xl p-6 text-white border border-slate-800">
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-4">Patient Token</p>
          <p className="text-5xl font-black text-teal-400 tracking-tighter">{patient.token}</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Status</p>
            <p className="text-lg font-black text-slate-900">
              {!consultationPaid ? "Awaiting Payment" : !medicinePaid ? "Payment Review" : "Preparing Meds"}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${medicinePaid ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
            <Clock size={24} className={medicinePaid ? '' : 'animate-pulse'} />
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Queue Pos</p>
            <p className="text-lg font-black text-slate-900">3rd in line</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <Receipt size={24} />
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Est. Completion</p>
            <p className="text-lg font-black text-slate-900">14:55</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <Clock size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Journey Progress */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-xl font-black text-slate-900 mb-10 tracking-tight">Journey Milestones</h3>
            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 -z-0" />
              <div 
                className="absolute top-1/2 left-0 h-1 bg-teal-500 -translate-y-1/2 -z-0 transition-all duration-1000" 
                style={{ width: medicinePaid ? '100%' : consultationPaid ? '50%' : '25%' }}
              />
              
              <div className="relative z-10 flex justify-between">
                {stages.map((stage, idx) => (
                  <div key={stage.name} className="flex flex-col items-center gap-3">
                    <div className={`
                      w-16 h-16 rounded-3xl flex items-center justify-center border-4 transition-all duration-500
                      ${stage.status === 'completed' 
                        ? 'bg-teal-500 border-teal-100 text-slate-900' 
                        : stage.status === 'current'
                          ? 'bg-white border-teal-500 text-teal-500 animate-pulse'
                          : 'bg-white border-slate-100 text-slate-300'
                      }
                    `}>
                      {stage.status === 'completed' ? <CheckCircle2 size={24} /> : stage.icon}
                    </div>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${
                      stage.status === 'pending' ? 'text-slate-300' : 'text-slate-900'
                    }`}>
                      {stage.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="bg-teal-100 p-2 rounded-xl text-teal-600">
                <AlertCircle size={20} />
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-sm mb-1 uppercase tracking-tight">Missed Call Awareness</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Patient A-108 has <span className="text-teal-600 font-bold">12 minutes</span> of roaming time left. 
                  If not present at Counter 3 by 14:48, the system will swap priority with Token A-109.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6 tracking-tight">Financial Status</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className={`p-6 rounded-2xl border-2 transition-all ${consultationPaid ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-100 bg-slate-50'}`}>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Consultation</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-black text-slate-900">¥{patient.consultationFee.toLocaleString()}</p>
                  {consultationPaid && <CheckCircle2 size={18} className="text-emerald-500" />}
                </div>
              </div>
              <div className={`p-6 rounded-2xl border-2 transition-all ${medicinePaid ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-100 bg-slate-50'}`}>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Medicines</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-black text-slate-900">Review In Progress</p>
                  {medicinePaid && <CheckCircle2 size={18} className="text-emerald-500" />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-teal-500 flex items-center justify-center text-slate-900 font-black text-xl">
                S
              </div>
              <div>
                <h4 className="font-black tracking-tight">{patient.name}</h4>
                <p className="text-xs text-slate-500 font-bold">ID: {patient.id}</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Contact</p>
                <p className="font-bold">{patient.phone}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Medical Alert</p>
                <p className="text-sm font-bold text-teal-400">Hypertension (Elderly Care Required)</p>
              </div>
              <div className="pt-6 border-t border-slate-800">
                <p className="text-[10px] text-slate-500 leading-relaxed font-medium italic">
                  * Patient is currently using the MediPath Patient Portal. 
                  Last activity: Medicine review.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-teal-50 border-2 border-teal-200 rounded-[2rem] p-8 text-center">
            <p className="text-teal-800 font-black text-sm uppercase tracking-widest mb-2">QR Terminal #4</p>
            <div className="bg-white p-4 rounded-2xl shadow-inner border border-teal-100 inline-block mb-4">
              <div className="w-24 h-24 bg-teal-600/10 rounded flex items-center justify-center">
                <MapPin size={48} className="text-teal-600" />
              </div>
            </div>
            <p className="text-xs text-teal-700 font-bold leading-relaxed px-4">
              Direct patient to scan here if they need assistance with the portal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
