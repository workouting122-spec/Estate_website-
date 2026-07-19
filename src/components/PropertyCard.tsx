import { Home, MapPin, Maximize, Phone, Mail } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  onEnquire: (property: Property) => void;
  key?: string;
}

export default function PropertyCard({ property, onSelect, onEnquire }: PropertyCardProps) {
  const isRent = property.purpose === 'Rent';

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-950/60 transition-all duration-300 hover:border-amber-500/30 hover:shadow-[0_0_20px_rgba(201,162,39,0.04)] flex flex-col h-full">
      
      {/* Top Banner with Image */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-900">
        
        {/* Purpose Tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1.5 rounded-lg text-[9px] font-mono uppercase tracking-wider font-bold ${
            isRent 
              ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/10' 
              : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10'
          }`}>
            For {property.purpose}
          </span>
        </div>

        {/* Category Tag */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-2.5 py-1 bg-black/75 backdrop-blur-md rounded-lg text-[9px] font-mono text-slate-300 uppercase tracking-wider">
            {property.type}
          </span>
        </div>

        {/* Property Image with Hover Zoom */}
        <img 
          src={property.images[0]} 
          alt={property.title} 
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Bottom subtle dark shade overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
        
        {/* Absolute Price marker */}
        <div className="absolute bottom-4 left-4">
          <span className="text-xl font-black text-white tracking-tight">
            {property.price}
          </span>
        </div>
      </div>

      {/* Card Details Content */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          {/* Title */}
          <h4 
            onClick={() => onSelect(property)}
            className="text-base font-semibold text-white tracking-tight leading-snug group-hover:text-amber-500 transition-colors cursor-pointer line-clamp-1"
          >
            {property.title}
          </h4>

          {/* Location details */}
          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
        </div>

        {/* Spec Row (BHK / SqFt) */}
        <div className="grid grid-cols-2 gap-2 bg-slate-900/40 p-2.5 rounded-xl border border-slate-900">
          {property.bhk && (
            <div className="flex items-center gap-1.5 justify-center">
              <Home className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-mono text-slate-300 font-medium">{property.bhk} BHK Floor</span>
            </div>
          )}
          <div className={`flex items-center gap-1.5 justify-center ${!property.bhk ? 'col-span-2' : ''}`}>
            <Maximize className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-xs font-mono text-slate-300 font-medium">{property.area}</span>
          </div>
        </div>

        {/* Feature Tags (First 3) */}
        <div className="flex flex-wrap gap-1.5">
          {property.features.slice(0, 3).map((feat, index) => (
            <span 
              key={index} 
              className="text-[10px] font-mono bg-slate-900/60 text-slate-400 px-2 py-0.5 rounded-md border border-slate-900"
            >
              {feat}
            </span>
          ))}
        </div>

        {/* Action Button Strip */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-900">
          <button
            onClick={() => onSelect(property)}
            className="w-full bg-slate-900 hover:bg-slate-850 text-white hover:text-amber-500 py-2.5 rounded-lg text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer text-center"
          >
            View Details
          </button>
          
          <button
            onClick={() => onEnquire(property)}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 py-2.5 rounded-lg text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer text-center"
          >
            Enquire Now
          </button>
        </div>

      </div>

    </div>
  );
}
