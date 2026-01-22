import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, Mic, Sparkles, X } from 'lucide-react';
import { getSmartRecommendations } from '../services/geminiService';

interface SearchProps {
  onSearch: (query: string) => void;
}

export const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  const handleFocus = () => setIsExpanded(true);
  const handleBlur = () => {
    setTimeout(() => {
        if (!query) setIsExpanded(false);
    }, 200);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    if (navigator.vibrate) navigator.vibrate(10);
    
    const suggestion = await getSmartRecommendations(query);
    setAiSuggestion(suggestion);
    setIsLoading(false);
  };

  return (
    <div className="relative z-40 my-6">
      <div 
        className={`relative transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
          ${isExpanded ? 'scale-105' : 'scale-100'}
        `}
      >
        <form onSubmit={handleSearchSubmit} className="relative group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Search burgers, pizza, tacos..."
            className="w-full h-[56px] pl-14 pr-14 rounded-squircle neo-glass text-lg placeholder-bun/40 text-bun focus:outline-none focus:border-flame/50 transition-colors shadow-lg"
          />
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-bun/60" />
          
          {query ? (
             <button 
                type="button"
                onClick={() => { setQuery(''); setAiSuggestion(null); }}
                className="absolute right-5 top-1/2 -translate-y-1/2 p-1 bg-white/10 rounded-full hover:bg-white/20"
             >
                <X className="w-4 h-4 text-bun" />
             </button>
          ) : (
             <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2">
                <Mic className="w-6 h-6 text-flame hover:text-flame-glow transition-colors" />
             </button>
          )}
        </form>

        {isExpanded && (
          <div className="absolute top-full left-0 right-0 mt-4 p-6 neo-glass rounded-squircle shadow-2xl animate-[fadeIn_0.3s_ease-out]">
            {isLoading ? (
                <div className="flex items-center gap-3 text-cheese">
                    <Sparkles className="w-5 h-5 animate-spin" />
                    <span className="font-bold text-lg">Igniting AI...</span>
                </div>
            ) : aiSuggestion ? (
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-cheese mb-1">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-xs font-black uppercase tracking-widest">AI Suggestion</span>
                    </div>
                    <p className="text-white font-bold text-lg">"{aiSuggestion}"</p>
                </div>
            ) : (
                <>
                    <p className="text-xs font-black text-bun/50 uppercase tracking-widest mb-4">Trending Now</p>
                    <div className="flex flex-wrap gap-3">
                    {['Double Burger', 'Pepperoni', 'Tacos'].map((item) => (
                        <button 
                          key={item} 
                          onClick={() => setQuery(item)}
                          className="px-4 py-2 bg-grill/50 rounded-xl text-sm font-bold text-bun hover:bg-flame hover:text-white transition-all active:scale-95 border border-white/5"
                        >
                        {item}
                        </button>
                    ))}
                    </div>
                </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};