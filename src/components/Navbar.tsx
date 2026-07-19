import { useState } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEnquiry: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenEnquiry }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'properties', label: 'Properties' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand with Roof & Bold K inside */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-11 h-11 flex items-center justify-center bg-slate-900 border border-amber-500/30 rounded-lg group-hover:border-cyan-400/50 transition-all duration-300 shadow-[0_0_15px_rgba(201,162,39,0.05)] group-hover:shadow-[0_0_20px_rgba(79,216,224,0.1)]">
              {/* Gold & Cyan colored custom house path SVG */}
              <svg className="w-7 h-7 text-amber-500 group-hover:text-cyan-400 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
              {/* Bold 'K' aligned in center */}
              <span className="absolute font-sans font-black text-sm text-white group-hover:text-amber-500 transition-colors pt-2 select-none">
                K
              </span>
            </div>
            
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg text-white tracking-tight leading-none">
                Kartar <span className="text-amber-500">Real Estate</span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 mt-0.5">
                Dwarka Mor, Delhi
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1.5 bg-slate-900/60 p-1 rounded-full border border-slate-900">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider font-mono transition-all ${
                    activeTab === item.id
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-slate-850/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Navbar Contact/Action */}
            <div className="flex items-center gap-3">
              <a 
                href="tel:9310559691"
                className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-mono text-slate-300 transition-all cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                <span>Call support</span>
              </a>
              <button
                onClick={onOpenEnquiry}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 px-4 py-1.5 rounded-lg text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-amber-500/10 active:scale-95"
              >
                Book Visit
              </button>
            </div>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center gap-2">
            <a 
              href="tel:9716529111"
              className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-amber-500 hover:text-white transition-colors"
              aria-label="Call office"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-900 bg-slate-950/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider font-mono transition-all ${
                  activeTab === item.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-900/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="border-t border-slate-900 pt-4 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:9310559691"
                className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 py-3 rounded-xl text-xs font-bold font-mono uppercase text-slate-200"
              >
                <Phone className="h-3.5 w-3.5 text-cyan-400" />
                Office Support
              </a>
              <a
                href="tel:9716529111"
                className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 py-3 rounded-xl text-xs font-bold font-mono uppercase text-slate-200"
              >
                <Phone className="h-3.5 w-3.5 text-amber-500" />
                Ankit Sethi
              </a>
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                onOpenEnquiry();
              }}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 py-3.5 rounded-xl text-xs font-black font-mono uppercase tracking-widest text-center shadow-lg shadow-amber-500/10"
            >
              Book Site Visit
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
