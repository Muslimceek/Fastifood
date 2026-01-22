import React from 'react';
import { Account, JournalEntry } from '../../types';

interface AccountingViewProps {
  accounts: Account[];
  journal: JournalEntry[];
}

export const AccountingView: React.FC<AccountingViewProps> = ({ accounts, journal }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full animate-[fadeIn_0.3s]">
        {/* General Ledger */}
        <div className="col-span-1 md:col-span-5 flex flex-col gap-6">
            <div className="bg-[#18181B] rounded-3xl border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-white">General Ledger</h3>
                </div>
                <div className="divide-y divide-white/5">
                    {accounts.map(account => (
                        <div key={account.id} className="p-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                            <div className="flex flex-col">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-zinc-500 text-xs bg-white/5 px-2 py-1 rounded border border-white/5">{account.code}</span>
                                    <span className="font-medium text-zinc-200">{account.name}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className={`font-mono font-medium ${
                                    account.type === 'LIABILITY' || account.type === 'REVENUE' 
                                    ? 'text-zinc-500' 
                                    : 'text-white'
                                }`}>
                                    {formatCurrency(account.balance)}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Transactions */}
        <div className="col-span-1 md:col-span-7 bg-[#18181B] rounded-3xl border border-white/5 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/5">
                <h3 className="font-bold text-lg text-white">Journal Feed</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                {journal.length === 0 && (
                    <div className="text-center text-zinc-600 py-20 italic">No transactions recorded yet.</div>
                )}
                {journal.map(entry => (
                    <div key={entry.id} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-5">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="font-medium text-zinc-200 leading-tight">{entry.description}</p>
                                <p className="text-xs text-zinc-500 mt-1">{new Date(entry.timestamp).toLocaleTimeString()}</p>
                            </div>
                            <span className="text-[10px] font-mono text-zinc-600 bg-white/5 px-2 py-1 rounded">ID: {entry.id.substr(0, 6)}</span>
                        </div>
                        <div className="space-y-2">
                            {entry.lines.map((line, idx) => (
                                <div key={idx} className="flex justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <span className={`font-medium ${line.credit > 0 ? 'pl-4 text-zinc-500' : 'text-zinc-300'}`}>
                                            {line.accountName}
                                        </span>
                                    </div>
                                    <div className="flex gap-4 font-mono text-xs">
                                        <span className={`w-20 text-right ${line.debit > 0 ? 'text-zinc-300' : 'text-transparent'}`}>
                                            {line.debit > 0 ? formatCurrency(line.debit) : '-'}
                                        </span>
                                        <span className={`w-20 text-right ${line.credit > 0 ? 'text-zinc-300' : 'text-transparent'}`}>
                                            {line.credit > 0 ? formatCurrency(line.credit) : '-'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};