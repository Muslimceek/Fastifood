
import React, { useMemo } from 'react';
import { FoodItem, Category } from '../types';
import { BentoGrid } from './BentoGrid';
import { Sparkles, ArrowRight } from 'lucide-react';

interface MenuPageProps {
  items: FoodItem[];
  searchQuery: string;
  activeCategory: string;
  dietaryPreferences: string[];
  onItemClick: (item: FoodItem) => void;
}

const CATEGORY_ORDER = ['burger', 'pizza', 'chicken', 'tacos', 'dessert', 'drinks'];

const CATEGORY_TITLES: Record<string, string> = {
  burger: 'Signature Burgers',
  pizza: 'Artisan Pizza',
  chicken: 'Crispy Chicken',
  tacos: 'Street Tacos',
  dessert: 'Sweet Treats',
  drinks: 'Refreshments'
};

export const MenuPage: React.FC<MenuPageProps> = ({ items, searchQuery, activeCategory, dietaryPreferences, onItemClick }) => {
  
  // Filter logic similar to BentoGrid but we need it for grouping
  const filteredItems = useMemo(() => {
    return items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesDietary = dietaryPreferences.length === 0 || dietaryPreferences.every(pref => item.tags.includes(pref));
        return matchesSearch && matchesDietary;
    });
  }, [items, searchQuery, dietaryPreferences]);

  // Group items by category if "All" is selected
  const groupedItems = useMemo(() => {
    if (activeCategory !== 'all') {
        return { [activeCategory]: filteredItems.filter(i => i.category === activeCategory) };
    }
    
    const groups: Record<string, FoodItem[]> = {};
    CATEGORY_ORDER.forEach(cat => {
        const catItems = filteredItems.filter(i => i.category === cat);
        if (catItems.length > 0) {
            groups[cat] = catItems;
        }
    });
    return groups;
  }, [filteredItems, activeCategory]);

  const isEmpty = Object.keys(groupedItems).length === 0;

  return (
    <div className="pb-36 animate-[fadeIn_0.3s_ease-out]">
        
        {/* Promo Banner (Only visible when showing All and no search) */}
        {activeCategory === 'all' && !searchQuery && (
            <div className="mb-10 relative group cursor-pointer overflow-hidden rounded-[2.5rem] h-64 md:h-80 shadow-glow border border-white/10">
                <img 
                    src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1200&q=80" 
                    alt="Promo" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-10 max-w-lg">
                    <div className="flex items-center gap-2 text-flame mb-2">
                        <Sparkles className="fill-flame animate-pulse" />
                        <span className="text-xs font-black uppercase tracking-widest">Deal of the Day</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter leading-[0.9] mb-4">
                        THE KING<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-flame to-cheese">STACK</span>
                    </h2>
                    <p className="text-zinc-300 font-medium mb-6 line-clamp-2">Double flame-grilled patties, smoked bacon, and our secret weapon sauce.</p>
                    <button className="bg-white text-black px-6 py-3 rounded-full font-black flex items-center gap-2 hover:bg-flame hover:text-white transition-all active:scale-95">
                        ORDER NOW <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        )}

        {/* Content */}
        {isEmpty ? (
             <div className="flex flex-col items-center justify-center py-20 text-bun/50">
                <span className="text-5xl mb-4 grayscale">🧬</span>
                <p className="font-bold text-xl">No results found</p>
                <p className="text-sm opacity-60">Try adjusting your filters.</p>
            </div>
        ) : (
            <div className="space-y-12">
                {Object.entries(groupedItems).map(([catKey, catItems]) => {
                    if (catItems.length === 0) return null;
                    return (
                        <div key={catKey} className="scroll-mt-32" id={`cat-${catKey}`}>
                            <div className="flex items-end justify-between px-1 mb-6 sticky top-[150px] z-20 py-2 -mx-5 px-6 backdrop-blur-xl bg-[#5A392E]/30 mask-image-b-fade">
                                <h2 className="text-3xl font-black text-white italic tracking-tighter">
                                    {CATEGORY_TITLES[catKey] || catKey}
                                </h2>
                                <span className="text-xs font-bold text-bun/50 uppercase tracking-widest mb-1">
                                    {catItems.length} items
                                </span>
                            </div>
                            <BentoGrid 
                                items={catItems}
                                searchQuery="" // Already filtered in parent
                                activeCategory="all" // Already grouped
                                dietaryPreferences={[]} // Already filtered
                                onItemClick={onItemClick}
                            />
                        </div>
                    );
                })}
            </div>
        )}
    </div>
  );
};
