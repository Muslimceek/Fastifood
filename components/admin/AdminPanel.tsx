import React, { useState } from 'react';
import { FoodItem, StockItem, WasteLog, Account, JournalEntry, User } from '../../types';
import { AdminSidebar, AdminTabId } from './AdminSidebar';
import { DashboardReports } from './DashboardReports';
import { InventoryManager } from './InventoryManager';
import { MenuEngine } from './MenuEngine';
import { AccountingView } from './AccountingView';
import { UserManagement } from './UserManagement';

interface AdminPanelProps {
  products: FoodItem[];
  stock: StockItem[];
  wasteLogs: WasteLog[];
  accounts: Account[];
  journal: JournalEntry[];
  users: User[];
  onUpdateStock: (id: string, updates: Partial<StockItem>) => void;
  onLogWaste: (itemId: string, quantity: number, reason: WasteLog['reason']) => void;
  onAddUser: (user: Omit<User, 'id'>) => void;
  onUpdateUser: (id: string, updates: Partial<User>) => void;
  onDeleteUser: (id: string) => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
    products, 
    stock, 
    wasteLogs,
    accounts,
    journal,
    users,
    onUpdateStock, 
    onLogWaste,
    onAddUser,
    onUpdateUser,
    onDeleteUser,
    onClose 
}) => {
  const [activeTab, setActiveTab] = useState<AdminTabId>('reports');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  return (
    <div className="fixed inset-0 z-[100] bg-[#0F0F11] text-zinc-100 flex flex-col md:flex-row font-sans overflow-hidden">
      
      <AdminSidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onClose={onClose}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative bg-[#0F0F11]">
        <div className="flex-1 overflow-y-auto p-6 md:p-10 no-scrollbar">
            
            {activeTab === 'users' && (
                <UserManagement 
                    users={users}
                    onAddUser={onAddUser}
                    onUpdateUser={onUpdateUser}
                    onDeleteUser={onDeleteUser}
                />
            )}

            {activeTab === 'reports' && (
                <DashboardReports 
                    accounts={accounts} 
                    wasteLogs={wasteLogs} 
                />
            )}

            {activeTab === 'accounting' && (
                <AccountingView 
                    accounts={accounts} 
                    journal={journal} 
                />
            )}
            
            {activeTab === 'inventory' && (
                <InventoryManager 
                    stock={stock} 
                    wasteLogs={wasteLogs} 
                    onUpdateStock={onUpdateStock} 
                    onLogWaste={onLogWaste} 
                />
            )}

            {activeTab === 'menu' && (
                <MenuEngine 
                    products={products} 
                    stock={stock} 
                />
            )}

        </div>
      </div>
    </div>
  );
};