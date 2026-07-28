import React from 'react';
import logo from 'figma:asset/1247410180ce52f53615c58897962813115c6a0d.png';
import { Shield, User, Building2, ChevronRight, HeartPulse, Monitor, Truck, Globe, ArrowRight, Watch, Activity } from 'lucide-react';
import { UserRole } from '../App';

interface HomeSelectionProps {
  onSelect: (role: UserRole) => void;
}

export function HomeSelection({ onSelect }: HomeSelectionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <img 
          src={logo} 
          alt="Excel System Product" 
          className="h-24 w-auto object-contain mx-auto mb-6"
        />
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">MediPath <span className="text-[#9DC3D1]">PCARS</span></h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Select Your Portal</p>
      </div>

      <div className="w-full max-w-7xl px-4 space-y-16">
        {/* Core Portals */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200"></div>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Core Portals</h2>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SelectionCard 
              icon={<Building2 size={32} />}
              title="PCARS(Hospital Management)"
              description="Staff dashboards for clinical and financial administration."
              onClick={() => onSelect('management')}
              color="bg-slate-900 text-white"
              accent="text-[#9DC3D1]"
            />
            <SelectionCard 
              icon={<HeartPulse size={32} />}
              title="PCARS(Patients)"
              description="Your personal medical journey and prescription records."
              onClick={() => onSelect('patient')}
              color="bg-white text-slate-900"
              accent="text-[#9DC3D1]"
              border="border-2 border-slate-100 shadow-sm"
            />
            <SelectionCard 
              icon={<Monitor size={32} />}
              title="Self-Service Kiosks"
              description="Automated terminals for bills, tickets, and check-ins."
              onClick={() => onSelect('kiosk')}
              color="bg-[#9DC3D1] text-white"
              accent="text-white"
            />
          </div>
        </section>

        {/* AI Wearable & Digital Health Services */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200"></div>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">AI & Wearable Health Services</h2>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Smartband Stress Detector Card */}
            <div 
              onClick={() => onSelect('smartband')}
              className="bg-slate-900 border-2 border-rose-500/30 rounded-[2.5rem] p-8 flex flex-col justify-between cursor-pointer hover:scale-[1.02] hover:shadow-2xl transition-all group relative overflow-hidden text-white"
            >
              <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-6 transition-transform mb-6">
                <Watch size={32} />
              </div>
              <div>
                <div className="inline-block px-3 py-1 bg-rose-500/20 text-rose-300 rounded-full text-[10px] font-black uppercase tracking-widest mb-2">
                  AI + WESAD ML Engine
                </div>
                <h3 className="text-2xl font-black text-white uppercase italic leading-tight">Smartband Stress Monitor</h3>
                <p className="text-xs font-medium text-slate-400 mt-2 leading-relaxed">
                  Real-time ECG / PPG heart rate variability stress detection from wearable sensors.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-rose-400 font-black text-xs uppercase tracking-widest">
                <span>Connect & Test Band</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div 
              onClick={() => onSelect('delivery')}
              className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 flex flex-col justify-between cursor-pointer hover:scale-[1.02] hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-[#F9B200] rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-6 transition-transform mb-6">
                <Truck size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 uppercase italic">Kusuri Delivery</h3>
                <p className="text-xs font-medium text-slate-400 mt-2 leading-relaxed">Refill prescriptions and medications directly to your home.</p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[#F9B200] font-black text-xs uppercase tracking-widest">
                <span>Enter Service</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div 
              onClick={() => onSelect('consultation')}
              className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 flex flex-col justify-between cursor-pointer hover:scale-[1.02] hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-[#9DC3D1] shadow-lg group-hover:rotate-6 transition-transform mb-6">
                <Globe size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 uppercase italic">Online Consultation</h3>
                <p className="text-xs font-medium text-slate-400 mt-2 leading-relaxed">Talk to clinical specialists and doctors via secure video call.</p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-slate-900 font-black text-xs uppercase tracking-widest">
                <span>Enter Service</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

          </div>
        </section>
      </div>

      <div className="mt-16 flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
        <Shield size={14} />
        <span>Secure Healthcare Environment • Station 04</span>
      </div>
    </div>
  );
}

function SelectionCard({ icon, title, description, onClick, color, accent, border }: any) {
  return (
    <button
      onClick={onClick}
      className={`${color} ${border || ''} p-10 rounded-2xl text-left transition-all transform hover:scale-[1.02] hover:shadow-2xl group relative overflow-hidden`}
    >
      <div className={`mb-8 ${accent} transition-transform group-hover:scale-110 duration-300`}>
        {icon}
      </div>
      <h2 className="text-2xl font-black mb-4 tracking-tight leading-tight">{title}</h2>
      <p className={`text-sm font-medium ${color.includes('white') ? 'text-slate-500' : 'text-slate-400'} leading-relaxed`}>
        {description}
      </p>
      <div className={`mt-8 flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] ${accent}`}>
        <span>Enter Portal</span>
        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </div>
      
      <div className={`absolute top-0 right-0 p-8 opacity-5 transform translate-x-1/4 -translate-y-1/4 scale-150`}>
        {icon}
      </div>
    </button>
  );
}
