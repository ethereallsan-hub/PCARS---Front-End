import React from 'react';
import { Patient } from '../App';
import { Receipt, CreditCard, ChevronRight, CheckCircle2, PhoneCall, AlertCircle, Info } from 'lucide-react';
import { toast } from 'sonner';

interface BillingViewProps {
  patients: Patient[];
  onConfirmPayment: (id: string) => void;
}

export function BillingView({ patients, onConfirmPayment }: BillingViewProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Billing Administration</h2>
          <p className="text-slate-500 font-medium">Verify custom requirements and process payments</p>
        </div>
        <div className="bg-[#F9B200] text-white px-6 py-3 rounded-2xl shadow-lg flex items-center gap-3">
          <Receipt size={20} />
          <span className="text-xs font-black uppercase tracking-widest">Pending: {patients.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {patients.length > 0 ? patients.map(patient => {
          const medicineTotal = patient.medicines.reduce((sum, m) => sum + (m.unitPrice * m.quantity), 0);
          const consultationFee = 3500;
          const labFee = patient.tests.length * 1500;
          const total = medicineTotal + consultationFee + labFee;

          return (
            <div key={patient.id} className="bg-white border-2 border-slate-100 rounded-2xl p-8 shadow-sm flex flex-col items-stretch gap-8 relative overflow-hidden group">
              {patient.hasCustomRequirements && (
                <div className="absolute top-0 right-0 bg-[#F9B200] text-white px-8 py-2 rounded-bl-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg">
                  <AlertCircle size={14} />
                  Custom Requirements Detected
                </div>
              )}

              <div className="flex flex-col lg:flex-row items-center gap-10">
                <div className="flex items-center gap-6 lg:w-1/3">
                  <div className="w-20 h-20 rounded-2xl bg-slate-900 text-[#F9B200] flex items-center justify-center text-3xl font-black shrink-0 shadow-xl group-hover:scale-105 transition-transform">
                    {patient.token}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">{patient.name}</h3>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">#{patient.id} • {patient.gender}</p>
                    <div className="flex gap-2 mt-2">
                      <StatusBadge active={patient.consultationPaid} label="Consultation" />
                      <StatusBadge active={patient.labPaid} label="Lab" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                  <FeeItem label="Consultation" amount={consultationFee} paid={patient.consultationPaid} />
                  <FeeItem label="Lab Tests" amount={labFee} paid={patient.labPaid} />
                  <FeeItem label="Pharmacy" amount={medicineTotal} paid={patient.pharmacyPaid} isCustom={patient.hasCustomRequirements} />
                  <div className="bg-slate-900 p-4 rounded-xl text-center shadow-lg">
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Grand Total</p>
                    <p className="text-2xl font-black text-[#9DC3D1]">¥{total.toLocaleString()}</p>
                  </div>
                </div>

                <div className="lg:w-1/4 w-full flex flex-col gap-3">
                  <button 
                    onClick={() => onConfirmPayment(patient.id)}
                    className="w-full bg-[#9DC3D1] hover:bg-[#8AB6C5] text-white py-5 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#9DC3D1]/20 group"
                  >
                    <CreditCard size={18} />
                    <span>Confirm Settlement</span>
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <button 
                    onClick={() => {
                      toast.info(`Calling ${patient.name}...`, {
                        description: "Initializing secure internal line for financial consultation."
                      });
                    }}
                    className="w-full bg-white border-2 border-slate-100 text-slate-600 hover:bg-slate-50 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                  >
                    <PhoneCall size={18} className="text-[#F9B200]" />
                    <span>Call Patient</span>
                  </button>
                </div>
              </div>

              {patient.hasCustomRequirements && (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 flex items-start gap-4">
                  <Info size={20} className="text-amber-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-black text-slate-900 text-sm mb-1 uppercase tracking-tight">Financial Stress Adjustment</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium italic">
                      "Patient has manually adjusted the quantity of prescribed medications to fit their budget. Please review the changes and call the patient if the adjustment impacts critical health outcomes."
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        }) : (
          <div className="py-20 bg-white border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center text-slate-400">
            <CheckCircle2 size={48} className="mb-4 opacity-20" />
            <p className="font-black text-lg">No pending settlements</p>
            <p className="text-sm">Activity will appear once patients are released from Doctor/Lab</p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ active, label }: { active: boolean, label: string }) {
  return (
    <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${active ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
      {label} {active ? '✓' : '✗'}
    </span>
  );
}

function FeeItem({ label, amount, paid, isCustom }: any) {
  return (
    <div>
      <div className="flex items-center gap-1 mb-1">
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{label}</p>
        {isCustom && <div className="w-1.5 h-1.5 rounded-full bg-[#F9B200]" />}
      </div>
      <div className="flex items-center gap-2">
        <p className={`text-xl font-black ${paid ? 'text-slate-400 line-through' : 'text-slate-900'}`}>¥{amount.toLocaleString()}</p>
        {paid && <CheckCircle2 size={14} className="text-emerald-500" />}
      </div>
    </div>
  );
}
