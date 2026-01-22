
import React from 'react';
import { Home, Search, ShoppingBag, User, ChefHat, Settings } from 'lucide-react';

interface TabBarProps {
  activeTab: string;
  onTabClick: (id: string) => void;
  cartCount: number;
}

export const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabClick, cartCount }) => {
  
  const handleClick = (id: string) => {
      if (navigator.vibrate) navigator.vibrate(10);
      onTabClick(id);
  };

  const mainTabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Menu' },
    { id: 'cart', icon: ShoppingBag, label: 'Cart', isCart: true },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  const adminTabs = [
    { id: 'kds', icon: ChefHat, label: 'Kitchen' },
    { id: 'admin', icon: Settings, label: 'Admin' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center justify-between p-2.5 neo-glass rounded-[2.5rem] shadow-glass backdrop-blur-3xl border border-white/10 bg-[#120808]/60 animate-[slideUp_0.4s_ease-out]">
        
        {/* Main Customer Tabs */}
        <div className="flex items-center gap-1 sm:gap-2">
            {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
                <button
                key={tab.id}
                onClick={() => handleClick(tab.id)}
                className={`
                    relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full transition-all duration-300 group
                    ${isActive ? 'bg-flame text-white shadow-glow scale-105' : 'text-bun/60 hover:bg-white/10 hover:text-white'}
                `}
                >
                <Icon className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform group-active:scale-90`} strokeWidth={isActive ? 3 : 2} />
                
                {/* Active Dot Indicator */}
                {isActive && (
                    <span className="absolute -bottom-1 w-1 h-1 bg-white rounded-full opacity-50" />
                )}

                {/* Cart Badge */}
                {tab.isCart && cartCount > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-[#18181B] animate-[popIn_0.3s_ease-spring] shadow-sm">
                        <span className="text-[10px] font-black text-white">{cartCount}</span>
                    </div>
                )}
                </button>
            );
            })}
        </div>

        {/* Separator */}
        <div className="h-8 w-px bg-white/10 mx-1 sm:mx-2" />

        {/* Admin/Staff Tabs */}
        <div className="flex items-center gap-1 sm:gap-2">
            {adminTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                    <button
                        key={tab.id}
                        onClick={() => handleClick(tab.id)}
                        className="relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full text-zinc-500 hover:text-white hover:bg-white/5 transition-all duration-300 group"
                        title={tab.label}
                    >
                        <Icon className="w-5 h-5 transition-transform group-hover:scale-110 group-active:scale-90" />
                    </button>
                );
            })}
        </div>

      </nav>
    </div>
  );
};
