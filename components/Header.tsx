import React, { useEffect, useState } from 'react';
import { Bell, MapPin, User } from 'lucide-react';

export const Header: React.FC = () => {
  const [greeting, setGreeting] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-5 py-4
        ${scrolled ? 'neo-glass shadow-glass' : 'bg-transparent'}
      `}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Left: Greeting & Location */}
        <div className="flex flex-col">
          <h1 className="text-sm font-bold text-bun/60 uppercase tracking-widest">
            {greeting}, Alex
          </h1>
          <button className="flex items-center gap-1 text-bun font-black text-xl mt-0.5 group active:scale-95 transition-transform">
            <span className="drop-shadow-sm">Home • 123 Cyber Ave</span>
            <MapPin className="w-4 h-4 text-flame group-hover:animate-bounce" />
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <button className="relative p-3 rounded-full neo-glass hover:bg-white/20 transition-colors group">
            <Bell className="w-5 h-5 text-bun group-hover:text-white" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-flame rounded-full animate-pulse shadow-glow"></span>
          </button>
          <button className="p-1 rounded-full bg-gradient-to-tr from-flame to-cheese p-[2px]">
            <div className="bg-grill rounded-full p-1.5">
               <User className="w-5 h-5 text-bun" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};