import React from 'react';
import { Patient } from '../App';
import { Microscope, User, Clock, CheckCircle2, FlaskConical } from 'lucide-react';

interface LabViewProps {
  patients: Patient[];
  onCompleteLab: (id: string) => void;
}

export function LabView({ patients, onCompleteLab }: LabViewProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Laboratory Information</h2>
          <p className="text-slate-500 font-medium">Diagnostic testing and result management</p>
        </div>
        <div className="bg-[#9DC3D1] text-white px-6 py-3 rounded-2xl shadow-lg flex items-center gap-3">
          <FlaskConical size={20} />
          <span className="text-xs font-black uppercase tracking-widest">Inbound: {patients.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {patients.length > 0 ? patients.map(patient => (
          <div key={patient.id} className="bg-white border-2 border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#B9D9E3] text-[#9DC3D1] flex items-center justify-center">
                  <span className="text-xl font-black">{patient.token}</span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">{patient.name}</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">#{patient.id}</p>
                </div>
              </div>
              <div className="bg-[#F9B200]/10 text-[#F9B200] p-2.5 rounded-xl border border-[#F9B200]/20">
                <Clock size={20} className="animate-pulse" />
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mb-8">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                <FlaskConical size={14} />
                <span>Requested Tests</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {patient.tests.map((test, idx) => (
                  <span key={idx} className="bg-white px-4 py-2 rounded-xl text-xs font-black text-slate-700 border border-slate-200 shadow-sm">
                    {test}
                  </span>
                ))}
              </div>
            </div>

            <button 
              onClick={() => onCompleteLab(patient.id)}
              className="w-full bg-[#9DC3D1] hover:bg-[#8AB6C5] text-white py-5 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#9DC3D1]/20 group"
            >
              <Microscope size={20} />
              <span>Submit Results & Release Patient</span>
            </button>
          </div>
        )) : (
          <div className="lg:col-span-2 py-20 bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400">
            <CheckCircle2 size={48} className="mb-4 opacity-20" />
            <p className="font-black text-lg">No laboratory tests pending</p>
            <p className="text-sm">New lab orders from doctors will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}
