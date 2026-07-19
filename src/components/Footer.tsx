import { MapPin, Phone, MessageSquare, ShieldAlert, ArrowUp, Mail } from 'lucide-react';

interface FooterProps {
  onNav: (tab: string) => void;
  onOpenEnquiry: () => void;
}

export default function Footer({ onNav, onOpenEnquiry }: FooterProps) {
  
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-left pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer directory grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNav('home')}>
              <div className="relative w-10 h-10 flex items-center justify-center bg-slate-900 border border-amber-500/30 rounded-lg">
                <svg className="w-6 h-6 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
                <span className="absolute font-sans font-black text-xs text-white pt-1.5">K</span>
              </div>
              <span className="font-sans font-bold text-lg text-white tracking-tight">
                Kartar <span className="text-amber-500">Real Estate</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-light">
              West Delhi's premier boutique consultancy specializing in builder floors, verified registry plots, and prime commercial retail spaces. Dedicated to safe legal deeds, low interest bank loans, and robust investment returns.
            </p>

            <div className="flex gap-2">
              {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((soc, i) => (
                <button
                  key={i}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-850 hover:border-slate-800 rounded text-[10px] font-mono text-slate-400 hover:text-cyan-400 transition-colors uppercase"
                >
                  {soc}
                </button>
              ))}
            </div>

          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">Explore directory</h4>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {[
                { id: 'home', label: 'Home Dashboard' },
                { id: 'properties', label: 'Vetted Listings' },
                { id: 'services', label: 'Our Services' },
                { id: 'about', label: 'About Kartar' },
                { id: 'contact', label: 'Contact Details' }
              ].map((lnk) => (
                <button
                  key={lnk.id}
                  onClick={() => onNav(lnk.id)}
                  className="text-slate-400 hover:text-amber-500 transition-colors text-left font-light w-fit cursor-pointer"
                >
                  {lnk.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">Office coordinates</h4>
            
            <div className="space-y-3.5 text-xs text-slate-400">
              
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  A-55 & 56, Bhagwati Garden,<br />
                  Dwarka Mor, Uttam Nagar,<br />
                  New Delhi – 110059
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                <div className="flex flex-wrap gap-x-2">
                  <a href="tel:9310559691" className="hover:text-white transition-colors">9310559691</a>
                  <span>·</span>
                  <a href="tel:9716529111" className="hover:text-white transition-colors">9716529111</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                <span className="hover:text-white transition-colors select-all">info@kartarrealestate.com</span>
              </div>

            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          
          <div className="text-[11px] text-slate-500 text-center sm:text-left">
            <p>© 2026 Kartar Real Estate. All rights reserved.</p>
            <p className="mt-1 flex items-center justify-center sm:justify-start gap-1 font-mono text-[9px] uppercase tracking-wider text-slate-600 select-none">
              <ShieldAlert className="h-3 w-3 text-amber-500" />
              <span>Vetted & Registry Protected Transactions only</span>
            </p>
          </div>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-850 px-3 py-1.5 rounded-lg border border-slate-850 text-[10px] font-mono text-slate-400 hover:text-white transition-colors uppercase cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>

        </div>

      </div>
    </footer>
  );
}
