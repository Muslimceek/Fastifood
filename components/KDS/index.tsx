import React, { useState, useEffect } from 'react';
import { OrderTicket } from '../../types';
import { KDSHeader } from './KDSHeader';
import { KDSTicket } from './KDSTicket';
import { KDSEmptyState } from './KDSEmptyState';

interface KDSProps {
    orders: OrderTicket[];
    onBumpOrder: (id: string) => void;
    onClose: () => void;
}

export const KDS: React.FC<KDSProps> = ({ orders, onBumpOrder, onClose }) => {
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-[#050505] text-white font-sans flex flex-col overflow-hidden selection:bg-emerald-500/30">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-emerald-900/10 to-transparent" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px]" />
      </div>

      <KDSHeader currentTime={currentTime} onClose={onClose} />

      {/* Ticket Grid - Adaptive Masonry Feel */}
      <div className="flex-1 p-3 md:p-6 overflow-y-auto z-10 no-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6 auto-rows-max pb-20">
            {orders.length > 0 ? (
                orders.map((order) => (
                    <KDSTicket 
                        key={order.id} 
                        order={order} 
                        currentTime={currentTime} 
                        onBumpOrder={onBumpOrder} 
                    />
                ))
            ) : (
                <KDSEmptyState />
            )}
        </div>
      </div>
    </div>
  );
};