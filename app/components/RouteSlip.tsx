import React from 'react';
import { Patient } from '../App';
import { Printer, MessageSquare, ArrowLeft, LayoutDashboard, Smartphone, Shield } from 'lucide-react';

interface RouteSlipProps {
  patient: Patient;
  billingCounter: string;
  pharmacyWindow: string;
  onPrint: () => void;
  onSendSMS: () => void;
  onViewDashboard: () => void;
  onViewPortal: () => void;
}

export function RouteSlip({ 
  patient, 
  billingCounter, 
  pharmacyWindow, 
  onPrint, 
  onSendSMS,
  onViewDashboard,
  onViewPortal
}: RouteSlipProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <div className="bg-white border-[6px] border-slate-900 rounded-[3.5rem] p-12 shadow-2xl overflow-hidden relative">
        {/* Header Decoration */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-teal-500" />
        
        <div className="flex justify-center mb-10">
          <div className="bg-slate-900 text-teal-400 p-3 rounded-2xl shadow-lg">
            <Shield size={32} />
          </div>
        </div>

        <div className="text-center mb-14">
          <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] mb-4">Patient Visit Guide</p>
          <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-none mb-6">MediPath Guide</h2>
          <div className="w-16 h-2 bg-teal-500 mx-auto" />
        </div>

        <div className="space-y-16">
          {/* Step 1 */}
          <div className="flex items-start gap-10">
            <div className="w-24 h-24 rounded-[2rem] bg-slate-900 text-teal-400 flex items-center justify-center text-5xl font-black shrink-0 shadow-lg shadow-slate-200">
              1
            </div>
            <div className="space-y-4 pt-2">
              <p className="text-2xl font-black text-slate-900 uppercase tracking-tight">Financial Hub</p>
              <div className="space-y-2">
                <p className="text-7xl font-black text-teal-600 tracking-tighter leading-none">{billingCounter}</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-teal-400" />
                  <p className="text-xl font-bold text-slate-400">3 people ahead</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-100 mx-10" />

          {/* Step 2 */}
          <div className="flex items-start gap-10">
            <div className="w-24 h-24 rounded-[2rem] bg-slate-900 text-teal-400 flex items-center justify-center text-5xl font-black shrink-0 shadow-lg shadow-slate-200">
              2
            </div>
            <div className="space-y-4 pt-2">
              <p className="text-2xl font-black text-slate-900 uppercase tracking-tight">Pharmacy Hub</p>
              <div className="space-y-2">
                <p className="text-7xl font-black text-slate-900 tracking-tighter leading-none">{pharmacyWindow}</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-200" />
                  <p className="text-xl font-bold text-slate-400">5 people ahead</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t-4 border-dashed border-slate-100 text-center">
          <div className="inline-block bg-slate-900 text-white px-6 py-2 rounded-full font-black text-lg tracking-tight mb-4">
            Token: {patient.token}
          </div>
          <p className="text-lg font-black text-slate-900 mb-2">{patient.name}</p>
          <p className="text-xs text-slate-500 font-bold leading-relaxed px-10">
            Please present this guide or your Digital Portal QR code at each hub station.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        <button
          onClick={onPrint}
          className="flex flex-col items-center justify-center gap-3 p-8 bg-white border-2 border-slate-200 rounded-[2rem] hover:border-slate-900 hover:bg-slate-50 transition-all group shadow-sm"
        >
          <Printer size={28} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
          <span className="font-black text-xs uppercase tracking-widest text-slate-500 group-hover:text-slate-900">Print Slip</span>
        </button>

        <button
          onClick={onViewPortal}
          className="flex flex-col items-center justify-center gap-3 p-8 bg-teal-500 border-2 border-teal-500 rounded-[2rem] hover:bg-teal-400 transition-all group shadow-xl shadow-teal-500/20"
        >
          <Smartphone size={28} className="text-slate-900" />
          <span className="font-black text-xs uppercase tracking-widest text-slate-900">Open Portal</span>
        </button>

        <button
          onClick={onViewDashboard}
          className="flex flex-col items-center justify-center gap-3 p-8 bg-white border-2 border-slate-200 rounded-[2rem] hover:border-slate-900 hover:bg-slate-50 transition-all group shadow-sm"
        >
          <LayoutDashboard size={28} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
          <span className="font-black text-xs uppercase tracking-widest text-slate-500 group-hover:text-slate-900">Staff View</span>
        </button>

        <button
          className="flex flex-col items-center justify-center gap-3 p-8 bg-white border-2 border-slate-200 rounded-[2rem] hover:border-slate-900 hover:bg-slate-50 transition-all group shadow-sm"
        >
          <ArrowLeft size={28} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
          <span className="font-black text-xs uppercase tracking-widest text-slate-500 group-hover:text-slate-900">Back</span>
        </button>
      </div>
    </div>
  );
}
