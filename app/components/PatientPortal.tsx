import React, { useState } from 'react';
import { Patient, Medicine } from '../App';
import { 
  Stethoscope, Microscope, Receipt, Pill, 
  Clock, MapPin, QrCode, ChevronRight, 
  AlertCircle, Wallet, Minus, Plus, Info,
  ArrowLeft
} from 'lucide-react';
import qrAsset from 'figma:asset/1336f62183b9816c94b126117ea878181a71de13.png';
import { MascotChatbot } from './MascotChatbot';

interface PatientPortalProps {
  patient: Patient;
  onUpdate: (patient: Patient) => void;
  onBack: () => void;
}

export function PatientPortal({ patient, onUpdate, onBack }: PatientPortalProps) {
  const [activeTab, setActiveTab] = useState<'status' | 'billing' | 'qr'>('status');

  // Wait times based on status
  const waitTimes = {
    doctor: "12 mins",
    lab: "25 mins",
    billing: "8 mins",
    pharmacy: "15 mins"
  };

  const handleCustomMed = (id: string, newQty: number) => {
    const updatedMeds = patient.medicines.map(m => 
      m.id === id ? { ...m, quantity: newQty, customized: newQty !== m.originalQuantity } : m
    );
    const hasCustom = updatedMeds.some(m => m.customized);
    onUpdate({ ...patient, medicines: updatedMeds, hasCustomRequirements: hasCustom });
  };

  const medicineTotal = patient.medicines.reduce((sum, m) => sum + (m.unitPrice * m.quantity), 0);
  const consultationFee = 3500;
  const labFee = patient.tests.length * 1500;

  return (
    <div className="max-w-md mx-auto space-y-6 pb-20 mt-8">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900 transition-colors">
        <ArrowLeft size={14} />
        Back to Selection
      </button>

      {/* Profile Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-[#9DC3D1] text-white flex items-center justify-center text-2xl font-black">
          {patient.token}
        </div>
        <div>
          <h2 className="text-xl font-black text-slate-900 leading-none">{patient.name}</h2>
          <p className="text-xs font-bold text-[#9DC3D1] uppercase tracking-widest mt-1">{patient.doctorType} • Active Visit</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-inner">
        <TabButton active={activeTab === 'status'} onClick={() => setActiveTab('status')} label="Status" />
        <TabButton active={activeTab === 'billing'} onClick={() => setActiveTab('billing')} label="Billing" />
        <TabButton active={activeTab === 'qr'} onClick={() => setActiveTab('qr')} label="My QR" />
      </div>

      {activeTab === 'status' && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          {/* Main Journey */}
          <section className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest px-2">Your Journey</h3>
            <StatusStep 
              icon={<Stethoscope size={20} />}
              label="Consultation"
              desc={patient.doctorType}
              wait={waitTimes.doctor}
              status={patient.status === 'to-doctor' || patient.status === 'consulting' ? 'current' : 'done'}
            />
            <StatusStep 
              icon={<Microscope size={20} />}
              label="Lab Tests"
              desc={patient.tests.join(', ') || 'No tests'}
              wait={waitTimes.lab}
              status={patient.status === 'to-lab' ? 'current' : patient.labCompleted ? 'done' : 'pending'}
            />
            <StatusStep 
              icon={<Receipt size={20} />}
              label="Billing Hub"
              desc="Step-by-step clearance"
              wait={waitTimes.billing}
              status={patient.status === 'to-billing' ? 'current' : patient.pharmacyPaid ? 'done' : 'pending'}
            />
            <StatusStep 
              icon={<Pill size={20} />}
              label="Pharmacy"
              desc="Collection station"
              wait={waitTimes.pharmacy}
              status={patient.status === 'to-pharmacy' ? 'current' : patient.status === 'completed' ? 'done' : 'pending'}
            />
          </section>

          {/* Current Action Alert */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-[10px] text-[#9DC3D1] font-black uppercase tracking-[0.2em] mb-2">Next Destination</p>
              <h4 className="text-2xl font-black tracking-tight mb-2">
                {patient.status === 'to-doctor' ? "Room 302 (Orthopedics)" : 
                 patient.status === 'to-lab' ? "Floor 1: Lab Station" : 
                 patient.status === 'to-billing' ? "Counter 3: Billing" : "Window 1: Pharmacy"}
              </h4>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                Follow the <span className="text-[#9DC3D1]">blue floor markers</span> for the fastest route.
              </p>
            </div>
            <MapPin className="absolute top-0 right-0 p-8 opacity-10 text-white" size={120} />
          </div>
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-8">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Payment Schedule</h3>
            
            {/* Payment Sequence */}
            <div className="space-y-6">
              <PaymentItem 
                label="1. Consultation" 
                amount={consultationFee} 
                status={patient.consultationPaid ? 'Paid' : 'Due'} 
                onPay={() => onUpdate({ ...patient, consultationPaid: true })}
              />
              <PaymentItem 
                label="2. Lab Tests" 
                amount={labFee} 
                status={!patient.consultationPaid ? 'Locked' : patient.labPaid ? 'Paid' : 'Due'} 
                onPay={() => onUpdate({ ...patient, labPaid: true })}
                disabled={!patient.consultationPaid}
              />
              
              <div className={`pt-6 border-t border-slate-100 ${(!patient.consultationPaid || !patient.labPaid) ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-black text-slate-900">3. Pharmacy Customization</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Adjust quantity based on budget</p>
                  </div>
                  <div className="bg-amber-100 text-amber-700 p-1.5 rounded-lg">
                    <AlertCircle size={16} />
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {patient.medicines.map(med => (
                    <div key={med.id} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="flex justify-between items-center mb-3">
                        <p className="font-black text-sm text-slate-800">{med.name}</p>
                        <p className="text-xs font-bold text-[#9DC3D1]">¥{(med.unitPrice * med.quantity).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-1">
                          <button 
                            onClick={() => handleCustomMed(med.id, Math.max(1, med.quantity - 1))}
                            className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-lg"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center font-black text-sm">{med.quantity}</span>
                          <button 
                            onClick={() => handleCustomMed(med.id, med.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-lg text-[#9DC3D1]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold">Limit: {med.originalQuantity} Units</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => onUpdate({ ...patient, pharmacyPaid: true, status: 'to-pharmacy' })}
                  className="w-full bg-slate-900 text-white font-black py-4 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 group"
                >
                  <Wallet size={18} />
                  <span>Pay Pharmacy ¥{medicineTotal.toLocaleString()}</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[#B9D9E3]/20 border border-[#B9D9E3]/40 rounded-2xl p-6 flex items-start gap-4">
            <Info size={20} className="text-[#9DC3D1] shrink-0 mt-1" />
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Facing financial stress? Use the customization tool above to adjust your medication supply, or request a <span className="font-bold">Social Worker consultation</span> at Counter 1.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'qr' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 text-center">
          <div className="bg-white rounded-2xl p-10 border border-slate-200 shadow-sm flex flex-col items-center">
            <div className="bg-white p-6 rounded-xl border-2 border-slate-100 shadow-inner mb-8">
              <img src={qrAsset} alt="Patient QR Code" className="w-48 h-48 object-contain" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">My Digital Token</h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-[240px] mx-auto">
              Scan this at any station (Doctor, Lab, or Pharmacy) to instantly share your visit details.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <QrCode size={24} />
            </div>
            <div className="text-left">
              <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Auto-Sync Enabled</p>
              <p className="text-[10px] text-slate-400 font-medium">Your data is encrypted and shared only with verified medical staff.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function StatusStep({ icon, label, desc, wait, status }: any) {
  const isDone = status === 'done';
  const isCurrent = status === 'current';
  
  return (
    <div className={`bg-white rounded-2xl p-4 border transition-all ${isCurrent ? 'border-[#9DC3D1] shadow-md scale-[1.02]' : 'border-slate-100 shadow-sm'} ${isDone ? 'opacity-50' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDone ? 'bg-emerald-100 text-emerald-600' : isCurrent ? 'bg-[#9DC3D1] text-white' : 'bg-slate-100 text-slate-400'}`}>
            {isDone ? <CheckCircle2 size={20} /> : icon}
          </div>
          <div>
            <p className="text-sm font-black text-slate-900">{label}</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase truncate max-w-[120px]">{desc}</p>
          </div>
        </div>
        {!isDone && (
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-0.5">Wait</p>
            <p className={`text-xs font-black ${isCurrent ? 'text-[#9DC3D1]' : 'text-slate-600'}`}>{wait}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function PaymentItem({ label, amount, status, onPay, disabled }: any) {
  const isPaid = status === 'Paid';
  const isLocked = status === 'Locked';

  return (
    <div className={`flex items-center justify-between p-4 rounded-2xl border ${isPaid ? 'bg-emerald-50 border-emerald-100' : isLocked ? 'bg-slate-50 border-slate-100 opacity-50' : 'bg-white border-slate-200'}`}>
      <div>
        <p className="text-sm font-black text-slate-900">{label}</p>
        <p className="text-lg font-black text-slate-900">¥{amount.toLocaleString()}</p>
      </div>
      {isPaid ? (
        <span className="text-emerald-600 font-black text-[10px] uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-lg">Paid</span>
      ) : isLocked ? (
        <span className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Locked</span>
      ) : (
        <button 
          onClick={onPay}
          className="bg-[#9DC3D1] text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#9DC3D1]/20"
        >
          Pay
        </button>
      )}
    </div>
  );
}

function TabButton({ active, onClick, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 py-3 text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all ${active ? 'bg-[#9DC3D1] text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
    >
      {label}
    </button>
  );
}

function CheckCircle2({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
