import React, { useState } from 'react';
import { Patient } from '../App';
import { Smartphone, Send, X, ShieldCheck } from 'lucide-react';

interface SMSPreviewProps {
  patient: Patient;
  billingCounter: string;
  pharmacyWindow: string;
  onSend: () => void;
  onCancel: () => void;
}

export function SMSPreview({ 
  patient, 
  billingCounter, 
  pharmacyWindow, 
  onSend, 
  onCancel 
}: SMSPreviewProps) {
  const [phoneNumber, setPhoneNumber] = useState(patient.phone);

  const message = `[Community Hospital]\nToday's visit - Next steps for Mr. Sato\nStep 1: Billing ${billingCounter}, 3 people ahead.\nStep 2: Pharmacy ${pharmacyWindow}, 5 people ahead.`;

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl border border-neutral-200 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
              <Smartphone size={24} />
            </div>
            <div>
              <h3 className="font-bold text-neutral-900">Send Mobile Notification</h3>
              <p className="text-xs text-neutral-500 font-medium tracking-tight">SMS/LINE Routing Message</p>
            </div>
          </div>
          <button onClick={onCancel} className="text-neutral-400 hover:text-neutral-600">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div>
            <label className="block text-xs font-black text-neutral-400 uppercase tracking-widest mb-2">Recipient Phone</label>
            <div className="relative">
              <input 
                type="text" 
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full bg-neutral-50 border-2 border-neutral-100 rounded-2xl px-5 py-4 font-bold text-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-full border border-emerald-200">
                <ShieldCheck size={14} />
                <span className="text-[10px] font-black uppercase tracking-tight">Verified</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-neutral-400 uppercase tracking-widest mb-2">Message Preview</label>
            <div className="bg-neutral-900 text-white rounded-3xl p-6 relative">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-neutral-800 rounded-full" />
              <div className="mt-4 space-y-4">
                <div className="bg-blue-600 rounded-2xl p-4 text-sm font-medium inline-block max-w-[90%] float-left">
                  <pre className="whitespace-pre-wrap font-sans leading-relaxed">
                    {message}
                  </pre>
                </div>
              </div>
              <div className="clear-both pt-6 text-[10px] text-neutral-500 text-center uppercase font-black tracking-widest">
                Mockup Preview
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onCancel}
              className="flex-1 py-4 px-6 border-2 border-neutral-200 rounded-2xl font-bold text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onSend}
              className="flex-2 py-4 px-6 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              <Send size={20} />
              <span>Send Message</span>
            </button>
          </div>
        </div>
      </div>
      
      <p className="text-center text-xs text-neutral-400 font-medium px-12 leading-relaxed">
        Notifications are encrypted. Message delivery status will be tracked in the Live Status dashboard.
      </p>
    </div>
  );
}
