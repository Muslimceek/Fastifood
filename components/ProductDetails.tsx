
import React from 'react';
import { X, Clock, Flame, Star, ChevronRight, Sliders, ShoppingBag, Leaf, Info } from 'lucide-react';
import { FoodItem } from '../types';

interface ProductDetailsProps {
  item: FoodItem;
  onClose: () => void;
  onCustomize: () => void;
  onQuickAdd: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ item, onClose, onCustomize, onQuickAdd }) => {
  
  // Mock nutrition data based on calories
  const nutrition = [
    { label: 'Protein', value: `${Math.floor(item.calories * 0.04)}g`, color: 'text-orange-400' },
    { label: 'Carbs', value: `${Math.floor(item.calories * 0.08)}g`, color: 'text-yellow-400' },
    { label: 'Fat', value: `${Math.floor(item.calories * 0.05)}g`, color: 'text-blue-400' },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-[#0F0F11] animate-[slideUp_0.3s_ease-out] overflow-hidden">
      
      {/* Dynamic Background Image */}
      <div className="absolute top-0 left-0 right-0 h-[45vh] overflow-hidden">
         <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="w-full h-full object-cover opacity-80"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#0F0F11]" />
      </div>

      {/* Navigation Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20">
        <button 
            onClick={onClose} 
            className="w-10 h-10 rounded-full neo-glass flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90"
        >
            <X size={20} />
        </button>
        <button className="w-10 h-10 rounded-full neo-glass flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90">
             <Leaf size={20} className="text-emerald-400" />
        </button>
      </div>

      {/* Content Scrollable Area */}
      <div className="flex-1 overflow-y-auto z-10 mt-[35vh] px-5 pb-32 no-scrollbar">
         
         {/* Main Header */}
         <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
                {item.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-1 rounded-md bg-flame/20 border border-flame/30 text-flame text-[10px] font-black uppercase tracking-widest">
                        {tag}
                    </span>
                ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter leading-[0.9] mb-3">
                {item.name}
            </h1>
            <div className="flex items-center gap-4 text-zinc-400 text-sm font-medium">
                <span className="flex items-center gap-1 text-cheese font-bold"><Star size={16} fill="currentColor" /> {item.rating} (1.2k)</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock size={16} /> {item.time}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Flame size={16} className="text-flame"/> {item.calories} cal</span>
            </div>
         </div>

         {/* Description */}
         <p className="text-zinc-300 leading-relaxed mb-8 font-light text-lg">
            {item.description}
            <span className="text-bun/60 text-sm ml-2 font-bold cursor-pointer">Read more</span>
         </p>

         {/* Bento Grid Specs */}
         <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="p-4 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between h-32">
                <div className="p-2 bg-white/10 w-fit rounded-full text-white">
                    <Info size={16} />
                </div>
                <div>
                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Allergens</p>
                    <p className="text-white font-bold">Gluten, Dairy</p>
                </div>
            </div>
            <div className="p-4 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between h-32">
                 <div className="flex gap-2">
                    {nutrition.map((n, i) => (
                        <div key={i} className="flex-1">
                             <div className={`h-12 w-1.5 rounded-full bg-white/10 relative overflow-hidden`}>
                                 <div className={`absolute bottom-0 w-full rounded-full bg-current ${n.color}`} style={{ height: '60%' }} />
                             </div>
                             <div className="mt-2">
                                <p className="text-[9px] font-black uppercase text-zinc-500">{n.label}</p>
                                <p className="text-xs font-bold text-white">{n.value}</p>
                             </div>
                        </div>
                    ))}
                 </div>
            </div>
         </div>

         {/* Ingredients Preview */}
         <div className="mb-8">
            <h3 className="text-white font-bold text-lg mb-4">Inside the box</h3>
            <div className="flex overflow-x-auto gap-3 no-scrollbar pb-2">
                {item.ingredients.slice(0,5).map(ing => (
                    <div key={ing.id} className="flex-shrink-0 w-20 h-24 bg-white/5 rounded-2xl flex flex-col items-center justify-center border border-white/5">
                         <div className={`w-8 h-8 rounded-full mb-2 ${ing.name.includes('Bun') ? 'bg-[#F4A460]' : ing.name.includes('Patty') ? 'bg-[#5d2906]' : ing.name.includes('Cheese') ? 'bg-yellow-400' : 'bg-green-500'}`} />
                         <span className="text-[10px] text-center text-zinc-400 font-medium px-1 line-clamp-2 leading-tight">{ing.name}</span>
                    </div>
                ))}
                <button onClick={onCustomize} className="flex-shrink-0 w-20 h-24 border border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center text-zinc-500 hover:text-white hover:border-white/50 transition-colors">
                    <span className="text-xs font-bold">View All</span>
                </button>
            </div>
         </div>

      </div>

      {/* Sticky Action Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-[#0F0F11]/80 backdrop-blur-xl border-t border-white/5 z-30 pb-8">
         <div className="flex items-center gap-4 max-w-md mx-auto">
             <button 
                onClick={onCustomize}
                className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/10 transition-colors active:scale-95"
                title="Customize Ingredients"
             >
                 <Sliders size={24} />
             </button>
             
             <button 
                onClick={onQuickAdd}
                className="flex-1 h-16 bg-flame hover:bg-flame-glow text-white rounded-full flex items-center justify-between px-2 pl-8 shadow-glow active:scale-95 transition-all group"
             >
                 <div>
                    <span className="block text-xs font-black opacity-60 uppercase tracking-wider mb-0.5">Add to Order</span>
                    <span className="block text-xl font-black tracking-tight">${item.basePrice.toFixed(2)}</span>
                 </div>
                 <div className="h-12 px-6 bg-black/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-flame transition-colors duration-300">
                    <span className="font-bold mr-2">ADD</span>
                    <ChevronRight size={18} strokeWidth={3} />
                 </div>
             </button>
         </div>
      </div>

    </div>
  );
};
