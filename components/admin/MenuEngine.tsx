import React, { useState, useMemo } from 'react';
import { Plus, UtensilsCrossed } from 'lucide-react';
import { FoodItem, StockItem } from '../../types';

interface MenuEngineProps {
  products: FoodItem[];
  stock: StockItem[];
}

export const MenuEngine: React.FC<MenuEngineProps> = ({ products, stock }) => {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(products[0]?.id || null);

  const selectedProduct = useMemo(() => 
    products.find(p => p.id === selectedProductId), 
  [products, selectedProductId]);

  const productFinancials = useMemo(() => {
    if (!selectedProduct || !selectedProduct.recipe) return null;
    let cogs = 0;
    selectedProduct.recipe.forEach(item => {
        const stockItem = stock.find(s => s.id === item.stockItemId);
        if (stockItem) {
            cogs += stockItem.costPerUnit * item.quantity;
        }
    });
    const price = selectedProduct.basePrice;
    const margin = price - cogs;
    const foodCostPercent = price > 0 ? (cogs / price) * 100 : 0;
    return { cogs, margin, foodCostPercent };
  }, [selectedProduct, stock]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full animate-[fadeIn_0.3s] pb-20">
                    
        {/* Product List */}
        <div className="col-span-1 md:col-span-4 bg-[#18181B] border border-white/5 rounded-3xl overflow-hidden flex flex-col h-[500px] md:h-auto">
            <div className="p-6 border-b border-white/5">
                <h3 className="font-bold text-lg text-white">Products</h3>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar">
                {products.map(p => (
                    <button
                        key={p.id}
                        onClick={() => setSelectedProductId(p.id)}
                        className={`w-full text-left p-4 border-b border-white/5 flex items-center justify-between hover:bg-white/[0.02] transition-all
                            ${selectedProductId === p.id ? 'bg-white/5' : ''}
                        `}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-black/50 border border-white/10 shrink-0">
                                <img src={p.imageUrl} className="w-full h-full object-cover" alt="" />
                            </div>
                            <div>
                                <p className={`font-medium text-sm ${selectedProductId === p.id ? 'text-white' : 'text-zinc-400'}`}>{p.name}</p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>

        {/* Recipe & COGS Calculator */}
        <div className="col-span-1 md:col-span-8 flex flex-col gap-6">
            {selectedProduct && productFinancials ? (
                <>
                    {/* Financial Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-[#18181B] p-6 rounded-3xl border border-white/5">
                            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">Selling Price</p>
                            <p className="text-3xl font-bold text-white">${selectedProduct.basePrice.toFixed(2)}</p>
                        </div>
                        <div className="bg-[#18181B] p-6 rounded-3xl border border-white/5">
                            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">COGS</p>
                            <p className="text-3xl font-bold text-white">${productFinancials.cogs.toFixed(2)}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <div className="flex-1 bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                                    <div className="h-full bg-orange-500" style={{ width: `${productFinancials.foodCostPercent}%` }}></div>
                                </div>
                                <span className="text-xs text-orange-500 font-bold">{productFinancials.foodCostPercent.toFixed(0)}%</span>
                            </div>
                        </div>
                        <div className="bg-[#18181B] p-6 rounded-3xl border border-white/5">
                            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">Gross Profit</p>
                            <p className={`text-3xl font-bold ${productFinancials.margin < 0 ? 'text-flame' : 'text-emerald-500'}`}>
                                ${productFinancials.margin.toFixed(2)}
                            </p>
                        </div>
                    </div>

                    {/* Recipe Builder */}
                    <div className="flex-1 bg-[#18181B] border border-white/5 rounded-3xl overflow-hidden flex flex-col min-h-[400px]">
                        <div className="p-6 border-b border-white/5 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-white">Recipe Map</h3>
                            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-xs font-bold text-white transition-all">
                                <Plus size={14} /> Add Ingredient
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-0 no-scrollbar">
                            <table className="w-full text-left">
                                <thead className="bg-white/[0.02]">
                                    <tr className="text-xs text-zinc-500 uppercase tracking-widest font-bold">
                                        <th className="py-4 px-6">Ingredient</th>
                                        <th className="py-4 px-6">Qty</th>
                                        <th className="py-4 px-6 text-right">Cost</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {selectedProduct.recipe?.map((item, idx) => {
                                        const stockItem = stock.find(s => s.id === item.stockItemId);
                                        if (!stockItem) return null;
                                        return (
                                            <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                                <td className="py-4 px-6 font-medium text-zinc-300 text-sm">{stockItem.name}</td>
                                                <td className="py-4 px-6">
                                                    <span className="bg-zinc-800 px-3 py-1 rounded-lg text-xs font-medium text-zinc-300">
                                                        {item.quantity} {stockItem.unit}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-right font-mono text-white text-sm">
                                                    ${(stockItem.costPerUnit * item.quantity).toFixed(2)}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            
                            {(!selectedProduct.recipe || selectedProduct.recipe.length === 0) && (
                                <div className="text-center py-12 text-zinc-600">
                                    <UtensilsCrossed size={48} className="mx-auto mb-4 opacity-20" />
                                    <p className="font-medium text-sm">No recipe configured.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex items-center justify-center h-full text-zinc-600 font-medium italic">
                    Select a product to view metrics
                </div>
            )}
        </div>

    </div>
  );
};