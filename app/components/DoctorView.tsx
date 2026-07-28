import React from 'react';
import { Patient } from '../App';
import { User, ClipboardList, Pill, Microscope, ArrowRight, UserCheck } from 'lucide-react';

interface DoctorViewProps {
  patients: Patient[];
  onRoute: (id: string, target: Patient['status']) => void;
}

export function DoctorView({ patients, onRoute }: DoctorViewProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Doctor Console</h2>
          <p className="text-slate-500 font-medium">Manage current consultations and routing</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest text-slate-600">Live Queue: {patients.length} Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {patients.length > 0 ? patients.map(patient => (
          <div key={patient.id} className="bg-white border-2 border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#B9D9E3]/20 flex items-center justify-center text-[#9DC3D1]">
                  <User size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">{patient.name}</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">ID: {patient.id} • Token: {patient.token}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="bg-[#F9B200]/10 text-[#F9B200] text-[10px] font-black px-3 py-1 rounded-full border border-[#F9B200]/20 uppercase tracking-widest">
                  Elderly {patient.age}y
                </span>
              </div>
            </div>

            <div className="space-y-6 mb-8">
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 mb-2 text-slate-400">
                  <ClipboardList size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Diagnosis</span>
                </div>
                <p className="text-sm font-medium text-slate-700 italic">"{patient.diagnosis}"</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 mb-2 text-slate-400">
                    <Microscope size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Labs</span>
                  </div>
                  <p className="text-xs font-bold text-slate-700">{patient.tests.join(', ') || 'No tests'}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 mb-2 text-slate-400">
                    <Pill size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Meds</span>
                  </div>
                  <p className="text-xs font-bold text-slate-700">{patient.medicines.length} Prescribed</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => onRoute(patient.id, 'to-lab')}
                className="flex-1 bg-white hover:bg-slate-50 text-slate-600 border-2 border-slate-100 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 group"
              >
                <Microscope size={16} />
                <span>Send to Lab</span>
              </button>
              <button 
                onClick={() => onRoute(patient.id, 'to-billing')}
                className="flex-1 bg-[#9DC3D1] hover:bg-[#8AB6C5] text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#9DC3D1]/20 group"
              >
                <span>To Billing</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )) : (
          <div className="lg:col-span-2 py-20 bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400">
            <UserCheck size={48} className="mb-4 opacity-20" />
            <p className="font-black text-lg">No patients waiting for consultation</p>
            <p className="text-sm">New check-ins will appear here automatically</p>
          </div>
        )}
      </div>
    </div>
  );
}
