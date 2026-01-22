import React, { useRef, useState } from 'react';
import { FoodItem } from '../types';
import { Plus, Star, Flame, Clock } from 'lucide-react';

interface TasteCarouselProps {
  items: FoodItem[];
  searchQuery: string;
  activeCategory: string;
  dietaryPreferences: string[];
  onItemClick: (item: FoodItem) => void;
  onAddToCart: (item: FoodItem) => void;
}

const Card3D: React.FC<{ item: FoodItem; onClick: () => void; onAdd: () => void }> = ({ item, onClick, onAdd }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Gentler rotation for mobile feel
        const rotateX = Math.max(-10, Math.min(10, (clientY - centerY) / 20 * -1));
        const rotateY = Math.max(-10, Math.min(10, (clientX - centerX) / 20));

        setRotation({ x: rotateX, y: rotateY });
    };

    const handleReset = () => {
        setRotation({ x: 0, y: 0 });
        setIsHovering(false);
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (navigator.vibrate) navigator.vibrate(15);
        onAdd();
    };

    return (
        <div 
            className="group relative w-[85vw] max-w-[320px] aspect-[3/4.8] flex-shrink-0 snap-center perspective-[800px] py-4 md:py-8 mx-1"
            onMouseMove={(e) => { setIsHovering(true); handleMouseMove(e); }}
            onTouchMove={(e) => { setIsHovering(true); handleMouseMove(e); }}
            onMouseLeave={handleReset}
            onTouchEnd={handleReset}
            onClick={onClick}
        >
            <div 
                ref={cardRef}
                className="relative w-full h-full rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/20 shadow-glass transition-transform duration-300 ease-out"
                style={{
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${isHovering ? 1.02 : 1})`,
                    transformStyle: 'preserve-3d'
                }}
            >
                {/* 3D Floating Image - Pushed higher for mobile balance */}
                <div 
                    className="absolute -top-10 md:-top-12 left-0 right-0 h-[50%] flex items-center justify-center z-20 pointer-events-none transition-transform duration-300"
                    style={{ transform: `translateZ(50px) translateY(${isHovering ? '-10px' : '0px'})` }}
                >
                    <img 
                        src={item.imageUrl} 
                        alt={item.name}
                        className="w-[115%] h-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)]" 
                    />
                </div>

                {/* Info Card Content */}
                <div 
                    className="absolute bottom-0 inset-x-0 h-[60%] p-5 md:p-6 flex flex-col justify-end z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-b-[2rem]"
                    style={{ transform: 'translateZ(20px)' }}
                >
                    <div className="mb-3">
                        <div className="flex justify-between items-start mb-2">
                             <div className="flex flex-wrap gap-1">
                                {item.tags.slice(0, 2).map(tag => (
                                    <span key={tag} className="px-2 py-0.5 rounded-md bg-white/10 border border-white/10 text-[9px] font-black uppercase tracking-wider text-white">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="flex items-center gap-1 text-cheese font-black text-xs bg-black/40 px-2 py-1 rounded-lg backdrop-blur-sm">
                                <Star size={10} fill="currentColor" />
                                {item.rating}
                            </div>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-white leading-[0.9] mb-2 line-clamp-2 drop-shadow-md tracking-tight">
                            {item.name}
                        </h2>
                        <p className="text-bun/70 text-sm line-clamp-2 leading-snug font-medium">
                            {item.description}
                        </p>
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                        <div className="flex flex-col gap-0.5">
                             <div className="flex items-center gap-1.5 text-xs font-bold text-bun/60">
                                 <Clock size={12} /> {item.time}
                             </div>
                             <div className="flex items-center gap-1.5 text-xs font-bold text-flame">
                                 <Flame size={12} /> {item.calories} cal
                             </div>
                        </div>

                        <button 
                            onClick={handleAddToCart}
                            className="bg-flame hover:bg-flame-glow text-white px-5 py-3 rounded-full font-black text-lg shadow-[0_4px_15px_rgba(236,28,36,0.4)] flex items-center gap-2 transition-transform active:scale-90"
                        >
                            <span>${item.basePrice}</span>
                            <Plus size={18} strokeWidth={4} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const TasteCarousel: React.FC<TasteCarouselProps> = ({ items, searchQuery, activeCategory, dietaryPreferences, onItemClick, onAddToCart }) => {
    const filteredItems = items.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDietary = dietaryPreferences.length === 0 || dietaryPreferences.every(pref => item.tags.includes(pref));
        return matchesCategory && matchesSearch && matchesDietary;
    });

    if (filteredItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-bun/40">
                <span className="text-4xl mb-3 opacity-50">🧐</span>
                <p className="font-bold text-lg">No tastes found.</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="flex overflow-x-auto snap-x snap-mandatory pb-12 pt-8 no-scrollbar items-start pl-5 pr-5 gap-4">
                {filteredItems.map(item => (
                    <Card3D 
                        key={item.id} 
                        item={item} 
                        onClick={() => onItemClick(item)} 
                        onAdd={() => onAddToCart(item)}
                    />
                ))}
                {/* Spacer for end of list */}
                <div className="w-2 shrink-0" />
            </div>
        </div>
    );
};