import { useState } from 'react';
import { ArrowLeft, Home, Maximize, MapPin, CheckCircle, Phone, MessageSquare, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import { Property } from '../types';

interface PropertyDetailViewProps {
  property: Property;
  onBack: () => void;
  onEnquire: (property: Property) => void;
}

export default function PropertyDetailView({ property, onBack, onEnquire }: PropertyDetailViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  // Predefined contact WhatsApp
  const waMsg = encodeURIComponent(
    `Hello Kartar Real Estate, I would like to schedule a site visit for "${property.title}" (ID: ${property.id}) located at ${property.location}. Please guide me on next steps.`
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Back Button and Quick Tag */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white px-4 py-2 rounded-xl border border-slate-850 hover:border-slate-800 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to properties</span>
        </button>

        <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-slate-500 uppercase select-none">
          <span>Property ID:</span>
          <span className="text-amber-500 font-semibold">{property.id}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Columns: Media & Description */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Custom Slider Viewport */}
          <div className="relative h-[250px] sm:h-[400px] md:h-[480px] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-900 group">
            
            {/* Main Image */}
            <img
              src={property.images[activeImageIndex]}
              alt={property.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-all duration-300"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

            {/* Slider Navigation Chevrons */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:text-amber-500 hover:bg-black/80 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:text-amber-500 hover:bg-black/80 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Counter Badge */}
            <div className="absolute bottom-4 right-4 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-[10px] font-mono text-white select-none">
              {activeImageIndex + 1} / {property.images.length}
            </div>

            {/* Price overlay on image */}
            <div className="absolute bottom-4 left-4">
              <span className="text-2xl md:text-3xl font-black text-white tracking-tight bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-800">
                {property.price}
              </span>
            </div>

          </div>

          {/* Thumbnail Strip */}
          {property.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative h-20 w-28 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-amber-500 scale-[0.98]' : 'border-slate-900 opacity-60'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Details & Specs Section */}
          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 space-y-6">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-[9px] uppercase tracking-wider rounded">
                  For {property.purpose}
                </span>
                <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[9px] uppercase tracking-wider rounded">
                  {property.type}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{property.title}</h2>
              <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>{property.location}</span>
              </div>
            </div>

            {/* Quick Specs grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-y border-slate-900 py-6">
              {property.bhk && (
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Configuration</span>
                  <span className="text-sm font-semibold text-white flex items-center gap-1.5">
                    <Home className="h-4 w-4 text-amber-500" />
                    {property.bhk} BHK Floor
                  </span>
                </div>
              )}
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Super Area</span>
                <span className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <Maximize className="h-4 w-4 text-cyan-400" />
                  {property.area}
                </span>
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Legal Status</span>
                <span className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-amber-500" />
                  Registry Property
                </span>
              </div>
            </div>

            {/* Written Description */}
            <div className="space-y-3">
              <h4 className="text-sm font-mono uppercase tracking-widest text-slate-300">Property Overview</h4>
              <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">{property.description}</p>
            </div>

            {/* Full Features list */}
            <div className="space-y-4 pt-4 border-t border-slate-900">
              <h4 className="text-sm font-mono uppercase tracking-widest text-slate-300">Premium Specifications</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feat, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-slate-300 text-xs">
                    <CheckCircle className="h-4.5 w-4.5 text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Dynamic Action Sidepane */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-900 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[40px]" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[40px]" />

            <span className="font-mono text-[9px] tracking-widest text-cyan-400 uppercase">Interactive Visit Booking</span>
            <h3 className="text-lg font-semibold text-white mt-1 mb-4">Interested in visiting?</h3>

            <div className="space-y-4">
              
              <button
                onClick={() => onEnquire(property)}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs font-mono uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20"
              >
                Schedule Site Visit
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-800"></div>
                <span className="flex-shrink mx-3 text-slate-500 text-[9px] uppercase font-mono tracking-widest">or instant connection</span>
                <div className="flex-grow border-t border-slate-800"></div>
              </div>

              <a
                href={`https://wa.me/919716529111?text=${waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-xs font-mono uppercase tracking-widest transition-all text-center block shadow-lg shadow-emerald-600/10"
              >
                <div className="flex items-center justify-center gap-2">
                  <MessageSquare className="h-4 w-4 fill-white" />
                  Chat on WhatsApp
                </div>
              </a>

            </div>

            <div className="border-t border-slate-900 mt-6 pt-6 space-y-4">
              <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Consulting Agent</span>
              
              <div className="flex items-center gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-900">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black text-sm select-none">
                  AS
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Ankit Sethi</h4>
                  <p className="text-[10px] font-mono text-slate-500 uppercase mt-0.5">Senior Advisor</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 text-xs">
                <a 
                  href="tel:9716529111" 
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-850 px-3.5 py-2.5 rounded-lg border border-slate-850 text-slate-300 transition-all cursor-pointer"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-500" />
                  <span>Call: 9716529111</span>
                </a>
                <a 
                  href="tel:9310559691" 
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-850 px-3.5 py-2.5 rounded-lg border border-slate-850 text-slate-300 transition-all cursor-pointer"
                >
                  <Phone className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Office: 9310559691</span>
                </a>
              </div>

            </div>

          </div>

          {/* Quick Notice Card */}
          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-5 text-xs text-slate-400 space-y-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 font-semibold">Important Note</span>
            <p className="leading-relaxed">
              All listed builder floors and plots come with authorized registration approvals. Assistance for immediate bank home loans is provided in-house.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
