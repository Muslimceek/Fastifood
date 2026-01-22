
import React, { useState } from 'react';
import { X, Minus, Plus, MapPin, CreditCard, ArrowRight, Check, Trash2, ShieldCheck, ChevronRight } from 'lucide-react';
import { CartItem, Address, PaymentMethod } from '../../types';
import { useHaptic } from '../../hooks/useHaptic';

interface CartDrawerProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClose: () => void;
  onCheckout: (address: Address, payment: PaymentMethod) => void;
}

// Mock Data for MVP
const MOCK_ADDRESSES: Address[] = [
    { id: 'addr1', label: 'Home Base', street: '123 Cyber Ave', city: 'Neo Tokyo', lat: 0, lng: 0 },
    { id: 'addr2', label: 'Office', street: '404 Innovation Blvd', city: 'Silicon Valley', lat: 0, lng: 0 },
];

const MOCK_PAYMENTS: PaymentMethod[] = [
    { id: 'pm1', type: 'apple_pay', label: 'Apple Pay' },
    { id: 'pm2', type: 'card', brand: 'visa', last4: '4242', label: 'Visa •••• 4242' },
];

export const CartDrawer: React.FC<CartDrawerProps> = ({ items, onUpdateQuantity, onRemoveItem, onClose, onCheckout }) => {
  const [step, setStep] = useState<'cart' | 'address' | 'payment' | 'processing'>('cart');
  const [selectedAddress, setSelectedAddress] = useState<Address>(MOCK_ADDRESSES[0]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(MOCK_PAYMENTS[0]);
  const { triggerSelection, triggerSuccess, triggerImpact } = useHaptic();

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 2.50;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  const handleCheckout = () => {
      triggerSelection();
      setStep('address');
  };

  const confirmOrder = () => {
      triggerSuccess();
      setStep('processing');
      setTimeout(() => {
          onCheckout(selectedAddress, selectedPayment);
      }, 2000);
  };

  if (step === 'processing') {
      return (
          <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full animate-ping" />
                  <div className="absolute inset-0 border-4 border-t-emerald-500 rounded-full animate-spin" />
                  <Check size={48} className="text-emerald-500 animate-[popIn_0.5s_ease-out]" />
              </div>
              <h2 className="text-2xl font-black text-white mt-8 tracking-widest uppercase">Processing Payment</h2>
              <p className="text-zinc-500 mt-2 font-mono">Securing Transaction...</p>
          </div>
      );
  }

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#0F0F11]/95 backdrop-blur-3xl animate-[slideUp_0.3s_ease-out]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
            {step === 'cart' ? (
                <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white">
                    <X size={24} />
                </button>
            ) : (
                <button onClick={() => setStep('cart')} className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white">
                    <ArrowRight size={24} className="rotate-180" />
                </button>
            )}
            
            <h2 className="text-lg font-black uppercase tracking-widest text-white">
                {step === 'cart' && 'Your Bag'}
                {step === 'address' && 'Delivery'}
                {step === 'payment' && 'Payment'}
            </h2>
            <div className="w-10" />
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 no-scrollbar relative">
            
            {/* STEP 1: CART ITEMS */}
            {step === 'cart' && (
                <>
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-[60vh] text-zinc-600">
                            <CreditCard size={64} className="mb-4 opacity-20" />
                            <p className="font-bold">Your bag is empty</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {items.map(item => (
                                <div key={item.id} className="flex gap-4 p-4 rounded-3xl bg-white/5 border border-white/5">
                                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover bg-black" />
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-bold text-white leading-tight">{item.name}</h3>
                                            {item.modifiers.length > 0 && (
                                                <p className="text-xs text-zinc-500 mt-1 line-clamp-1">
                                                    {item.modifiers.join(', ')}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between mt-2">
                                            <p className="font-mono text-emerald-400 font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                                            <div className="flex items-center gap-3 bg-black/40 rounded-full px-1 py-1 border border-white/5">
                                                <button onClick={() => { triggerSelection(); onUpdateQuantity(item.id, -1); }} className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                                                    <Minus size={12} />
                                                </button>
                                                <span className="text-xs font-bold text-white w-2 text-center">{item.quantity}</span>
                                                <button onClick={() => { triggerSelection(); onUpdateQuantity(item.id, 1); }} className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                                                    <Plus size={12} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => { triggerImpact(); onRemoveItem(item.id); }} className="text-zinc-600 hover:text-flame self-start">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}

            {/* STEP 2: ADDRESS SELECTION */}
            {step === 'address' && (
                <div className="space-y-6">
                    <div className="aspect-video w-full rounded-3xl bg-zinc-800 relative overflow-hidden group border border-white/10">
                        {/* Fake Map */}
                        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-122.40,37.78,13,0,60/800x400?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGZ5...')] bg-cover bg-center opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F11] to-transparent" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="w-4 h-4 bg-flame rounded-full animate-ping absolute" />
                            <MapPin className="text-flame relative z-10 drop-shadow-glow" size={32} fill="currentColor" />
                        </div>
                    </div>

                    <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Select Location</h3>
                    
                    <div className="space-y-3">
                        {MOCK_ADDRESSES.map(addr => (
                            <button 
                                key={addr.id}
                                onClick={() => { triggerSelection(); setSelectedAddress(addr); setStep('payment'); }}
                                className={`w-full p-5 rounded-2xl border flex items-center justify-between transition-all ${
                                    selectedAddress.id === addr.id 
                                    ? 'bg-white/10 border-flame shadow-glow' 
                                    : 'bg-black/20 border-white/5 hover:bg-white/5'
                                }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-full bg-white/5">
                                        <MapPin size={20} className="text-white" />
                                    </div>
                                    <div className="text-left">
                                        <p className="font-bold text-white">{addr.label}</p>
                                        <p className="text-xs text-zinc-500">{addr.street}</p>
                                    </div>
                                </div>
                                {selectedAddress.id === addr.id && <Check size={20} className="text-flame" />}
                            </button>
                        ))}
                        
                        <button className="w-full p-5 rounded-2xl border border-dashed border-white/20 text-zinc-500 flex items-center justify-center gap-2 hover:text-white hover:border-white/40 transition-colors">
                            <Plus size={20} /> Add New Address
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 3: PAYMENT & CONFIRMATION */}
            {step === 'payment' && (
                <div className="space-y-8">
                     {/* Digital Card Preview */}
                     <div className="relative w-full aspect-[1.586] rounded-3xl bg-gradient-to-br from-zinc-800 to-black border border-white/10 p-6 flex flex-col justify-between shadow-2xl overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-flame/20 rounded-full blur-[50px]" />
                        
                        <div className="flex justify-between items-start relative z-10">
                            <span className="font-mono text-white/50 text-sm">NEXUS PAY</span>
                            {selectedPayment.type === 'apple_pay' ? (
                                <span className="font-bold text-white italic">Pay</span>
                            ) : (
                                <span className="font-bold text-white italic uppercase">{selectedPayment.brand}</span>
                            )}
                        </div>
                        <div className="relative z-10">
                            <p className="font-mono text-zinc-400 text-sm mb-1">Total Amount</p>
                            <p className="text-3xl font-black text-white tracking-tight">${total.toFixed(2)}</p>
                        </div>
                     </div>

                     <div className="space-y-4">
                        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Payment Method</h3>
                        {MOCK_PAYMENTS.map(pm => (
                             <button 
                                key={pm.id}
                                onClick={() => { triggerSelection(); setSelectedPayment(pm); }}
                                className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all ${
                                    selectedPayment.id === pm.id 
                                    ? 'bg-white/10 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
                                    : 'bg-black/20 border-white/5'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    {pm.type === 'apple_pay' ? <div className="w-8 h-5 bg-white rounded flex items-center justify-center"><span className="text-black text-[10px] font-bold">Pay</span></div> : <CreditCard size={20} className="text-white"/>}
                                    <span className="font-bold text-sm text-white">{pm.label}</span>
                                </div>
                                {selectedPayment.id === pm.id && <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-glow" />}
                            </button>
                        ))}
                     </div>

                     <div className="bg-white/5 rounded-2xl p-5 space-y-3">
                        <div className="flex justify-between text-sm text-zinc-400">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-zinc-400">
                            <span>Delivery</span>
                            <span>${deliveryFee.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-zinc-400">
                            <span>Tax (8%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="h-px bg-white/10 my-2" />
                        <div className="flex justify-between text-lg font-bold text-white">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                     </div>
                </div>
            )}

        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-white/10 bg-[#0F0F11]">
            {step === 'cart' && items.length > 0 && (
                <button 
                    onClick={handleCheckout}
                    className="w-full h-16 bg-flame hover:bg-flame-glow text-white font-black rounded-full flex items-center justify-between px-2 pl-8 shadow-glow active:scale-95 transition-all"
                >
                    <span className="text-lg">CHECKOUT</span>
                    <div className="h-12 px-6 bg-black/20 rounded-full flex items-center justify-center font-mono">
                        ${total.toFixed(2)}
                    </div>
                </button>
            )}

            {step === 'address' && (
                 <button 
                    onClick={() => { triggerSelection(); setStep('payment'); }}
                    className="w-full h-16 bg-white text-black font-black rounded-full flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
                >
                    CONTINUE TO PAYMENT
                </button>
            )}

            {step === 'payment' && (
                 <button 
                    onClick={confirmOrder}
                    className="w-full h-16 bg-emerald-500 hover:bg-emerald-400 text-black font-black rounded-full flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.4)] active:scale-95 transition-all group"
                >
                    <ShieldCheck size={24} />
                    <span>PAY & ORDER</span>
                    <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>
            )}
        </div>
    </div>
  );
};
