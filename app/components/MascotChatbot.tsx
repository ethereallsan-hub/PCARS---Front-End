import React, { useState, useEffect, useRef } from 'react';
import mascot from 'figma:asset/103605d30a0afd7f59d89f4ca2c09f2a7b14c968.png';
import { MessageCircle, X, Send, Loader2, Sparkles, HelpCircle, MapPin, Receipt, Pill } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

// Advanced response dictionary
const RESPONSE_MAP: Array<{ keywords: string[], responses: string[] }> = [
  {
    keywords: ['How should I go?', 'tell me the directions', 'directions', 'path'],
    responses: [
      "Kindly reach the elevator near Daily Yamazaka in 1F,2F and take the elevator to the 7F and take a right and a left consecutively and mark your presence in the reception"
    ]
  },
  {
    keywords: ['hi', 'hello', 'hey', 'greetings', 'konnichiwa'],
    responses: [
      "Hello! I'm the Excel Guide. How can I assist you in your hospital visit today?",
      "Hi there! Welcome to the PCARS system. I'm here to help you navigate our hospital services.",
      "Greetings! Need help finding where to go next?"
    ]
  },
  {
    keywords: ['where', 'room', 'location', 'go', 'station', 'map', 'find'],
    responses: [
      "You can find your current destination in the 'Status' tab. It's highlighted with a blue marker!",
      "I can guide you! Most consultations are on the 3rd floor, while the Lab is on the 2nd. Check your status for specific room numbers.",
      "Are you looking for Station 302? That's where Dr. Kurashima is currently seeing patients."
    ]
  },
  {
    keywords: ['bill', 'pay', 'cost', 'money', 'expensive', 'price', 'fee', 'payment', 'paypay', 'ic card'],
    responses: [
      "I see you're asking about billing. You can settle your fees at any Kiosk. For amounts under ¥5,000, we accept PayPay and IC cards!",
      "Your current statement is available in the 'Billing' tab. If you think there's a mistake, I can call a staff member for you.",
      "We aim for transparency! You can customize your medicine quantities to manage costs better in the Pharmacy section."
    ]
  },
  {
    keywords: ['doctor', 'kurashima', 'deropp', 'physician', 'appointment'],
    responses: [
      "Dr. Deropp Kurashima is a specialist in General Medicine. He's known for being very thorough with elderly patients!",
      "Your appointment with Dr. Kurashima is scheduled soon. Please ensure you've checked in at the kiosk first.",
      "Need to reschedule? You can do that through the 'Appointment' kiosk terminal."
    ]
  },
  {
    keywords: ['medicine', 'pharmacy', 'pill', 'drug', 'prescription', 'pharmacy window'],
    responses: [
      "The pharmacy is located near the main exit. You'll receive a notification when your medicine is ready for collection.",
      "Remember, we only start preparing medicines after billing is confirmed. This keeps our pharmacy efficient!",
      "You can see your prescribed medicines in the 'Billing' tab breakdown."
    ]
  },
  {
    keywords: ['thank', 'thanks', 'arigato'],
    responses: [
      "You're very welcome! I'm happy to help.",
      "No problem at all! Is there anything else you need to know?",
      "Always happy to be of service. Have a wonderful day at the hospital!"
    ]
  },
  {
    keywords: ['help', 'assist', 'manual', 'how to'],
    responses: [
      "I can help with: finding rooms, explaining your bill, checking lab status, or calling for staff assistance. What's on your mind?",
      "Stuck? Try checking the 'Status' tab first for your current step in the hospital process.",
      "I'm your digital assistant! Just type what you're looking for and I'll try to find it."
    ]
  }
];

const DEFAULT_RESPONSES = [
  "That's a great question! I'm still learning about that specific topic. Would you like me to call a staff member for you?",
  "I'm not quite sure about that. Could you try rephrasing? You can ask about 'billing', 'rooms', or 'doctors'.",
  "Hmm, I couldn't find a direct answer. However, you can check the hospital directory on the main floor for more details."
];

