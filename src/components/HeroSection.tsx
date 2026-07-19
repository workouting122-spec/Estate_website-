import { ArrowUpRight, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';

interface HeroSectionProps {
  onViewProperties: () => void;
  onTalkAgent: () => void;
}

export default function HeroSection({ onViewProperties, onTalkAgent }: HeroSectionProps) {
  const stats = [
    { value: '12+', label: 'Years of Trust' },
    { value: '1,200+', label: 'Happy Families' },
    { value: '₹150+ Cr', label: 'Assets Guided' },
    { value: '100%', label: 'Legal Registry' }
  ];

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-80px)] flex items-center justify-center py-12 md:py-16">
      
      {/* Background Cyber-Grid Styling */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      
      {/* Ambient Radial glows matching branding */}
      <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Text Content */}
          <div className="lg:col-span-12 flex flex-col justify-center space-y-8 text-left max-w-4xl">
            
            {/* Badges container */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Main location badge */}
              <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-full w-fit">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                  Dwarka Mor · Uttam Nagar · New Delhi
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Finding <span className="text-amber-500">Spaces</span>.<br />
                Creating <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Value</span>.
              </h1>
              
              <div className="h-[2px] w-24 bg-gradient-to-r from-amber-500 to-cyan-400" />
              
              <p className="text-base sm:text-lg text-slate-300 max-w-xl font-sans font-normal leading-relaxed">
                Your trusted real estate partner in West Delhi. Whether you seek a luxurious builder floor, immediate registry plot, or high-yield commercial showroom, we make deals transparent, safe, and tailored to you.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onViewProperties}
                className="group bg-amber-500 hover:bg-amber-600 text-slate-950 px-7 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View Properties</span>
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              
              <button
                onClick={onTalkAgent}
                className="bg-slate-900 hover:bg-slate-850 text-white border border-slate-850 hover:border-slate-800 px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Talk to an Agent</span>
              </button>
            </div>

            {/* Trust Indicator Pills */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-900">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-cyan-400" />
                <span className="text-xs font-mono text-slate-400">100% Legal Registry Support</span>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-amber-500" />
                <span className="text-xs font-mono text-slate-400">Verified Direct Listings</span>
              </div>
            </div>

          </div>

        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-8 border-t border-slate-900">
          {stats.map((stat, i) => (
            <div 
              key={i}
              className="bg-slate-950/40 border border-slate-900/60 p-5 md:p-6 rounded-2xl text-center hover:border-amber-500/20 transition-colors"
            >
              <div className="text-2xl md:text-3xl font-extrabold text-amber-500 tracking-tight">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
