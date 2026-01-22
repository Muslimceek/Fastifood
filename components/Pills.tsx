import React from 'react';
import { Category } from '../types';

const categories: Category[] = [
  { id: 'all', name: 'All', icon: '🔥' },
  { id: 'burger', name: 'Burgers', icon: '🍔' },
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'chicken', name: 'Chicken', icon: '🍗' },
  { id: 'tacos', name: 'Mexican', icon: '🌮' },
  { id: 'dessert', name: 'Dessert', icon: '🍩' },
];

interface PillsProps {
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}

export const Pills: React.FC<PillsProps> = ({ activeCategory, onSelectCategory }) => {
  const handleClick = (id: string) => {
    if (navigator.vibrate) navigator.vibrate(5);
    onSelectCategory(id);
  };

  return (
    <div className="sticky top-[80px] z-30 mb-8 py-2 -mx-5 px-5 overflow-hidden">
       <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {categories.map((cat) => (
            <button
            key={cat.id}
            onClick={() => handleClick(cat.id)}
            className={`
                flex items-center gap-2 px-6 py-3.5 rounded-squircle whitespace-nowrap text-sm font-black transition-all duration-300 border
                ${activeCategory === cat.id 
                ? 'bg-flame text-white border-flame shadow-glow scale-105' 
                : 'neo-glass text-bun border-white/10 hover:bg-white/10'
                }
            `}
            >
            <span className="text-lg">{cat.icon}</span>
            <span className="tracking-wide">{cat.name}</span>
            </button>
        ))}
      </div>
    </div>
  );
};