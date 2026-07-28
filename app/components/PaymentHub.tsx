import React from 'react';
import { Patient, Medicine } from '../App';
import { CreditCard, Pill, Trash2, Plus, Minus, ArrowLeft, CheckCircle, Wallet, Info } from 'lucide-react';

interface PaymentHubProps {
  patient: Patient;
  consultationPaid: boolean;
  medicinePaid: boolean;
  onPayConsultation: () => void;
  onPayMedicine: () => void;
  onUpdateMedicine: (id: string, updates: Partial<Medicine>) => void;
  onRemoveMedicine: (id: string) => void;
  onBack: () => void;
}

export function PaymentHub({ 
  patient, 
  consultationPaid, 
  medicinePaid, 
  onPayConsultation, 
  onPayMedicine, 
  onUpdateMedicine, 
  onRemoveMedicine,
  onBack
}: PaymentHubProps) {
  
  const totalMedicineCost = patient.medicines.reduce((sum, m) => sum + (m.unitPrice * m.quantity), 0);
  const grandTotal = (consultationPaid ? 0 : patient.consultationFee) + (medicinePaid ? 0 : totalMedicineCost);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
          <ArrowLeft size={24} className="text-slate-600" />
        </button>
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Financial Planning & Payment</h2>
          <p className="text-slate-500 font-medium italic">"Ensuring healthcare is affordable for your family"</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Consultation */}
          <section className={`bg-white border-2 rounded-[2.5rem] p-8 transition-all ${consultationPaid ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 shadow-sm'}`}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${consultationPaid ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white'}`}>
                  {consultationPaid ? <CheckCircle size={24} /> : <span className="font-black">1</span>}
                </div>
                <h3 className="text-xl font-black text-slate-900">Step 1: Consultation Fee</h3>
              </div>
              {consultationPaid && <span className="text-emerald-600 font-black text-xs uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">Paid</span>}
            </div>

            <div className="flex justify-between items-center bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Standard Visit Fee</p>
                <p className="text-2xl font-black text-slate-900">¥{patient.consultationFee.toLocaleString()}</p>
              </div>
              {!consultationPaid && (
                <button 
                  onClick={onPayConsultation}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-xl font-black transition-all flex items-center gap-2"
                >
                  <Wallet size={18} />
                  <span>Pay Now</span>
                </button>
              )}
            </div>
          </section>

          {/* Step 2: Medicine Customization */}
          <section className={`bg-white border-2 rounded-[2.5rem] p-8 transition-all ${!consultationPaid ? 'opacity-50 pointer-events-none grayscale' : 'border-slate-200 shadow-sm'}`}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${medicinePaid ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white'}`}>
                  {medicinePaid ? <CheckCircle size={24} /> : <span className="font-black">2</span>}
                </div>
                <h3 className="text-xl font-black text-slate-900">Step 2: Medicine Review</h3>
              </div>
              {!consultationPaid && (
                <div className="flex items-center gap-2 text-slate-400">
                  <Info size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Complete Step 1 First</span>
                </div>
              )}
            </div>

            <div className="space-y-4 mb-8">
              <p className="text-sm text-slate-500 font-medium px-2">
                Review your prescribed medicines below. You can adjust quantities or remove items to fit your budget.
              </p>
              {patient.medicines.map((med) => (
                <div key={med.id} className="group relative bg-slate-50 hover:bg-white border border-slate-100 hover:border-teal-200 rounded-2xl p-4 transition-all hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
                        <Pill size={20} />
                      </div>
                      <div>
                        <h4 className="font-black text-slate-900">{med.name}</h4>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">{med.dosage}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                        <button 
                          onClick={() => onUpdateMedicine(med.id, { quantity: Math.max(1, med.quantity - 1) })}
                          className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-lg text-slate-400"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-black text-sm">{med.quantity}</span>
                        <button 
                          onClick={() => onUpdateMedicine(med.id, { quantity: med.quantity + 1 })}
                          className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-lg text-teal-600"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <div className="text-right w-24">
                        <p className="text-xs text-slate-400 font-bold">¥{med.unitPrice}/unit</p>
                        <p className="text-lg font-black text-slate-900">¥{(med.unitPrice * med.quantity).toLocaleString()}</p>
                      </div>

                      <button 
                        onClick={() => onRemoveMedicine(med.id)}
                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {!medicinePaid && consultationPaid && (
              <div className="bg-teal-50 border-2 border-teal-200 rounded-2xl p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-teal-800 uppercase tracking-widest mb-1">Medicine Subtotal</p>
                  <p className="text-3xl font-black text-teal-900">¥{totalMedicineCost.toLocaleString()}</p>
                </div>
                <button 
                  onClick={onPayMedicine}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-10 py-4 rounded-xl font-black shadow-lg shadow-teal-500/20 transition-all flex items-center gap-2"
                >
                  <CreditCard size={20} />
                  <span>Pay Medicine Bill</span>
                </button>
              </div>
            )}
            
            {medicinePaid && (
              <div className="bg-emerald-100 border-2 border-emerald-200 rounded-2xl p-6 text-center">
                <p className="text-emerald-800 font-black text-lg">All Bills Settled</p>
                <p className="text-emerald-600 text-sm font-medium">Please proceed to Pharmacy Window for collection.</p>
              </div>
            )}
          </section>
        </div>

        {/* Financial Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[2rem] p-8 text-white sticky top-24">
            <h3 className="text-xl font-black mb-8 border-b border-slate-800 pb-4 tracking-tight">Visit Statement</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400 font-bold uppercase tracking-wider">Patient</span>
                <span className="font-black text-teal-400">#A-108</span>
              </div>
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Consultation</span>
                  <span className={`font-bold ${consultationPaid ? 'text-slate-500 line-through' : ''}`}>
                    ¥{patient.consultationFee.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Medicines ({patient.medicines.length})</span>
                  <span className={`font-bold ${medicinePaid ? 'text-slate-500 line-through' : ''}`}>
                    ¥{totalMedicineCost.toLocaleString()}
                  </span>
                </div>
              </div>
              
              <div className="pt-6 border-t-2 border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black tracking-tight text-teal-400 uppercase">Total Due</span>
                  <span className="text-3xl font-black">¥{grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
              <div className="flex items-start gap-3">
                <Info size={16} className="text-teal-400 shrink-0 mt-1" />
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Financial Aid Available: If the medicine bill exceeds ¥10,000, you can opt for installment plans at Counter 1.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
