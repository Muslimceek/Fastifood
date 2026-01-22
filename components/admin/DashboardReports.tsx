import React, { useMemo } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Account, WasteLog } from '../../types';

interface DashboardReportsProps {
  accounts: Account[];
  wasteLogs: WasteLog[];
}

export const DashboardReports: React.FC<DashboardReportsProps> = ({ accounts, wasteLogs }) => {
  
  // P&L Calculation Logic
  const profitAndLoss = useMemo(() => {
    const revenueAccount = accounts.find(a => a.code === '4000');
    const revenue = Math.abs(revenueAccount?.balance || 0);

    const cogsAccount = accounts.find(a => a.code === '5000');
    const cogs = cogsAccount?.balance || 0;

    const grossProfit = revenue - cogs;

    const expenseAccounts = accounts.filter(a => a.type === 'EXPENSE' && a.code !== '5000');
    const opExTotal = expenseAccounts.reduce((sum, acc) => sum + acc.balance, 0);

    const netIncome = grossProfit - opExTotal;

    return {
        revenue,
        cogs,
        grossProfit,
        expenses: expenseAccounts,
        opExTotal,
        netIncome
    };
  }, [accounts]);

  const totalWasteCost = useMemo(() => {
    return wasteLogs.reduce((acc, log) => acc + log.cost, 0);
  }, [wasteLogs]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 animate-[slideUp_0.5s_ease-out]">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Financial Overview</h2>
                <p className="text-zinc-500 mt-1 font-medium">Real-time Profit & Loss statement.</p>
            </div>
            <div className="flex gap-2">
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-bold rounded-full border border-emerald-500/20 flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live
                </span>
            </div>
        </div>

        {/* KPI Cards - Minimalist with Spring Hover */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#18181B] border border-white/5 shadow-sm hover:scale-105 transition-transform duration-300 ease-spring animate-[popIn_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards]" style={{ animationDelay: '0ms' }}>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">Total Revenue</p>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">{formatCurrency(profitAndLoss.revenue)}</span>
                    <span className="text-emerald-500 text-xs font-bold flex items-center"><ArrowUpRight size={12}/> +12%</span>
                </div>
            </div>
            <div className="p-6 rounded-3xl bg-[#18181B] border border-white/5 shadow-sm hover:scale-105 transition-transform duration-300 ease-spring animate-[popIn_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards]" style={{ animationDelay: '100ms' }}>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">Net Income</p>
                <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-bold ${profitAndLoss.netIncome >= 0 ? 'text-white' : 'text-flame'}`}>
                        {formatCurrency(profitAndLoss.netIncome)}
                    </span>
                    <span className="text-zinc-600 text-xs font-bold">
                        {profitAndLoss.revenue > 0 ? ((profitAndLoss.netIncome / profitAndLoss.revenue) * 100).toFixed(1) : 0}% Margin
                    </span>
                </div>
            </div>
            <div className="p-6 rounded-3xl bg-[#18181B] border border-white/5 shadow-sm hover:scale-105 transition-transform duration-300 ease-spring animate-[popIn_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards]" style={{ animationDelay: '200ms' }}>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">Total Waste</p>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-zinc-300">-{formatCurrency(totalWasteCost)}</span>
                    <span className="text-flame text-xs font-bold flex items-center"><ArrowDownRight size={12}/> High</span>
                </div>
            </div>
        </div>

        {/* Visual Bar Chart P&L */}
        <div className="p-8 rounded-3xl bg-[#18181B] border border-white/5 shadow-sm animate-[fadeIn_0.6s_ease-out]" style={{ animationDelay: '300ms' }}>
                <h3 className="text-lg font-bold text-white mb-8">Income Breakdown</h3>
                
                <div className="h-64 flex items-end justify-center gap-8 md:gap-16 pb-4 border-b border-zinc-800/50">
                {/* Revenue Bar */}
                <div className="group relative w-16 md:w-24 bg-zinc-800 rounded-t-xl transition-all duration-300 ease-spring hover:scale-110 flex flex-col justify-end cursor-pointer" style={{ height: '100%' }}>
                    <div className="w-full bg-emerald-500/20 rounded-t-xl relative overflow-hidden transition-all duration-500" style={{ height: '80%' }}>
                            <div className="absolute inset-x-0 bottom-0 bg-emerald-500 transition-all duration-1000 ease-out" style={{ height: '100%' }} />
                    </div>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 ease-spring transform translate-y-2 group-hover:translate-y-0">
                        {formatCurrency(profitAndLoss.revenue)}
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 text-xs font-bold uppercase tracking-wider">Revenue</div>
                </div>

                    {/* COGS Bar */}
                    <div className="group relative w-16 md:w-24 bg-zinc-800 rounded-t-xl transition-all duration-300 ease-spring hover:scale-110 flex flex-col justify-end cursor-pointer" style={{ height: '100%' }}>
                    <div className="w-full rounded-t-xl relative overflow-hidden transition-all duration-500" style={{ height: `${(profitAndLoss.cogs / profitAndLoss.revenue) * 100}%` }}>
                            <div className="absolute inset-x-0 bottom-0 bg-orange-400 transition-all duration-1000 ease-out" style={{ height: '100%' }} />
                    </div>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 ease-spring transform translate-y-2 group-hover:translate-y-0">
                        -{formatCurrency(profitAndLoss.cogs)}
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 text-xs font-bold uppercase tracking-wider">COGS</div>
                </div>

                    {/* Expenses Bar */}
                    <div className="group relative w-16 md:w-24 bg-zinc-800 rounded-t-xl transition-all duration-300 ease-spring hover:scale-110 flex flex-col justify-end cursor-pointer" style={{ height: '100%' }}>
                    <div className="w-full rounded-t-xl relative overflow-hidden transition-all duration-500" style={{ height: `${(profitAndLoss.opExTotal / profitAndLoss.revenue) * 100}%` }}>
                            <div className="absolute inset-x-0 bottom-0 bg-flame transition-all duration-1000 ease-out" style={{ height: '100%' }} />
                    </div>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 ease-spring transform translate-y-2 group-hover:translate-y-0">
                        -{formatCurrency(profitAndLoss.opExTotal)}
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 text-xs font-bold uppercase tracking-wider">OpEx</div>
                </div>

                    {/* Net Income Bar */}
                    <div className="group relative w-16 md:w-24 bg-zinc-800 rounded-t-xl transition-all duration-300 ease-spring hover:scale-110 flex flex-col justify-end cursor-pointer" style={{ height: '100%' }}>
                    <div className="w-full rounded-t-xl relative overflow-hidden transition-all duration-500" style={{ height: `${Math.max(5, (profitAndLoss.netIncome / profitAndLoss.revenue) * 100)}%` }}>
                            <div className={`absolute inset-x-0 bottom-0 transition-all duration-1000 ease-out ${profitAndLoss.netIncome >= 0 ? 'bg-cheese' : 'bg-red-900'}`} style={{ height: '100%' }} />
                    </div>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 ease-spring transform translate-y-2 group-hover:translate-y-0">
                        {formatCurrency(profitAndLoss.netIncome)}
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 text-xs font-bold uppercase tracking-wider">Net</div>
                </div>
                </div>
        </div>

        <style>{`
          @keyframes popIn {
            0% { opacity: 0; transform: scale(0.9); }
            100% { opacity: 1; transform: scale(1); }
          }
        `}</style>
    </div>
  );
};