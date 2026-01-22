import React from 'react';
import { Flame } from 'lucide-react';

export const KDSEmptyState: React.FC = () => {
  return (
    <div className="col-span-full h-[60vh] flex flex-col items-center justify-center text-zinc-800">
        <Flame className="w-24 h-24 md:w-40 md:h-40 mb-6 animate-pulse opacity-20" />
        <h2 className="text-4xl md:text-6xl font-black tracking-widest text-zinc-800">NO ORDERS</h2>
        <p className="text-xl md:text-2xl font-bold mt-2 text-zinc-800 uppercase tracking-widest">Grill is cold</p>
    </div>
  );
};