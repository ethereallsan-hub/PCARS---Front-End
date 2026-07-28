import React, { useState } from 'react';
import { Patient } from '../App';
import { DoctorView } from './DoctorView';
import { BillingView } from './BillingView';
import { PharmacyView } from './PharmacyView';
import { LabView } from './LabView';
import { 
  Stethoscope, Microscope, Receipt, Pill, 
  ArrowLeft, LayoutDashboard, Users, Clock 
} from 'lucide-react';

interface ManagementPortalProps {
  patients: Patient[];
  onUpdate: (patient: Patient) => void;
  onBack: () => void;
}

export type ManagementModule = 'doctor' | 'lab' | 'billing' | 'pharmacy';

export function ManagementPortal({ patients, onUpdate, onBack }: ManagementPortalProps) {
  const [activeModule, setActiveModule] = useState<ManagementModule>('doctor');

  const updateStatus = (id: string, newStatus: Patient['status']) => {
    const p = patients.find(p => p.id === id);
    if (p) onUpdate({ ...p, status: newStatus });
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'doctor':
        return (
          <DoctorView 
            patients={patients.filter(p => p.status === 'to-doctor' || p.status === 'consulting')} 
            onRoute={(id, target) => updateStatus(id, target)} 
          />
        );
      case 'lab':
        return (
          <LabView 
            patients={patients.filter(p => p.status === 'to-lab')} 
            onCompleteLab={(id) => {
              const p = patients.find(p => p.id === id);
              if (p) onUpdate({ ...p, status: 'to-billing', labCompleted: true });
            }}
          />
        );
      case 'billing':
        return (
          <BillingView 
            patients={patients.filter(p => p.status === 'to-billing')} 
            onConfirmPayment={(id) => {
              const p = patients.find(p => p.id === id);
              if (p) onUpdate({ ...p, status: 'to-pharmacy' });
            }}
          />
        );
      case 'pharmacy':
        return (
          <PharmacyView 
            patients={patients.filter(p => p.status === 'to-pharmacy')} 
            onDispense={(id) => updateStatus(id, 'completed')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 mt-4">
      {/* Top Controls */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900 transition-colors">
          <ArrowLeft size={14} />
          Main Menu
        </button>
        <div className="flex items-center gap-6">
          <StatMini icon={<Users size={14} />} label="In-Queue" value={patients.length} />
          <StatMini icon={<Clock size={14} />} label="Avg Wait" value="18m" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Module Sidebar Navigation */}
        <aside className="lg:w-64 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
          <ModuleNav 
            active={activeModule === 'doctor'} 
            onClick={() => setActiveModule('doctor')} 
            icon={<Stethoscope size={20} />} 
            label="Doctor Console" 
          />
          <ModuleNav 
            active={activeModule === 'lab'} 
            onClick={() => setActiveModule('lab')} 
            icon={<Microscope size={20} />} 
            label="Laboratory" 
          />
          <ModuleNav 
            active={activeModule === 'billing'} 
            onClick={() => setActiveModule('billing')} 
            icon={<Receipt size={20} />} 
            label="Billing Admin" 
          />
          <ModuleNav 
            active={activeModule === 'pharmacy'} 
            onClick={() => setActiveModule('pharmacy')} 
            icon={<Pill size={20} />} 
            label="Pharmacy Station" 
          />
        </aside>

        {/* Module Content */}
        <div className="flex-1">
          {renderModule()}
        </div>
      </div>
    </div>
  );
}

function ModuleNav({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-4 px-6 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${active ? 'bg-[#9DC3D1] text-white shadow-lg shadow-[#9DC3D1]/20' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function StatMini({ icon, label, value }: any) {
  return (
    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
      <div className="text-[#9DC3D1]">{icon}</div>
      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{label}:</span>
      <span className="text-sm font-black text-slate-900">{value}</span>
    </div>
  );
}
