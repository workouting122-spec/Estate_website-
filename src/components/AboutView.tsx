import { ShieldCheck, Sparkles, Home, TrendingUp, FileText, UserCheck, Heart } from 'lucide-react';
import { uspsData } from '../data';

export default function AboutView() {
  
  // Map icons dynamically
  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Sparkles': return Sparkles;
      case 'ShieldCheck': return ShieldCheck;
      case 'FileText': return FileText;
      case 'Home': return Home;
      case 'TrendingUp': return TrendingUp;
      default: return Heart;
    }
  };

  return (
    <div className="space-y-16 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="font-mono text-[10px] tracking-widest text-amber-500 uppercase">Our Legacy</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">About Kartar Real Estate</h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Establishing benchmark reliability in Bhagwati Garden, Dwarka Mor, and Uttam Nagar for over a decade.
        </p>
      </div>

      {/* Two Column Story Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">Our Story & Mission</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
            We don't just trade properties. We craft trusted relationships.
          </h3>

          <div className="space-y-4 text-slate-400 text-sm leading-relaxed">
            <p>
              Founded with the strict vision of bringing absolute transparency, clean legal execution, and fair price negotiation to the West Delhi builder floors market, <strong>Kartar Real Estate</strong> has grown into the region's premier real estate consultancy.
            </p>
            <p>
              Operating directly from our headquarters in Bhagwati Garden (Uttam Nagar), we specialize in matching individuals and commercial players with prime properties located steps away from key transport corridors, metro stations, and thriving hubs.
            </p>
            <p>
              Led by senior real estate advisor <strong>Ankit Sethi</strong>, our team consists of domain specialists spanning property scouting, market research, banking compliance, and sub-registrar liaison. We believe in providing honest advice first — ensuring you buy or invest with absolute certitude.
            </p>
          </div>

        </div>

        {/* Visual Fact Cards */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          
          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 hover:border-amber-500/20 transition-colors">
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 block mb-2">Primary Core Value</span>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Absolute Transparency</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Every single builder floor title deed, commercial property tax, and plot layout is vetted thoroughly prior to listing. No hidden pricing, no surprises.
            </p>
          </div>

          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 hover:border-cyan-500/20 transition-colors">
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 block mb-2">Customer First</span>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Direct Authorized Listings</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              We connect you directly with builders and land owners. Minimizing unnecessary middlemen ensures the lowest brokerage fees and highest deal savings.
            </p>
          </div>

        </div>

      </div>

      {/* Grid of 5 key USPs (trust badges / value props) - Sections 2, 5 & 6 */}
      <div className="space-y-8 pt-8 border-t border-slate-900">
        
        <div className="text-center max-w-lg mx-auto space-y-2">
          <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400">Why choose us</span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Our Core Value Propositions</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {uspsData.map((usp, index) => {
            const Icon = getIcon(usp.iconName);
            return (
              <div 
                key={index}
                className="bg-slate-950/40 border border-slate-900 hover:border-slate-850 p-6 rounded-2xl flex items-start gap-4 transition-all duration-300 relative group"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-transparent to-cyan-500/0 group-hover:from-amber-500/[0.02] group-hover:to-cyan-500/[0.02] rounded-2xl transition-all" />

                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center text-amber-500 group-hover:text-cyan-400 transition-colors shrink-0">
                  <Icon className="h-4.5 w-4.5" />
                </div>

                <div className="space-y-1 relative z-10 text-left">
                  <h4 className="text-sm font-bold text-white tracking-tight group-hover:text-amber-500 transition-colors">
                    {usp.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Home Loan facility special placeholder element to fill the 6th spot in grid */}
          <div className="bg-gradient-to-br from-slate-950/80 to-slate-900 border border-slate-900 hover:border-amber-500/20 p-6 rounded-2xl flex items-start gap-4 transition-all relative group col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center text-amber-500 group-hover:text-cyan-400 transition-colors shrink-0">
              <UserCheck className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1 text-left">
              <h4 className="text-sm font-bold text-white tracking-tight">Home Loan Support</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Low Interest Rate, Quick Approval, Easy Process. We guide bank submissions.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
