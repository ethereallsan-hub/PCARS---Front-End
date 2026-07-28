import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Truck, QrCode, Search, ShoppingBag, 
  Plus, Minus, Trash2, MapPin, Clock, 
  CreditCard, CheckCircle2, Pill, ClipboardList,
  Scan, Package, ChevronRight, AlertCircle, Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Patient, Medicine } from '../App';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MedicineDeliveryPortalProps {
  patient: Patient;
  onBack: () => void;
}

type DeliveryStep = 'menu' | 'scan' | 'catalog' | 'cart' | 'checkout' | 'success';

const MOCK_CATALOG: Partial<Medicine>[] = [
  { id: 'c1', name: 'Loxonin S (Pain Relief)', dosage: '60mg', unitPrice: 850, quantity: 1 },
  { id: 'c2', name: 'Gaster 10 (Stomach)', dosage: '10mg', unitPrice: 1200, quantity: 1 },
  { id: 'c3', name: 'Allegra FX (Allergy)', dosage: '60mg', unitPrice: 1580, quantity: 1 },
  { id: 'c4', name: 'Eve Quick DX', dosage: '40 tabs', unitPrice: 1850, quantity: 1 },
  { id: 'c5', name: 'Bufferin A', dosage: '20 tabs', unitPrice: 980, quantity: 1 },
  { id: 'c6', name: 'Pabron Gold A', dosage: '44 packets', unitPrice: 2100, quantity: 1 },
];

