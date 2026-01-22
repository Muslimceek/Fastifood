import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  UtensilsCrossed, 
  BookOpen, 
  PieChart, 
  Users, 
  X,
  Menu
} from 'lucide-react';
import { useHaptic } from '../../hooks/useHaptic';

export type AdminTabId = 'reports' | 'users' | 'accounting' | 'menu' | 'inventory';

interface AdminSidebarProps {
  activeTab: AdminTabId;
  setActiveTab: (tab: AdminTabId) => void;
  onClose: () => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onClose, 
  isMobileMenuOpen, 
  setIsMobileMenuOpen 
}) => {
  const { triggerSelection } = useHaptic();
  
  const navItems = [
    { id: 'reports', icon: PieChart, label: 'Overview' },
    { id: 'users', icon: Users, label: 'Team' },
    { id: 'accounting', icon: BookOpen, label: 'Finance' },
    { id: 'menu', icon: UtensilsCrossed, label: 'Menu Engine' },
    { id: 'inventory', icon: Package, label: 'Inventory' },
  ];

  const handleNavClick = (id: string) => {
    triggerSelection();
    setActiveTab(id as AdminTabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex justify-between items-center p-4 bg-[#0F0F11]/90 backdrop-blur-xl border-b border-white/5 z-20 shrink-0">
          <div className="flex items-center gap-2">
             <LayoutDashboard className="text-flame" size={20}/>
             <h1 className="text-lg font-bold tracking-tight text-white">NEXUS <span className="text-zinc-600 font-normal">Admin</span></h1>
          </div>
          <button 
            onClick={() => { triggerSelection(); setIsMobileMenuOpen(true); }} 
            className="p-2 text-zinc-400 hover:text-white transition-colors active:scale-95 duration-200 ease-spring"
          >
             <Menu size={24} />
          </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
          <div className="absolute inset-0 z-50 bg-[#0F0F11] p-6 flex flex-col animate-[fadeIn_0.2s] md:hidden">
              <div className="flex justify-between items-center mb-8">
                   <h2 className="text-2xl font-bold text-white">Navigation</h2>
                   <button 
                        onClick={() => { triggerSelection(); setIsMobileMenuOpen(false); }} 
                        className="p-2 rounded-full bg-white/5 text-zinc-400 active:scale-90 transition-transform duration-200 ease-spring"
                   >
                       <X size={24}/>
                   </button>
              </div>
              <nav className="flex-1 space-y-2">
                 {navItems.map((item) => (
                    <button 
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ease-spring font-medium text-lg active:scale-95 ${
                            activeTab === item.id 
                            ? 'bg-white/10 text-white translate-x-2' 
                            : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </button>
                 ))}
              </nav>
              <button onClick={() => { triggerSelection(); onClose(); }} className="w-full py-4 bg-zinc-900 rounded-2xl text-zinc-400 hover:text-white transition-all active:scale-95 font-medium flex items-center justify-center gap-2 mt-6">
                    <X size={18} />
                    Exit
              </button>
          </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-64 border-r border-white/5 bg-[#0F0F11] flex-col relative z-10 shrink-0">
        <div className="p-8 pb-10">
            <h1 className="text-xl font-bold tracking-tight flex items-center gap-3 text-white">
                <div className="w-8 h-8 bg-gradient-to-tr from-flame to-orange-500 rounded-lg flex items-center justify-center shadow-lg animate-pulse">
                    <LayoutDashboard className="text-white" size={16} />
                </div>
                NEXUS
            </h1>
        </div>

        <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => (
                <button 
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ease-spring font-medium text-sm group ${
                        activeTab === item.id 
                        ? 'bg-white text-black shadow-lg shadow-white/5 scale-105' 
                        : 'text-zinc-500 hover:bg-white/5 hover:text-white hover:pl-6'
                    }`}
                >
                    <item.icon size={18} className={`transition-transform duration-300 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                    <span>{item.label}</span>
                </button>
            ))}
        </nav>

        <div className="p-6">
            <button 
                onClick={() => { triggerSelection(); onClose(); }} 
                className="w-full py-3 border border-zinc-800 rounded-xl text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all duration-200 ease-spring active:scale-95 text-xs font-bold flex items-center justify-center gap-2"
            >
                Exit Dashboard
            </button>
        </div>
      </div>
    </>
  );
};