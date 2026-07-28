import React, { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { Header } from './components/Header';
import { PatientPortal } from './components/PatientPortal';
import { ManagementPortal } from './components/ManagementPortal';
import { HomeSelection } from './components/HomeSelection';
import { motion, AnimatePresence } from 'motion/react';

import { KioskPortal } from './components/KioskPortal';
import { FlowBackground } from './components/FlowBackground';
import { MascotChatbot } from './components/MascotChatbot';
import { MedicineDeliveryPortal } from './components/MedicineDeliveryPortal';
import { OnlineConsultationPortal } from './components/OnlineConsultationPortal';
import { SmartbandStressPortal } from './components/SmartbandStressPortal';

export type UserRole = 'home' | 'management' | 'patient' | 'kiosk' | 'delivery' | 'consultation' | 'smartband';

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  quantity: number;
  originalQuantity: number;
  unitPrice: number;
  confirmed: boolean;
  customized?: boolean;
}

export interface Patient {
  id: string;
  token: string;
  name: string;
  age: number;
  gender: string;
  status: 'to-doctor' | 'consulting' | 'to-lab' | 'to-billing' | 'to-pharmacy' | 'completed';
  diagnosis: string;
  doctorType: string;
  tests: string[];
  medicines: Medicine[];
  consultationPaid: boolean;
  labPaid: boolean;
  pharmacyPaid: boolean;
  labCompleted: boolean;
  hasCustomRequirements: boolean;
  customNotes?: string;
}

const INITIAL_PATIENTS: Patient[] = [
  {
    id: "P-44021",
    token: "A-108",
    name: "Hiroshi Yamada (山田 裕)",
    age: 78,
    gender: "Male",
    status: 'to-doctor',
    diagnosis: "Hypertension, Knee Osteoarthritis",
    doctorType: "Dr. Deropp Kurashima",
    tests: ["Knee X-Ray"],
    medicines: [
      { id: 'm1', name: 'Amlodipine 5mg', dosage: '1 tab daily', quantity: 30, originalQuantity: 30, unitPrice: 50, confirmed: true },
      { id: 'm2', name: 'Loxoprofen Sodium 60mg', dosage: 'As needed', quantity: 20, originalQuantity: 20, unitPrice: 35, confirmed: true },
    ],
    consultationPaid: false,
    labPaid: false,
    pharmacyPaid: false,
    labCompleted: false,
    hasCustomRequirements: false,
  },
  {
    id: "P-44022",
    token: "B-205",
    name: "Hana Tanaka (田中 はな)",
    age: 82,
    gender: "Female",
    status: 'to-lab',
    diagnosis: "Type 2 Diabetes, Diabetic Retinopathy",
    doctorType: "Dr. Deropp Kurashima",
    tests: ["HbA1c Blood Test", "Urinalysis"],
    medicines: [
      { id: 'm3', name: 'Metformin 500mg', dosage: '2 tabs daily', quantity: 60, originalQuantity: 60, unitPrice: 45, confirmed: true },
    ],
    consultationPaid: true,
    labPaid: false,
    pharmacyPaid: false,
    labCompleted: false,
    hasCustomRequirements: true,
  }
];

export default function App() {
  const [role, setRole] = useState<UserRole>('home');
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);

  const updatePatient = (updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  };

  const renderContent = () => {
    switch (role) {
      case 'home':
        return <HomeSelection onSelect={setRole} />;
      case 'patient':
        return <PatientPortal patient={patients[0]} onUpdate={updatePatient} onBack={() => setRole('home')} />;
      case 'management':
        return <ManagementPortal patients={patients} onUpdate={updatePatient} onBack={() => setRole('home')} />;
      case 'kiosk':
        return <KioskPortal patient={patients[0]} onUpdate={updatePatient} onBack={() => setRole('home')} />;
      case 'delivery':
        return <MedicineDeliveryPortal patient={patients[0]} onBack={() => setRole('home')} />;
      case 'consultation':
        return <OnlineConsultationPortal onBack={() => setRole('home')} />;
      case 'smartband':
        return <SmartbandStressPortal onBack={() => setRole('home')} />;
      default:
        return <HomeSelection onSelect={setRole} />;
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 relative">
      <FlowBackground />
      {role === 'management' && (
        <Header 
          currentRole={role} 
          onNavigate={setRole} 
        />
      )}
      
      <main className={`${role === 'management' ? 'max-w-7xl mx-auto px-6 py-8' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <MascotChatbot />
      <Toaster position="top-right" richColors />
    </div>
  );
}