export function MedicineDeliveryPortal({ patient, onBack }: MedicineDeliveryPortalProps) {
  const [step, setStep] = useState<DeliveryStep>('menu');
  const [cart, setCart] = useState<Medicine[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [homeAddress, setHomeAddress] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isUsingMockFeed, setIsUsingMockFeed] = useState(false);

  const startCamera = async () => {
    setIsScanning(true);
    setIsUsingMockFeed(false);
    
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      handleMockScan();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      // Simulate scan detection after 3 seconds
      setTimeout(() => {
        const currentStream = streamRef.current;
        if (currentStream) {
          currentStream.getTracks().forEach(track => track.stop());
        }
        setIsScanning(false);
        const previousMeds = patient.medicines.map(m => ({ ...m, quantity: m.originalQuantity }));
        setCart(previousMeds);
        setStep('cart');
        toast.success("Prescription Scanned", {
          description: "Your previous medications have been added to your cart."
        });
      }, 3000);
    } catch (err: any) {
      console.error("Camera error:", err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        toast.info("Permission Denied", {
          description: "Falling back to simulated scanner."
        });
        handleMockScan();
      } else {
        handleMockScan();
      }
    }
  };

  const handleMockScan = () => {
    setIsUsingMockFeed(true);
    setTimeout(() => {
      setIsScanning(false);
      setIsUsingMockFeed(false);
      const previousMeds = patient.medicines.map(m => ({ ...m, quantity: m.originalQuantity }));
      setCart(previousMeds);
      setStep('cart');
      toast.success("Prescription Scanned (Simulated)", {
        description: "Your medications have been automatically identified."
      });
    }, 3000);
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const addToCart = (med: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === med.id);
      if (existing) {
        return prev.map(item => item.id === med.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...med, quantity: 1 }];
    });
    toast.success(`Added ${med.name} to cart`);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const deliveryFee = totalPrice > 5000 ? 0 : 500;
  const totalCharged = totalPrice + deliveryFee;

  const handleOrder = () => {
    if (!homeAddress || homeAddress.length < 5) {
      toast.error("Delivery Address Required", {
        description: "Please enter your full home address before placing the order."
      });
      return;
    }

    toast.promise(new Promise(resolve => setTimeout(resolve, 2000)), {
      loading: 'Processing Secure Payment...',
      success: () => {
        setStep('success');
        return 'Order Placed Successfully!';
      }
    });
  };

  const filteredCatalog = MOCK_CATALOG.filter(m => 
    m.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <button 
          onClick={step === 'menu' ? onBack : () => setStep('menu')} 
          className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-[0.2em] hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={14} />
          {step === 'menu' ? 'Exit Delivery' : 'Back to Menu'}
        </button>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setStep('cart')}
            className="relative p-2 bg-white rounded-2xl border-2 border-slate-900 shadow-sm hover:scale-105 transition-transform"
          >
            <ShoppingBag size={20} className="text-slate-900" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#F9B200] text-white rounded-full flex items-center justify-center text-[10px] font-black border-2 border-slate-900 shadow-lg">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'menu' && (
          <motion.div 
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#F9B200] rounded-[2rem] text-white shadow-xl mb-4">
                <Truck size={40} />
              </div>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic">Kusuri Delivery</h1>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Safe & Swift Home Medicine Delivery</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <MenuCard 
                icon={<Scan size={48} />}
                title="Scan Prescription"
                desc="Upload your last prescription for a quick refill delivery."
                onClick={() => setStep('scan')}
                accent="#F9B200"
              />
              <MenuCard 
                icon={<Search size={48} />}
                title="Custom Purchase"
                desc="Browse our catalog for over-the-counter medicines."
                onClick={() => setStep('catalog')}
                accent="#9DC3D1"
              />
            </div>

            <div className="bg-white/50 backdrop-blur-sm border-2 border-dashed border-slate-200 rounded-[2.5rem] p-10 flex items-center gap-8">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <CheckCircle2 size={32} />
              </div>
              <div>
                <p className="text-lg font-black text-slate-900 uppercase italic">Free Delivery Over ¥5,000</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Available for all semi-urban community zones</p>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'scan' && (
          <motion.div 
            key="scan"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] border-4 border-slate-900 shadow-2xl overflow-hidden p-12 text-center"
          >
            <div className="mb-10 space-y-4">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Scan Last Prescription</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Point your camera at the medical document</p>
            </div>

            <div className="relative max-w-sm mx-auto aspect-[3/4] bg-slate-900 rounded-[2.5rem] border-4 border-slate-900 flex flex-col items-center justify-center gap-6 overflow-hidden shadow-2xl">
              {isScanning ? (
                <div className="absolute inset-0">
                   {isUsingMockFeed ? (
                      <ImageWithFallback 
                        src="https://images.unsplash.com/photo-1576091160550-2173dad99978?w=400" 
                        className="w-full h-full object-cover opacity-40 grayscale" 
                      />
                   ) : (
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        className="w-full h-full object-cover opacity-80"
                      />
                   )}
                   <div className="absolute inset-0 border-[40px] border-black/40"></div>
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 border-2 border-[#F9B200] rounded-xl shadow-[0_0_20px_#F9B200]"></div>
                   <div className="absolute top-[20%] left-0 w-full h-1 bg-[#F9B200] shadow-[0_0_20px_#F9B200] animate-[scan_2s_ease-in-out_infinite]"></div>
                   
                   <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full">
                     <p className="text-[10px] font-black text-white uppercase tracking-widest animate-pulse">Detecting Document...</p>
                   </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-6">
                  <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center">
                    <QrCode size={48} className="text-white/20" />
                  </div>
                  <button 
                    onClick={startCamera}
                    className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#F9B200] transition-colors shadow-lg active:scale-95"
                  >
                    Open Camera
                  </button>
                </div>
              )}
            </div>

            <div className="mt-12 flex items-center justify-center gap-6 text-slate-400">
               <div className="flex flex-col items-center gap-1">
                 <ClipboardList size={20} />
                 <span className="text-[10px] font-bold uppercase">History</span>
               </div>
               <div className="w-px h-8 bg-slate-200"></div>
               <div className="flex flex-col items-center gap-1">
                 <Shield size={20} />
                 <span className="text-[10px] font-bold uppercase">HIPAA Secure</span>
               </div>
            </div>
          </motion.div>
        )}

        {step === 'catalog' && (
          <motion.div 
            key="catalog"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Custom Buy</h2>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Search our inventory for OTC meds</p>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search medicine name..." 
                  className="w-full bg-white border-2 border-slate-900 rounded-2xl pl-12 pr-6 py-4 text-sm font-black focus:outline-none focus:ring-4 focus:ring-[#9DC3D1]/20 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCatalog.map((med) => (
                <div key={med.id} className="bg-white rounded-[2rem] border-2 border-slate-100 p-6 flex gap-6 hover:shadow-xl hover:border-slate-200 transition-all group">
                  <div className="w-24 h-24 rounded-2xl bg-slate-50 flex-shrink-0 overflow-hidden">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400" 
                      alt={med.name!} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-black text-slate-900 leading-tight">{med.name}</h4>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{med.dosage}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xl font-black text-slate-900">¥{med.unitPrice?.toLocaleString()}</span>
                      <button 
                        onClick={() => addToCart(med)}
                        className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-[#9DC3D1] transition-colors shadow-lg active:scale-90"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'cart' && (
          <motion.div 
            key="cart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Your Cart</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Review your delivery items</p>
            </div>

            {cart.length === 0 ? (
              <div className="bg-white rounded-[3rem] border-4 border-slate-900 p-20 text-center space-y-6">
                <ShoppingBag size={80} className="mx-auto text-slate-200" />
                <h3 className="text-2xl font-black text-slate-900 uppercase">Your cart is empty</h3>
                <button 
                  onClick={() => setStep('catalog')}
                  className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest"
                >
                  Go to Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="bg-white border-2 border-slate-100 rounded-3xl p-6 flex items-center gap-6 shadow-sm">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-[#F9B200]">
                        <Pill size={32} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-black text-slate-900 leading-tight">{item.name}</h4>
                        <p className="text-xs font-bold text-slate-400">{item.dosage}</p>
                      </div>
                      <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-2">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 text-slate-400 hover:text-slate-900 transition-colors"><Minus size={16}/></button>
                        <span className="w-8 text-center font-black text-slate-900">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 text-slate-400 hover:text-slate-900 transition-colors"><Plus size={16}/></button>
                      </div>
                      <div className="text-right min-w-[100px]">
                        <p className="text-lg font-black text-slate-900">¥{(item.unitPrice * item.quantity).toLocaleString()}</p>
                        <button onClick={() => removeFromCart(item.id)} className="text-rose-500 hover:text-rose-700 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-2xl space-y-6">
                    <h3 className="text-xl font-black uppercase italic tracking-tight border-b border-white/10 pb-4">Order Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm font-bold text-slate-400 uppercase tracking-widest">
                        <span>Subtotal</span>
                        <span className="text-white">¥{totalPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-slate-400 uppercase tracking-widest">
                        <span>Delivery Fee</span>
                        <span className={deliveryFee === 0 ? "text-emerald-400" : "text-white"}>
                          {deliveryFee === 0 ? "FREE" : `¥${deliveryFee}`}
                        </span>
                      </div>
                      <div className="pt-4 border-t border-white/20 flex justify-between items-end">
                        <span className="text-xs font-black uppercase text-[#F9B200]">Total</span>
                        <span className="text-4xl font-black italic">¥{totalCharged.toLocaleString()}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setStep('checkout')}
                      className="w-full bg-[#F9B200] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-[#F9B200]/30 hover:scale-[1.02] transition-transform active:scale-95"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                  {totalPrice < 5000 && (
                    <div className="bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-6 flex items-start gap-4">
                      <AlertCircle className="text-emerald-500 shrink-0" size={20} />
                      <p className="text-[10px] font-black text-emerald-700 uppercase leading-relaxed">
                        Add ¥{(5000 - totalPrice).toLocaleString()} more for <span className="underline">FREE DELIVERY</span>!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {step === 'checkout' && (
          <motion.div 
            key="checkout"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Address Details</h2>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Where should we deliver?</p>
              </div>

              <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 p-8 space-y-8 shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-900">
                    <MapPin size={20} className="text-[#F9B200]" />
                    <h4 className="text-sm font-black uppercase tracking-widest">Home Address</h4>
                  </div>
                  <div className="space-y-3">
                    <input 
                      type="text" 
                      value={homeAddress}
                      onChange={(e) => setHomeAddress(e.target.value)}
                      placeholder="Enter full home address..."
                      className="w-full bg-slate-50 border-2 border-slate-900 rounded-2xl px-6 py-4 text-sm font-black focus:bg-white transition-all outline-none placeholder:text-slate-300"
                    />
                    <textarea 
                      value={deliveryNote}
                      onChange={(e) => setDeliveryNote(e.target.value)}
                      placeholder="Special instructions (e.g., Gate code, Floor #)"
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white transition-all outline-none min-h-[100px] resize-none"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-900">
                    <Clock size={20} className="text-[#9DC3D1]" />
                    <h4 className="text-sm font-black uppercase tracking-widest">Est. Delivery Time</h4>
                  </div>
                  <div className="p-5 bg-[#9DC3D1]/10 rounded-2xl border border-[#9DC3D1]/20 flex items-center justify-between">
                     <span className="text-xs font-black text-slate-900 uppercase">Within 45 Minutes</span>
                     <span className="text-[10px] font-black text-[#9DC3D1] uppercase tracking-widest">Priority Queue</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
               <div className="bg-white border-4 border-slate-900 rounded-[3rem] p-10 space-y-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#F9B200]/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  
                  <h3 className="text-2xl font-black uppercase italic tracking-tight border-b-2 border-slate-50 pb-6">Final Summary</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-black uppercase text-slate-400 tracking-widest">
                       <span>Medicine Total</span>
                       <span className="text-slate-900">¥{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                       <span className="text-slate-400">Delivery Charge</span>
                       <span className={deliveryFee === 0 ? "text-emerald-500" : "text-rose-500"}>
                         {deliveryFee === 0 ? "FREE" : `+ ¥${deliveryFee}`}
                       </span>
                    </div>
                    <div className="pt-6 border-t-2 border-slate-900 flex justify-between items-end">
                       <span className="text-sm font-black uppercase text-[#F9B200]">Total to Pay</span>
                       <span className="text-5xl font-black italic text-slate-900">¥{totalCharged.toLocaleString()}</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleOrder}
                    className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-sm uppercase tracking-[0.3em] shadow-xl hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center gap-3 mt-4"
                  >
                    <Package size={20} className="text-[#F9B200]" />
                    Confirm & Order
                  </button>
                  
                  <p className="text-[10px] font-bold text-slate-400 text-center uppercase tracking-widest">
                    Safe payment powered by Excel Pay Secure
                  </p>
               </div>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center space-y-8 py-20"
          >
            <div className="relative inline-block">
               <div className="absolute inset-0 bg-emerald-100 rounded-full blur-3xl animate-pulse"></div>
               <div className="relative w-32 h-32 bg-emerald-500 rounded-[3rem] flex items-center justify-center text-white shadow-2xl rotate-3">
                 <CheckCircle2 size={64} />
               </div>
               <motion.div 
                 animate={{ y: [0, -10, 0] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="absolute -top-4 -right-4 w-12 h-12 bg-[#F9B200] rounded-2xl flex items-center justify-center text-white shadow-lg -rotate-12"
               >
                 <Truck size={24} />
               </motion.div>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Order Confirmed!</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs leading-loose">
                Medicines are being prepared. Track your delivery in real-time through the Excel App.
              </p>
            </div>

            <button 
              onClick={onBack}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:scale-[1.02] transition-transform"
            >
              Return Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuCard({ icon, title, desc, onClick, accent }: any) {
  return (
    <button 
      onClick={onClick}
      className="bg-white p-10 rounded-[2.5rem] border-2 border-slate-100 text-center flex flex-col items-center gap-6 group hover:scale-[1.05] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] transition-all duration-500"
    >
      <div 
        className="w-20 h-20 rounded-[1.5rem] flex items-center justify-center transition-all group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-lg"
        style={{ backgroundColor: `${accent}15`, color: accent }}
      >
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tight">{title}</h3>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed">{desc}</p>
      </div>
    </button>
  );
}
