import React, { useState, useEffect } from 'react';
import { X, Check, Plus, Minus, CreditCard } from 'lucide-react';
import { FoodItem, Ingredient } from '../types';

interface ProductDeconstructorProps {
  item: FoodItem;
  onClose: () => void;
  onAddToCart: (item: FoodItem, totalPrice: number, mods: string[]) => void;
}

export const ProductDeconstructor: React.FC<ProductDeconstructorProps> = ({ item, onClose, onAddToCart }) => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [totalPrice, setTotalPrice] = useState(item.basePrice);

  // Initialize ingredients
  useEffect(() => {
    // Basic ingredients if none provided for demo
    const baseIngredients = item.ingredients.length > 0 ? item.ingredients : [
        { id: 'b1', name: 'Brioche Top', priceModifier: 0, isRemovable: false, isAdded: true, layer: 7 },
        { id: 'p1', name: 'Pickles', priceModifier: 0, isRemovable: true, isAdded: true, layer: 6 },
        { id: 'c1', name: 'Cheddar', priceModifier: 1, isRemovable: true, isAdded: true, layer: 5 },
        { id: 'm1', name: 'Angus Patty', priceModifier: 3, isRemovable: true, isAdded: true, layer: 4 },
        { id: 'l1', name: 'Lettuce', priceModifier: 0, isRemovable: true, isAdded: true, layer: 3 },
        { id: 't1', name: 'Tomato', priceModifier: 0, isRemovable: true, isAdded: true, layer: 2 },
        { id: 'b2', name: 'Brioche Bottom', priceModifier: 0, isRemovable: false, isAdded: true, layer: 1 },
    ];
    setIngredients([...baseIngredients].sort((a, b) => b.layer - a.layer)); // Sort top to bottom for display
  }, [item]);

  // Update price
  useEffect(() => {
    const modsPrice = ingredients.reduce((acc, ing) => {
        if (ing.isAdded && !item.ingredients.find(i => i.id === ing.id)?.isAdded) return acc + ing.priceModifier; 
        return acc;
    }, 0);
    setTotalPrice(item.basePrice + modsPrice);
  }, [ingredients, item.basePrice, item.ingredients]);

  const toggleIngredient = (id: string) => {
    if (navigator.vibrate) navigator.vibrate(10);
    setIngredients(prev => prev.map(ing => {
      if (ing.id === id) {
        return { ...ing, isAdded: !ing.isAdded };
      }
      return ing;
    }));
  };

  const handleCheckout = () => {
    const mods = ingredients
        .filter(i => !i.isAdded && i.isRemovable) 
        .map(i => `NO ${i.name.toUpperCase()}`);
    onAddToCart(item, totalPrice, mods);
  };

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-grill/95 backdrop-blur-3xl animate-[slideUp_0.3s_ease-out]">
      {/* Header */}
      <div className="flex items-center justify-between p-6 z-20">
        <button onClick={onClose} className="p-3 rounded-full neo-glass hover:bg-white/20 transition-colors">
          <X className="w-6 h-6 text-white" />
        </button>
        <div className="text-center">
            <h2 className="text-xl font-black text-white tracking-wide">{item.name}</h2>
            <div className="flex items-center justify-center gap-1">
                <span className="text-bun/50 text-xs font-bold uppercase tracking-wider">Total</span>
                <p className="text-cheese font-black text-lg key={totalPrice} animate-[pulse_0.3s]">${totalPrice.toFixed(2)}</p>
            </div>
        </div>
        <div className="w-12" />
      </div>

      {/* Deconstructed Stack View */}
      <div className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar relative">
        <div className="flex flex-col items-center justify-center min-h-[60vh] py-10 gap-4">
          {ingredients.map((ing) => (
            <div 
              key={ing.id}
              onClick={() => ing.isRemovable && toggleIngredient(ing.id)}
              className={`
                relative w-full max-w-xs transition-all duration-500 cursor-pointer group select-none
                ${!ing.isAdded ? 'opacity-30 translate-x-[100px] rotate-12 grayscale blur-sm' : 'opacity-100 translate-x-0'}
              `}
              style={{ 
                  zIndex: ing.layer,
                  perspective: '1000px'
              }}
            >
              {/* Ingredient Visual Representation */}
              <div 
                className={`
                  w-full rounded-[2rem] border-2 flex items-center justify-center shadow-2xl transition-transform hover:scale-105 hover:-rotate-1 relative
                  ${ing.name.includes('Bun') ? 'h-24 bg-[#F4A460] border-[#8B4513] rounded-[3rem]' : ''}
                  ${ing.name.includes('Patty') ? 'h-16 bg-[#5d2906] border-[#3e1b04] mx-2' : ''}
                  ${ing.name.includes('Lettuce') ? 'h-8 bg-[#90EE90] border-[#228B22] mx-1 rotate-1 wave-shape' : ''}
                  ${ing.name.includes('Tomato') ? 'h-6 bg-[#FF6347] border-[#8B0000] mx-4 -rotate-1' : ''}
                  ${ing.name.includes('Cheese') ? 'h-4 bg-[#FFD700] border-[#DAA520] mx-0' : ''}
                  ${ing.name.includes('Pickles') ? 'h-4 bg-emerald-700 border-emerald-900 mx-6 rounded-full' : ''}
                  ${!['Bun', 'Patty', 'Lettuce', 'Tomato', 'Cheese', 'Pickles'].some(n => ing.name.includes(n)) ? 'h-10 bg-zinc-700 border-zinc-600' : ''}
                `}
              >
                 <span className="font-black text-xs uppercase tracking-widest text-black/50 drop-shadow-md relative z-10">{ing.name}</span>
                 {/* Shine effect */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent rounded-[inherit] pointer-events-none" />
              </div>
              
              {/* Action Indicators */}
              {ing.isRemovable && (
                <div className={`absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full transition-opacity pl-4 ${!ing.isAdded ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    {ing.isAdded ? (
                        <div className="bg-flame text-white p-3 rounded-full shadow-glow flex items-center gap-2">
                             <Minus size={16} /> 
                             <span className="text-[10px] font-black uppercase">Remove</span>
                        </div>
                    ) : (
                        <div className="bg-emerald-500 text-white p-3 rounded-full shadow-lg flex items-center gap-2">
                            <Plus size={16} />
                            <span className="text-[10px] font-black uppercase">Add</span>
                        </div>
                    )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Bottom Sheet */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-grill/80 backdrop-blur-xl border-t border-white/10 z-30 rounded-t-[32px]">
        <div className="max-w-md mx-auto">
            <button 
                onClick={handleCheckout}
                className="w-full h-[64px] bg-flame hover:bg-flame-glow text-white font-black text-xl rounded-full shadow-glow flex items-center justify-between px-2 active:scale-95 transition-all overflow-hidden group"
            >
                {/* Swipe Indicator */}
                <div className="h-12 w-12 bg-white/20 rounded-full flex items-center justify-center ml-1 group-hover:w-full transition-all duration-500 relative">
                    <Check className="w-6 h-6 text-white absolute left-3" />
                </div>
                
                <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">ADD TO ORDER</span>
                
                <span className="pr-6 font-mono">${totalPrice.toFixed(2)}</span>
            </button>
            
            <div className="flex justify-center gap-4 mt-6 mb-2 opacity-60">
                <div className="flex items-center gap-2 text-bun text-[10px] font-black uppercase tracking-widest">
                    <CreditCard size={14} />
                    Swipe to Pay
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};