import React from 'react';
import { AlertTriangle, MinusCircle } from 'lucide-react';
import { OrderItem } from '../../types';

interface KDSItemProps {
  item: OrderItem;
}

export const KDSItem: React.FC<KDSItemProps> = ({ item }) => {
  const isNegativeModifier = (mod: string) => {
    const negativePrefixes = ['NO', 'WITHOUT', '-', 'REMOVE'];
    return negativePrefixes.some(prefix => mod.toUpperCase().startsWith(prefix));
  };

  const isGrillStation = item.station === 'grill';

  return (
    <div className={`relative ${!isGrillStation ? 'opacity-40 grayscale blur-[0.5px]' : 'opacity-100'}`}>
        {/* Quantity Indicator (Mocked as 1x for now) */}
        <div className="flex gap-4">
            <div className="flex flex-col items-center pt-1">
                 <span className="text-xl font-mono font-black text-zinc-500">1</span>
                 <span className="text-[10px] text-zinc-600 font-black">x</span>
            </div>

            <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold leading-tight text-zinc-100 mb-2">
                    {item.name}
                </h3>

                {!isGrillStation && (
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-zinc-800/50 border border-zinc-700 text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
                        Wait for {item.station}
                    </div>
                )}

                {/* Modifiers Grid */}
                {item.modifiers.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {item.modifiers.map((mod, mIdx) => {
                            const isNegative = isNegativeModifier(mod);
                            return (
                                <span 
                                    key={mIdx} 
                                    className={`
                                        flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wide border
                                        ${isNegative 
                                            ? 'bg-red-500/10 border-red-500/40 text-red-400 line-through decoration-red-500/50' 
                                            : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                                        }
                                    `}
                                >
                                    {isNegative && <MinusCircle size={12} className="fill-red-500/20" />}
                                    {!isNegative && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                                    {mod.replace('NO ', '')}
                                </span>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};