import { Quote, Star } from 'lucide-react';
import { testimonialsData } from '../data';

export default function TestimonialSection() {
  // Use the primary styled quote from Sanjeev Sharma (prominently styled quote)
  const mainTestimonial = testimonialsData[0];

  return (
    <div className="relative overflow-hidden bg-slate-950/40 border border-slate-900 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-xl">
      {/* Decorative quotes icons in background */}
      <div className="absolute top-6 left-8 text-slate-800/25 pointer-events-none">
        <Quote className="h-16 w-16 -scale-x-100" />
      </div>
      <div className="absolute bottom-6 right-8 text-slate-800/25 pointer-events-none">
        <Quote className="h-16 w-16" />
      </div>

      <div className="relative z-10 space-y-6 flex flex-col items-center">
        
        {/* Rating stars */}
        <div className="flex gap-1">
          {Array.from({ length: mainTestimonial.rating }).map((_, i) => (
            <Star key={i} className="h-4.5 w-4.5 fill-amber-500 text-amber-500" />
          ))}
        </div>

        {/* Quote text */}
        <p className="text-lg sm:text-xl md:text-2xl text-slate-100 font-sans italic leading-relaxed max-w-2xl font-light">
          "{mainTestimonial.text}"
        </p>

        {/* Divider line */}
        <div className="h-[2px] w-12 bg-amber-500/50" />

        {/* Author info */}
        <div className="space-y-0.5">
          <h4 className="text-sm font-bold text-white tracking-tight">{mainTestimonial.name}</h4>
          <p className="font-mono text-[9px] uppercase tracking-widest text-cyan-400 mt-1">{mainTestimonial.role}</p>
        </div>

        {/* Other reviews indicator inline */}
        <div className="pt-4 flex items-center gap-1.5 justify-center">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 text-[9px] font-bold flex items-center justify-center border border-slate-950 select-none">MS</div>
            <div className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-[9px] font-bold flex items-center justify-center border border-slate-950 select-none">RM</div>
            <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 text-[8px] font-bold flex items-center justify-center border border-slate-950 select-none">+25</div>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Rated 4.9/5 stars based on 100+ verified Dwarka customers</span>
        </div>

      </div>
    </div>
  );
}
