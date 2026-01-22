import React from 'react';
import { Check } from 'lucide-react';
import { OrderTicket } from '../../types';
import { KDSItem } from './KDSItem';
import { useHaptic } from '../../hooks/useHaptic';

interface KDSTicketProps {
  order: OrderTicket;
  currentTime: number;
  onBumpOrder: (id: string) => void;
}

export const KDSTicket: React.FC<KDSTicketProps> = ({ order, currentTime, onBumpOrder }) => {
  const { triggerSuccess } = useHaptic();

  const getElapsedTime = (timestamp: number) => {
    const diff = Math.floor((currentTime - timestamp) / 1000);
    const mins = Math.floor(diff / 60);
    const secs = diff % 60;
    return {
        str: `${mins}:${secs.toString().padStart(2, '0')}`,
        isLate: mins > 10,
        isWarning: mins > 5
    };
  };

  const timer = getElapsedTime(order.timestamp);

  // Dynamic Styles based on urgency
  const getStyles = () => {
    if (timer.isLate) return {
        card: 'bg-[#1a0505] border-red-500/50 shadow-[0_0_30px_-10px_rgba(239,68,68,0.3)]',
        header: 'bg-red-500/10 text-red-500',
        timer: 'text-red-500 animate-pulse',
        button: 'bg-red-500 hover:bg-red-400',
        accent: 'bg-red-500'
    };
    if (timer.isWarning) return {
        card: 'bg-[#1a1505] border-yellow-500/50 shadow-[0_0_30px_-10px_rgba(234,179,8,0.2)]',
        header: 'bg-yellow-500/10 text-yellow-500',
        timer: 'text-yellow-500',
        button: 'bg-yellow-500 hover:bg-yellow-400 text-black',
        accent: 'bg-yellow-500'
    };
    return {
        card: 'bg-[#0A0A0C] border-emerald-500/30 hover:border-emerald-500/60 shadow-[0_0_30px_-10px_rgba(16,185,129,0.1)]',
        header: 'bg-emerald-500/10 text-emerald-400',
        timer: 'text-emerald-400',
        button: 'bg-emerald-600 hover:bg-emerald-500',
        accent: 'bg-emerald-500'
    };
  };

  const styles = getStyles();

  const handleBump = () => {
      triggerSuccess();
      onBumpOrder(order.id);
  }

  return (
    <div className={`
        flex flex-col relative rounded-[2rem] border overflow-hidden transition-all duration-300 group
        ${styles.card} min-h-[400px] animate-[popIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.275)]
    `}>
        {/* Glowing Top Bar */}
        <div className={`h-1.5 w-full ${styles.accent}`} />

        {/* Header HUD */}
        <div className="p-5 flex justify-between items-start">
            <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1">Order ID</span>
                <span className="text-4xl font-black tracking-tighter text-white leading-none">{order.orderNumber}</span>
                <span className="text-[10px] font-mono text-zinc-500 mt-1">UBER-EATS • #8821</span>
            </div>
            
            <div className={`px-3 py-1.5 rounded-lg border border-white/5 backdrop-blur-md ${styles.header}`}>
                <span className={`text-2xl font-mono font-bold tracking-tight ${styles.timer}`}>
                    {timer.str}
                </span>
            </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-1" />

        {/* Items Scroll Area */}
        <div className="flex-1 p-5 space-y-6 overflow-y-auto no-scrollbar mask-image-gradient">
            {order.items.map((item, idx) => (
                <KDSItem key={idx} item={item} />
            ))}
        </div>

        {/* Massive Action Button */}
        <div className="p-3 mt-auto">
            <button 
                onClick={handleBump}
                className={`
                    w-full h-16 rounded-2xl flex items-center justify-center gap-3 transition-all duration-200 active:scale-[0.98] shadow-lg
                    ${styles.button}
                `}
            >
                <div className="p-1 rounded-full bg-black/20">
                    <Check size={20} className="text-white" strokeWidth={4} />
                </div>
                <span className={`text-lg font-black uppercase tracking-widest ${styles.button.includes('yellow') ? 'text-black' : 'text-white'}`}>
                    Order Ready
                </span>
            </button>
        </div>
    </div>
  );
};