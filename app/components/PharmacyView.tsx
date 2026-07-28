import React from 'react';
import { Patient } from '../App';
import { Pill, User, Clock, CheckCircle2, PackageCheck } from 'lucide-react';

interface PharmacyViewProps {
  patients: Patient[];
  onDispense: (id: string) => void;
}

export function PharmacyView({ patients, onDispense }: PharmacyViewProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Pharmacy Station</h2>
          <p className="text-slate-500 font-medium">Preparation and dispensing of prescribed medicines</p>
        </div>
        <div className="bg-[#B9D9E3] text-slate-700 px-6 py-3 rounded-2xl border border-[#9DC3D1] flex items-center gap-3">
          <Pill size={20} />
          <span className="text-xs font-black uppercase tracking-widest">Active Prep: {patients.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {patients.length > 0 ? patients.map(patient => (
          <div key={patient.id} className="bg-white border-2 border-slate-100 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#9DC3D1] text-white flex items-center justify-center">
                  <span className="text-xl font-black">{patient.token}</span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">{patient.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Paid</span>
                    <span className="text-[10px] font-bold text-slate-400 tracking-widest">#{patient.id}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-amber-500 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-100">
                <Clock size={14} className="animate-spin" style={{ animationDuration: '3s' }} />
                <span className="text-[10px] font-black uppercase tracking-widest">Preparing</span>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest px-2">Prescription Details</p>
              {patient.medicines.map((med, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <p className="font-black text-slate-900 text-sm">{med.name}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{med.dosage}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-[#9DC3D1]">{med.quantity} Units</p>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => onDispense(patient.id)}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-200 group"
            >
              <PackageCheck size={20} className="group-hover:scale-110 transition-transform" />
              <span>Complete Preparation & Call Patient</span>
            </button>
          </div>
        )) : (
          <div className="lg:col-span-2 py-20 bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400">
            <CheckCircle2 size={48} className="mb-4 opacity-20" />
            <p className="font-black text-lg">Pharmacy queue is empty</p>
            <p className="text-sm">Medicines move here after billing confirmation</p>
          </div>
        )}
      </div>
    </div>
  );
}
