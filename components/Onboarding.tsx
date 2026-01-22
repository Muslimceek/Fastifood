import React, { useState } from 'react';
import { Fingerprint, Leaf, Flame, WheatOff, Check, Droplets, ArrowRight, ScanFace, Sparkles } from 'lucide-react';
import { useHaptic } from '../hooks/useHaptic';

interface OnboardingProps {
  onComplete: (prefs: string[]) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'intro' | 'preferences' | 'auth'>('intro');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const { triggerSelection, triggerSuccess } = useHaptic();

  const handleStart = () => {
    triggerSelection();
    setStep('preferences');
  };

  const toggleTag = (tag: string) => {
    triggerSelection();
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleAuth = () => {
    triggerSelection();
    setScanState('scanning');
    
    // Simulate biometric scan
    setTimeout(() => {
        setScanState('success');
        triggerSuccess();
        setTimeout(() => {
            onComplete(selectedTags);
        }, 800);
    }, 2000);
  };

  const bubbles = [
    { id: 'Halal', icon: Check, label: 'Halal', color: 'from-emerald-500 to-emerald-700' },
    { id: 'Spicy', icon: Flame, label: 'Spicy', color: 'from-flame to-red-600' },
    { id: 'Vegan', icon: Leaf, label: 'Vegan', color: 'from-green-400 to-green-600' },
    { id: 'NoMayo', icon: Droplets, label: 'No Mayo', color: 'from-blue-400 to-blue-600' },
    { id: 'GlutenFree', icon: WheatOff, label: 'Gluten Free', color: 'from-amber-300 to-amber-500' },
    { id: 'Protein', icon: Fingerprint, label: 'High Protein', color: 'from-orange-400 to-orange-600' },
  ];

  return (
    <div className="fixed inset-0 z-[200] bg-[#0F0F11] text-white overflow-hidden flex flex-col font-sans">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
         <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-flame/20 rounded-full blur-[100px] animate-pulse" />
         <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-cheese/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      {/* STEP 1: INTRO */}
      {step === 'intro' && (
        <div className="relative z-10 flex flex-col items-center justify-between h-full p-8 pb-12 animate-[fadeIn_0.5s_ease-out]">
            <div className="flex-1 flex flex-col items-center justify-center w-full">
                {/* 3D Burger Representation */}
                <div className="relative w-64 h-64 mb-12 perspective-[1000px]">
                    <div className="absolute inset-0 flex flex-col items-center justify-center transform-style-3d animate-[float_6s_ease-in-out_infinite]">
                        {/* Top Bun */}
                        <div className="w-40 h-16 bg-gradient-to-b from-[#F4A460] to-[#CD853F] rounded-t-full shadow-lg translate-z-[40px] mb-[-10px] z-50 animate-[assemble_1s_ease-spring_0.8s_backwards]" />
                        {/* Greens */}
                        <div className="w-44 h-8 bg-green-500 rounded-full wave-clip mb-[-15px] z-40 animate-[assemble_1s_ease-spring_0.6s_backwards]" />
                        {/* Cheese */}
                        <div className="w-42 h-4 bg-yellow-400 rounded-md mb-[-10px] z-30 rotate-3 animate-[assemble_1s_ease-spring_0.4s_backwards]" />
                        {/* Patty */}
                        <div className="w-40 h-12 bg-[#5D2906] rounded-xl mb-[-10px] z-20 shadow-xl animate-[assemble_1s_ease-spring_0.2s_backwards]" />
                        {/* Bottom Bun */}
                        <div className="w-40 h-12 bg-[#F4A460] rounded-b-[2rem] z-10 animate-[assemble_1s_ease-spring_0s_backwards]" />
                    </div>
                    {/* Glow */}
                    <div className="absolute inset-0 bg-flame/20 blur-3xl -z-10 animate-pulse" />
                </div>

                <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-center leading-[0.9] mb-4">
                    NEBULA<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-flame to-cheese">EATS</span>
                </h1>
                <p className="text-zinc-400 font-medium text-lg tracking-wide uppercase">Taste the Future</p>
            </div>

            <button 
                onClick={handleStart}
                className="w-full h-16 bg-white text-black rounded-full font-black text-xl flex items-center justify-between px-2 pl-8 shadow-[0_0_40px_rgba(255,255,255,0.2)] group active:scale-95 transition-all ease-spring"
            >
                <span>GET STARTED</span>
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ArrowRight className="text-white" />
                </div>
            </button>
        </div>
      )}

      {/* STEP 2: PREFERENCES */}
      {step === 'preferences' && (
        <div className="relative z-10 flex flex-col h-full p-6 animate-[slideUp_0.4s_ease-out]">
             <div className="pt-12 pb-8">
                 <div className="flex items-center gap-2 text-flame mb-2">
                    <Sparkles size={20} className="animate-spin-slow" />
                    <span className="text-xs font-black uppercase tracking-widest">Personalization</span>
                 </div>
                 <h2 className="text-4xl font-black leading-none mb-4">What's your<br/>Flavor DNA?</h2>
                 <p className="text-zinc-400 leading-relaxed">Select tags to calibrate your AI recommendations.</p>
             </div>

             <div className="flex-1 overflow-y-auto no-scrollbar py-4">
                 <div className="grid grid-cols-2 gap-4">
                     {bubbles.map((b, i) => {
                         const Icon = b.icon;
                         const isSelected = selectedTags.includes(b.id);
                         return (
                             <button
                                key={b.id}
                                onClick={() => toggleTag(b.id)}
                                className={`
                                    relative aspect-square rounded-[2rem] flex flex-col items-center justify-center gap-4 transition-all duration-300 ease-spring group
                                    ${isSelected ? 'scale-100 shadow-glow' : 'scale-95 bg-white/5 hover:bg-white/10'}
                                `}
                                style={{ animationDelay: `${i * 50}ms` }}
                             >
                                 {/* Background Gradient */}
                                 {isSelected && (
                                     <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${b.color} opacity-100`} />
                                 )}
                                 
                                 <Icon 
                                    size={32} 
                                    className={`relative z-10 transition-all duration-300 ${isSelected ? 'text-white scale-110' : 'text-zinc-500 group-hover:text-zinc-300'}`} 
                                 />
                                 <span className={`relative z-10 font-bold text-sm uppercase tracking-wider ${isSelected ? 'text-white' : 'text-zinc-500'}`}>
                                     {b.label}
                                 </span>

                                 {isSelected && (
                                     <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-1 rounded-full animate-[popIn_0.2s_ease-spring]">
                                         <Check size={12} className="text-white" />
                                     </div>
                                 )}
                             </button>
                         )
                     })}
                 </div>
             </div>

             <div className="pt-6 pb-8 bg-gradient-to-t from-[#0F0F11] via-[#0F0F11] to-transparent">
                 <button 
                    onClick={() => setStep('auth')}
                    className="w-full h-16 bg-flame hover:bg-flame-glow text-white rounded-2xl font-black text-lg tracking-wide shadow-lg active:scale-95 transition-all ease-spring flex items-center justify-center gap-2"
                 >
                     CONTINUE <ArrowRight size={20} />
                 </button>
             </div>
        </div>
      )}

      {/* STEP 3: AUTH */}
      {step === 'auth' && (
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-8 animate-[fadeIn_0.5s_ease-out]">
            <div className="relative w-full max-w-xs aspect-square flex items-center justify-center mb-12">
                {/* Scanner Rings */}
                <div className={`absolute inset-0 rounded-full border-2 border-white/10 ${scanState === 'scanning' ? 'animate-[ping_2s_infinite]' : ''}`} />
                <div className={`absolute inset-4 rounded-full border-2 border-white/5 ${scanState === 'scanning' ? 'animate-[ping_2s_infinite_0.5s]' : ''}`} />
                
                {/* Active Scan Ring */}
                <div className={`
                    absolute inset-0 rounded-full border-4 border-transparent border-t-flame border-r-flame
                    transition-all duration-700 ease-in-out
                    ${scanState === 'scanning' ? 'rotate-[360deg] scale-100 opacity-100' : 'rotate-0 scale-90 opacity-0'}
                `} />

                {/* Central Icon */}
                <div className={`
                    w-24 h-24 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-md transition-all duration-500
                    ${scanState === 'success' ? 'bg-emerald-500 text-white scale-110' : 'text-zinc-500'}
                `}>
                    {scanState === 'success' ? <Check size={40} className="animate-[popIn_0.3s_ease-spring]" /> : <ScanFace size={40} />}
                </div>

                {/* Scanning Beam */}
                {scanState === 'scanning' && (
                    <div className="absolute inset-x-8 h-1 bg-flame/50 shadow-[0_0_20px_#EC1C24] animate-[scan_1.5s_ease-in-out_infinite]" />
                )}
            </div>

            <h2 className="text-3xl font-black text-center mb-2">
                {scanState === 'idle' && 'Verify Identity'}
                {scanState === 'scanning' && 'Scanning...'}
                {scanState === 'success' && 'Welcome back, Alex'}
            </h2>
            <p className="text-zinc-500 text-center mb-12">
                {scanState === 'idle' ? 'Secure access with Face ID' : 'Synchronizing taste profile...'}
            </p>

            {scanState === 'idle' && (
                <button 
                    onClick={handleAuth}
                    className="w-full max-w-xs h-14 bg-white text-black rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all ease-spring shadow-glow"
                >
                    SCAN FACE
                </button>
            )}
        </div>
      )}

      <style>{`
        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes assemble {
            from { transform: translateY(-200px) scale(1.5); opacity: 0; }
            to { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes scan {
            0% { top: 20%; opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 1; }
            100% { top: 80%; opacity: 0; }
        }
        .transform-style-3d { transform-style: preserve-3d; }
        .wave-clip { clip-path: polygon(0% 20%, 5% 0%, 10% 20%, 15% 0%, 20% 20%, 25% 0%, 30% 20%, 35% 0%, 40% 20%, 45% 0%, 50% 20%, 55% 0%, 60% 20%, 65% 0%, 70% 20%, 75% 0%, 80% 20%, 85% 0%, 90% 20%, 95% 0%, 100% 20%, 100% 80%, 95% 100%, 90% 80%, 85% 100%, 80% 80%, 75% 100%, 70% 80%, 65% 100%, 60% 80%, 55% 100%, 50% 80%, 45% 100%, 40% 80%, 35% 100%, 30% 80%, 25% 100%, 20% 80%, 15% 100%, 10% 80%, 5% 100%, 0% 80%); }
      `}</style>
    </div>
  );
};