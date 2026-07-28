import React from 'react';
import logo from 'figma:asset/1247410180ce52f53615c58897962813115c6a0d.png';
import { Module } from '../App';
import { Stethoscope, Receipt, Pill, Microscope } from 'lucide-react';

interface HeaderProps {
  currentModule: Module;
  onNavigate: (module: Module) => void;
}

export function Header({ currentModule, onNavigate }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onNavigate('doctor')}>
          <img 
            src={logo} 
            alt="Excel System Product" 
            className="h-14 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="h-10 w-px bg-slate-200 mx-2" />
          <div>
            <h1 className="text-xl font-black tracking-tight text-[#000000] leading-none">PCARS</h1>
            <p className="text-[10px] text-[#333333] font-bold uppercase tracking-widest mt-1">Hospital Management</p>
          </div>
        </div>

        <nav className="flex items-center gap-2 bg-[#B9D9E3]/20 p-1.5 rounded-xl border border-[#B9D9E3]/40">
          <NavItem 
            active={currentModule === 'doctor'} 
            onClick={() => onNavigate('doctor')}
            icon={<Stethoscope size={18} />}
            label="Doctor"
          />
          <NavItem 
            active={currentModule === 'lab'} 
            onClick={() => onNavigate('lab')}
            icon={<Microscope size={18} />}
            label="Lab"
          />
          <NavItem 
            active={currentModule === 'billing'} 
            onClick={() => onNavigate('billing')}
            icon={<Receipt size={18} />}
            label="Billing"
          />
          <NavItem 
            active={currentModule === 'pharmacy'} 
            onClick={() => onNavigate('pharmacy')}
            icon={<Pill size={18} />}
            label="Pharmacy"
          />
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:block text-right">
            <p className="text-sm font-bold text-[#333333]">Central Station</p>
            <p className="text-[10px] text-[#9DC3D1] font-black uppercase tracking-widest">Admin Access</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#F9B200] flex items-center justify-center text-white font-black shadow-md border-2 border-white">
            AD
          </div>
        </div>
      </div>
    </header>
  );
}

function NavItem({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all
        ${active 
          ? 'bg-[#9DC3D1] text-white shadow-lg shadow-[#9DC3D1]/20 transform scale-105' 
          : 'text-slate-500 hover:text-[#9DC3D1] hover:bg-white'
        }
      `}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
