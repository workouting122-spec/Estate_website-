import { Sparkles, ShieldCheck, FileText, Home, TrendingUp, HandCoins, UserCheck, ArrowRight } from 'lucide-react';

interface ServicesViewProps {
  onOpenEnquiry: () => void;
}

export default function ServicesView({ onOpenEnquiry }: ServicesViewProps) {
  const mainServices = [
    {
      title: 'Buy Properties',
      description: 'Find your dream residential floor, commercial shop, or investment land from our exclusively vetted catalog. We match your strict parameters with premium properties.',
      icon: Home,
      accent: 'amber'
    },
    {
      title: 'Sale Listings',
      description: 'Get maximum equity for your property with our verified high-quality lead funneling, professional photography services, and expert Delhi market negotiations.',
      icon: TrendingUp,
      accent: 'cyan'
    },
    {
      title: 'Rent Assistance',
      description: 'Access premium, semi-furnished/fully furnished apartments near West Delhi metro stations. Quick tenant agreements, reliable water checks, and fast moving.',
      icon: Sparkles,
      accent: 'amber'
    },
    {
      title: 'Investment Advisory',
      description: 'Build generational wealth. We guide you towards high-potential plots, highway-facing shops, or building floors yielding maximum monthly rental revenues.',
      icon: ShieldCheck,
      accent: 'cyan'
    }
  ];

  const loanUSPs = [
    { title: 'Low Interest Rate', desc: 'Direct collaborations with premier PSU & Private banks in Delhi' },
    { title: 'Quick Approval', desc: 'Pre-approved loan sanction letters within 48-72 business hours' },
    { title: 'Easy Process', desc: 'Doorstep document pickup and hassle-free paper compliance' }
  ];

  return (
    <div className="space-y-16 animate-in fade-in duration-300">
      
      {/* Services Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="font-mono text-[10px] tracking-widest text-amber-500 uppercase">Expertise & Support</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Our Professional Services</h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Kartar Real Estate provides a full-spectrum of real estate guidance. From property matching to registry assistance and bank credit, we support you comprehensively.
        </p>
      </div>

      {/* Grid of 4 core services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mainServices.map((srv, index) => {
          const Icon = srv.icon;
          const isAmber = srv.accent === 'amber';
          return (
            <div 
              key={index}
              className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 md:p-8 hover:border-slate-800 transition-all duration-300 relative group"
            >
              <div className="absolute top-6 right-6 font-mono text-[9px] text-slate-700 tracking-widest select-none">
                0{index + 1}
              </div>

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 transition-colors ${
                isAmber 
                  ? 'bg-amber-500/5 border-amber-500/20 text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:border-amber-500' 
                  : 'bg-cyan-500/5 border-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:border-cyan-500'
              }`}>
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-bold text-white tracking-tight mb-2 group-hover:text-amber-500 transition-colors">
                {srv.title}
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {srv.description}
              </p>

              <button
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:text-amber-500 transition-colors uppercase cursor-pointer"
              >
                <span>Request details</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Highlight Section: Home Loan Facility Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
        
        {/* Glow dots */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px]" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-amber-500 text-[9px] font-mono uppercase">
              <HandCoins className="h-3 w-3" />
              <span>Financial Support</span>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug">
              Home Loan Facility Available
            </h3>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              Do not let financial paperwork delay your dream home. Kartar Real Estate assists you with in-house loan advisory and complete liaison for quick disbursements.
            </p>

            <button
              onClick={onOpenEnquiry}
              className="mt-2 bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 py-2.5 rounded-lg text-xs font-bold font-mono uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-amber-500/10"
            >
              Apply for Loan
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {loanUSPs.map((usp, i) => (
              <div 
                key={i}
                className="bg-slate-950/60 border border-slate-900/80 p-5 rounded-2xl hover:border-cyan-500/20 transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-cyan-500/5 border border-cyan-500/10 text-cyan-400 flex items-center justify-center font-mono text-xs font-extrabold mb-4 select-none">
                  0{i + 1}
                </span>
                <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-white mb-2">{usp.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{usp.desc}</p>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Legal Assistance Pillar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-8">
        
        <div className="space-y-6 text-left">
          <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-cyan-400 text-[9px] font-mono uppercase">
            <FileText className="h-3 w-3" />
            <span>Complete Security</span>
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Complete Legal & Registry Support
          </h3>

          <p className="text-slate-400 text-sm leading-relaxed">
            Every transaction we guide is audited for complete peace of mind. We assist you in clearing municipal document compliance, title searches, drafting sale agreements, and completing authorized registries at the sub-registrar office.
          </p>

          <div className="space-y-3">
            {[
              'Comprehensive title checking and verification',
              'Drafting certified Sale Agreements & Lease deeds',
              'Authorized Sub-Registrar registry coordination',
              'Fast stamp duty calculations and compliance advice'
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3 text-xs text-slate-300">
                <ShieldCheck className="h-4.5 w-4.5 text-cyan-400 shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Badge Card Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-950/40 border border-slate-900 p-6 rounded-2xl text-center">
            <h4 className="text-xl font-bold text-amber-500">100%</h4>
            <p className="text-slate-400 text-xs mt-1">Registry Success Rate</p>
          </div>
          <div className="bg-slate-950/40 border border-slate-900 p-6 rounded-2xl text-center">
            <h4 className="text-xl font-bold text-cyan-400">Verified</h4>
            <p className="text-slate-400 text-xs mt-1">Clear Property Titles</p>
          </div>
          <div className="bg-slate-950/40 border border-slate-900 p-6 rounded-2xl text-center col-span-2">
            <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mb-1">Office Slogan</p>
            <p className="text-xs text-slate-300 italic font-medium">"Honest Advice. Happy Clients. Safe & Secure Transactions."</p>
          </div>
        </div>

      </div>

    </div>
  );
}
