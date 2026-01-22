import React, { useState } from 'react';
import { StockItem, WasteLog } from '../../types';
import { useHaptic } from '../../hooks/useHaptic';

interface InventoryManagerProps {
  stock: StockItem[];
  wasteLogs: WasteLog[];
  onUpdateStock: (id: string, updates: Partial<StockItem>) => void;
  onLogWaste: (itemId: string, quantity: number, reason: WasteLog['reason']) => void;
}

export const InventoryManager: React.FC<InventoryManagerProps> = ({ stock, wasteLogs, onUpdateStock, onLogWaste }) => {
  const [wasteModalItem, setWasteModalItem] = useState<StockItem | null>(null);
  const [wasteQuantity, setWasteQuantity] = useState<number>(1);
  const [wasteReason, setWasteReason] = useState<WasteLog['reason']>('dropped');
  const { triggerSelection, triggerImpact, triggerSuccess } = useHaptic();

  const handleOpenModal = (item: StockItem) => {
    triggerSelection();
    setWasteModalItem(item);
  }

  const handleSubmitWaste = () => {
    if (wasteModalItem && wasteQuantity > 0) {
        triggerImpact(); // Heavy impact for negative action
        onLogWaste(wasteModalItem.id, wasteQuantity, wasteReason);
        setWasteModalItem(null);
        setWasteQuantity(1);
    }
  };

  const handleCloseModal = () => {
      triggerSelection();
      setWasteModalItem(null);
  }

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="animate-[fadeIn_0.3s] space-y-8 pb-20 relative">
        
        {/* Waste Reporting Modal */}
        {wasteModalItem && (
            <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-[#18181B] p-8 rounded-3xl w-full max-w-md shadow-2xl border border-white/5 animate-[popIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards]">
                    <h3 className="text-2xl font-bold text-white mb-1">Report Waste</h3>
                    <p className="text-zinc-500 text-sm mb-8">Deducting from: <span className="text-flame font-semibold">{wasteModalItem.name}</span></p>
                    
                    <div className="space-y-6">
                        <div>
                            <label className="block text-xs uppercase text-zinc-500 font-bold tracking-wider mb-2">Quantity ({wasteModalItem.unit})</label>
                            <input 
                                type="number" 
                                value={wasteQuantity} 
                                onChange={e => setWasteQuantity(Number(e.target.value))}
                                className="w-full h-12 bg-black/30 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-flame/50 text-lg transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase text-zinc-500 font-bold tracking-wider mb-2">Reason</label>
                            <select 
                                value={wasteReason}
                                onChange={e => setWasteReason(e.target.value as any)}
                                className="w-full h-12 bg-black/30 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-flame/50 appearance-none"
                            >
                                <option value="dropped">Dropped / Spilled</option>
                                <option value="spoilage">Spoilage / Expired</option>
                                <option value="incorrect_order">Incorrect Order</option>
                            </select>
                        </div>
                        
                        <div className="pt-4 flex gap-4">
                            <button onClick={handleCloseModal} className="flex-1 h-12 rounded-xl bg-white/5 hover:bg-white/10 font-semibold text-zinc-400 hover:text-white transition-all active:scale-95">Cancel</button>
                            <button onClick={handleSubmitWaste} className="flex-1 h-12 rounded-xl bg-flame hover:bg-red-600 font-semibold text-white shadow-lg transition-all active:scale-95 ease-spring">Confirm</button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Stock Table */}
        <div className="bg-[#18181B] rounded-3xl border border-white/5 overflow-hidden shadow-sm">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-lg font-bold text-white">Stock Levels</h2>
                <button className="text-xs font-bold text-zinc-400 hover:text-white transition-colors">Export CSV</button>
                </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[800px]">
                    <thead className="bg-white/[0.02] text-zinc-500 text-xs uppercase tracking-widest font-bold">
                        <tr>
                            <th className="p-6 font-semibold">Item</th>
                            <th className="p-6 font-semibold">Unit Cost</th>
                            <th className="p-6 font-semibold">In Stock</th>
                            <th className="p-6 font-semibold">Status</th>
                            <th className="p-6 text-right font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {stock.map(item => (
                            <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="p-6 font-medium text-zinc-200">
                                    {item.name}
                                    <span className="block text-xs text-zinc-600 mt-0.5 uppercase">{item.unit}</span>
                                </td>
                                <td className="p-6 text-zinc-400 font-mono text-sm">${item.costPerUnit.toFixed(2)}</td>
                                <td className="p-6">
                                    <span className={`font-mono font-bold text-lg transition-all duration-500 ${item.currentStock < item.minStockLevel ? 'text-flame scale-110 inline-block' : 'text-zinc-200'}`}>
                                        {item.currentStock}
                                    </span>
                                </td>
                                <td className="p-6">
                                    {item.currentStock < item.minStockLevel ? (
                                        <span className="inline-flex items-center gap-1 text-flame text-xs font-bold px-3 py-1 bg-flame/5 rounded-full border border-flame/10 animate-pulse">
                                            Low Stock
                                        </span>
                                    ) : (
                                        <span className="text-emerald-500 text-xs font-bold px-3 py-1 bg-emerald-500/5 rounded-full border border-emerald-500/10">Healthy</span>
                                    )}
                                </td>
                                <td className="p-6 text-right">
                                    <button 
                                        onClick={() => handleOpenModal(item)}
                                        className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-lg transition-all active:scale-90 ease-spring"
                                    >
                                        Report Waste
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Waste Log History */}
        <div>
            <h3 className="text-lg font-bold mb-4 text-zinc-400">Recent Waste</h3>
            {wasteLogs.length > 0 ? (
                <div className="bg-[#18181B] border border-white/5 rounded-3xl overflow-hidden">
                    <table className="w-full text-left text-sm min-w-[600px]">
                        <thead className="text-zinc-500 text-xs uppercase tracking-widest font-bold border-b border-white/5">
                            <tr>
                                <th className="p-4">Time</th>
                                <th className="p-4">Item</th>
                                <th className="p-4">Reason</th>
                                <th className="p-4 text-right">Cost</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {wasteLogs.map(log => (
                                <tr key={log.id} className="text-zinc-300 hover:bg-white/[0.02] transition-colors">
                                    <td className="p-4 font-mono text-xs opacity-50">{new Date(log.timestamp).toLocaleTimeString()}</td>
                                    <td className="p-4 font-medium">
                                        {log.quantity} <span className="text-zinc-600 font-normal">x</span> {log.stockItemName}
                                    </td>
                                    <td className="p-4">
                                        <span className="px-3 py-1 rounded-full bg-white/5 text-zinc-400 text-xs font-bold">
                                            {log.reason.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right font-mono text-flame font-bold">-{formatCurrency(log.cost)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="p-8 border border-dashed border-zinc-800 rounded-3xl text-center text-zinc-600 italic">No waste reported recently.</div>
            )}
        </div>
    </div>
  );
};