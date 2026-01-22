import React from 'react';
import { FoodItem } from '../types';
import { Plus, Star, Clock, Flame } from 'lucide-react';

interface BentoGridProps {
  items: FoodItem[];
  searchQuery: string;
  activeCategory: string;
  dietaryPreferences: string[];
  onItemClick: (item: FoodItem) => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ items, searchQuery, activeCategory, dietaryPreferences, onItemClick }) => {
  const filteredItems = items.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDietary = dietaryPreferences.length === 0 || dietaryPreferences.every(pref => item.tags.includes(pref));
    return matchesCategory && matchesSearch && matchesDietary;
  });

  if (filteredItems.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-bun/50">
            <span className="text-5xl mb-4 grayscale">🧬</span>
            <p className="font-bold text-xl">Your dietary DNA is too unique!</p>
            <p className="text-sm opacity-60">No items match all your filters.</p>
        </div>
    );
  }

  return (
    <div className="pb-36">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 auto-rows-[175px] md:auto-rows-[240px]">
        {filteredItems.map((item) => {
          const spanClass = {
            small: 'col-span-1 row-span-1',
            medium: 'col-span-2 row-span-1',
            large: 'col-span-2 row-span-2',
            tall: 'col-span-1 row-span-2',
          }[item.size];

          return (
            <div 
              key={item.id} 
              className={`
                ${spanClass} 
                relative group rounded-squircle overflow-hidden cursor-pointer neo-glass
                transition-all duration-300 hover:shadow-glow hover:border-flame/50 animate-[fadeIn_0.5s_ease-out]
              `}
              onClick={() => onItemClick(item)}
            >
              <img 
                src={item.imageUrl} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-grill via-grill/20 to-transparent opacity-90" />

              <div className="absolute top-3 left-3 md:top-4 md:left-4 flex gap-1.5 md:gap-2 flex-wrap max-w-[85%]">
                {item.tags.slice(0, 2).map(tag => (
                   <span key={tag} className="px-2 py-0.5 md:px-2.5 md:py-1 text-[9px] md:text-[10px] font-black uppercase tracking-wider bg-black/40 backdrop-blur-md rounded-lg text-white border border-white/10">
                     {tag}
                   </span>
                ))}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 transform translate-y-1 md:translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex justify-between items-end mb-1">
                    <h3 className={`font-black text-white leading-tight drop-shadow-md truncate pr-2 ${item.size === 'small' ? 'text-sm md:text-base' : 'text-lg md:text-2xl'}`}>
                        {item.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-cheese/20 backdrop-blur-sm px-1.5 py-0.5 md:px-2 md:py-1 rounded-lg text-cheese text-[10px] md:text-xs font-black border border-cheese/30">
                        <Star className="w-2.5 h-2.5 md:w-3 md:h-3 fill-cheese" />
                        {item.rating}
                    </div>
                </div>
                
                {item.size !== 'small' && (
                    <p className="text-bun/70 text-[10px] md:text-xs font-medium line-clamp-1 mb-2 md:mb-3">{item.description}</p>
                )}

                <div className="flex items-center justify-between mt-2 md:mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-2 md:gap-3 text-[10px] md:text-xs text-bun/80 font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5 md:w-3 md:h-3"/> {item.time}</span>
                        <span className="flex items-center gap-1"><Flame className="w-2.5 h-2.5 md:w-3 md:h-3 text-flame"/> {item.calories}</span>
                    </div>
                    <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-flame hover:text-white transition-colors shadow-lg">
                        <Plus className="w-4 h-4 md:w-6 md:h-6" />
                    </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};