import React from 'react';
import { Activity, Power } from 'lucide-react';

interface KDSHeaderProps {
  currentTime: number;
  onClose: () => void;
}

export const KDSHeader: React.FC<KDSHeaderProps> = ({ currentTime, onClose }) => {
  return (
    <div className="h-20 md:h-24 flex items-center justify-between px-6 md:px-8 shrink-0 z-20 relative">
      {/* Logo / Station ID */}
      <div className="flex flex-col">
           <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-3 h-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tighter text-white">
                    NEXUS <span className="text-zinc-600">KDS</span>
                </h1>
           </div>
           <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] ml-6 mt-1">
               Station: Grill • Mode: Live
           </span>
      </div>

      {/* Center Clock (Desktop) */}
      <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="px-6 py-2 bg-white/5 rounded-full border border-white/5 backdrop-blur-md">
            <span className="text-3xl font-black font-mono tracking-widest text-zinc-200">
                {new Date(currentTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                <span className="text-zinc-600 text-lg ml-1">
                    {new Date(currentTime).toLocaleTimeString([], { second: '2-digit' }).replace(/.*:/, '')}
                </span>
            </span>
          </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 items-center">
          <button 
            onClick={onClose} 
            className="group flex items-center gap-2 px-5 py-2.5 bg-[#121214] hover:bg-red-500/10 hover:border-red-500/50 rounded-xl border border-white/10 transition-all duration-300 active:scale-95"
          >
              <Power size={18} className="text-zinc-400 group-hover:text-red-500 transition-colors" />
              <span className="text-xs font-bold text-zinc-400 group-hover:text-red-500 uppercase tracking-wider">Exit</span>
          </button>
      </div>
    </div>
  );
};