export function MascotChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Hello! I'm your personal hospital assistant, the Excel Guide. How can I help you navigate your visit today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate "Backend" processing logic
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let botResponse = "";

      // Find matching response based on keywords
      const match = RESPONSE_MAP.find(item => 
        item.keywords.some(keyword => lowerInput.includes(keyword))
      );

      if (match) {
        botResponse = match.responses[Math.floor(Math.random() * match.responses.length)];
      } else {
        botResponse = DEFAULT_RESPONSES[Math.floor(Math.random() * DEFAULT_RESPONSES.length)];
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-96 bg-white border-4 border-slate-900 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#9DC3D1] p-6 text-white flex items-center justify-between border-b-4 border-slate-900">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/20 rounded-2xl blur-md animate-pulse"></div>
                  <img src={mascot} alt="Mascot" className="relative w-12 h-12 rounded-2xl bg-white object-contain p-1 border-2 border-white/50" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tighter italic">Excel Guide</p>
                  <div className="flex items-center gap-1">
                    <Sparkles size={10} className="text-white animate-pulse" />
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">AI Assistant Online</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="bg-slate-900/10 hover:bg-slate-900/20 p-2 rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Chat Area */}
            <div ref={scrollRef} className="h-[400px] p-6 overflow-y-auto bg-[#F4F8FA] flex flex-col gap-4 scroll-smooth">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-4 text-xs font-black leading-relaxed max-w-[85%] shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-slate-900 text-white rounded-[1.5rem] rounded-tr-none' 
                      : 'bg-white border-2 border-slate-100 text-slate-700 rounded-[1.5rem] rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border-2 border-slate-100 p-4 rounded-[1.5rem] rounded-tl-none flex items-center gap-3">
                    <div className="flex gap-1">
                       <span className="w-1.5 h-1.5 bg-[#9DC3D1] rounded-full animate-bounce"></span>
                       <span className="w-1.5 h-1.5 bg-[#9DC3D1] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                       <span className="w-1.5 h-1.5 bg-[#9DC3D1] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest italic">Guide is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="px-6 py-3 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
              <SuggestionChip icon={<MapPin size={10}/>} text="Where to go?" onClick={() => { setInput("Where should I go now?"); }} />
              <SuggestionChip icon={<Receipt size={10}/>} text="Check Bill" onClick={() => { setInput("How much is my bill?"); }} />
              <SuggestionChip icon={<Pill size={10}/>} text="Pharmacy" onClick={() => { setInput("Where is the pharmacy?"); }} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t-4 border-slate-900 flex gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your guide..." 
                className="flex-1 bg-slate-50 border-2 border-slate-200 rounded-2xl px-5 py-3 text-xs font-bold focus:outline-none focus:border-[#9DC3D1] focus:bg-white transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-[#9DC3D1] text-white p-3 rounded-2xl hover:bg-slate-900 transition-all disabled:opacity-50 shadow-lg active:scale-95"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative"
      >
        <div className="absolute -top-14 right-0 bg-white px-5 py-2.5 rounded-2xl shadow-2xl border-2 border-slate-900 opacity-0 group-hover:opacity-100 transition-all -translate-y-2 group-hover:translate-y-0 pointer-events-none whitespace-nowrap">
          <p className="text-xs font-black text-slate-900 uppercase tracking-tighter italic">Chat with Excel Guide</p>
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r-2 border-b-2 border-slate-900 rotate-45"></div>
        </div>
        
        <div className="w-20 h-20 bg-white border-4 border-slate-900 rounded-[2rem] shadow-[0_16px_32px_rgba(0,0,0,0.15)] flex items-center justify-center p-3 hover:scale-110 transition-transform active:scale-95 relative overflow-hidden group-hover:rotate-3">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#9DC3D1]/10"></div>
          <img src={mascot} alt="Mascot" className="w-full h-full object-contain relative z-10" />
        </div>
        
        <div className="absolute -top-1 -right-1 w-8 h-8 bg-[#F9B200] border-4 border-slate-900 rounded-2xl flex items-center justify-center animate-bounce shadow-lg">
          <MessageCircle size={14} className="text-white fill-current" />
        </div>
      </button>
    </div>
  );
}

function SuggestionChip({ icon, text, onClick }: { icon: React.ReactNode, text: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2 rounded-full whitespace-nowrap hover:bg-[#9DC3D1] hover:text-white hover:border-[#9DC3D1] transition-all text-[10px] font-black uppercase tracking-widest"
    >
      {icon}
      {text}
    </button>
  );
}
