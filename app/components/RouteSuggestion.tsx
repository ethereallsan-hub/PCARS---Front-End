import React from 'react';
import { Patient } from '../App';
import { CreditCard, Pill, Clock, Users, ChevronRight, CheckCircle2, Shield } from 'lucide-react';

interface RouteSuggestionProps {
  patient: Patient;
  billingCounter: string;
  pharmacyWindow: string;
  onConfirm: () => void;
  onChangeCounter: (counter: string) => void;
}

export function RouteSuggestion({ 
  patient, 
  billingCounter, 
  pharmacyWindow, 
  onConfirm,
  onChangeCounter
}: RouteSuggestionProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-teal-500 p-2 rounded-xl text-slate-900 shadow-lg shadow-teal-500/20">
            <Shield size={24} />
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Smart Route</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">AI-Optimized Queue Management</p>
          </div>
        </div>
        <div className="flex items-center gap-6 bg-white p-6 rounded-[2rem] border-2 border-slate-100 shadow-sm">
          <div className="flex flex-col items-center">
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Token Assigned</p>
            <p className="text-4xl font-black text-teal-600 tracking-tighter">{patient.token}</p>
          </div>
          <div className="w-px h-12 bg-slate-100" />
          <div className="max-w-[120px]">
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Patient</p>
            <p className="font-black text-slate-900 truncate">{patient.name}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Step 1: Billing */}
        <div className="relative group">
          <div className="absolute -top-4 left-10 bg-slate-900 text-teal-400 text-xs font-black px-5 py-1.5 rounded-full z-10 shadow-lg border-2 border-white uppercase tracking-[0.2em]">
            Primary Link
          </div>
          <div className="bg-white border-2 border-slate-200 rounded-[3rem] p-10 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group-hover:border-teal-200">
            <div className="absolute top-0 right-0 p-12 opacity-5">
              <CreditCard size={180} className="text-slate-900" />
            </div>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center">
                <CreditCard size={24} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Step 1: Billing Hub</h3>
            </div>

            <div className="space-y-8">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Assigned Counter</p>
                <p className="text-7xl font-black text-slate-900 leading-none tracking-tighter">{billingCounter}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Users size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">In Queue</span>
                  </div>
                  <p className="text-2xl font-black text-slate-900">3 <span className="text-xs font-normal text-slate-400">ppl</span></p>
                </div>
                <div className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Clock size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Delay</span>
                  </div>
                  <p className="text-2xl font-black text-slate-900">~7 <span className="text-xs font-normal text-slate-400">min</span></p>
                </div>
              </div>

              <button 
                onClick={() => onChangeCounter(billingCounter === 'Counter 3' ? 'Counter 5' : 'Counter 3')}
                className="text-teal-600 text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2"
              >
                Manual Override...
              </button>
            </div>
          </div>
        </div>

        {/* Step 2: Pharmacy */}
        <div className="relative group">
          <div className="absolute -top-4 left-10 bg-teal-500 text-slate-900 text-xs font-black px-5 py-1.5 rounded-full z-10 shadow-lg border-2 border-white uppercase tracking-[0.2em]">
            Secondary Link
          </div>
          <div className="bg-white border-2 border-slate-200 rounded-[3rem] p-10 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group-hover:border-teal-200">
            <div className="absolute top-0 right-0 p-12 opacity-5">
              <Pill size={180} className="text-teal-500" />
            </div>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-teal-500 text-slate-900 flex items-center justify-center">
                <Pill size={24} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Step 2: Pharmacy Hub</h3>
            </div>

            <div className="space-y-8">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Assigned Window</p>
                <p className="text-7xl font-black text-slate-900 leading-none tracking-tighter">{pharmacyWindow}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Users size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">In Queue</span>
                  </div>
                  <p className="text-2xl font-black text-slate-900">5 <span className="text-xs font-normal text-slate-400">ppl</span></p>
                </div>
                <div className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Clock size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Delay</span>
                  </div>
                  <p className="text-2xl font-black text-slate-900">~10 <span className="text-xs font-normal text-slate-400">min</span></p>
                </div>
              </div>

              <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <p className="text-[10px] text-teal-700 font-black uppercase tracking-widest">
                  Prep starts post-payment review
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center pt-10">
        <button
          onClick={onConfirm}
          className="bg-slate-900 hover:bg-slate-800 text-teal-400 font-black py-6 px-16 rounded-[2rem] shadow-2xl transition-all transform hover:scale-[1.02] flex items-center gap-4 text-xl tracking-tight"
        >
          <span>Finalize Route & Print Guide</span>
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
}
