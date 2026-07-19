import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, Filter, RefreshCw } from 'lucide-react';
import { Property } from '../types';
import PropertyCard from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onEnquireProperty: (property: Property) => void;
}

export default function PropertyGrid({ properties, onSelectProperty, onEnquireProperty }: PropertyGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedBHK, setSelectedBHK] = useState<number | null>(null);
  const [selectedPurpose, setSelectedPurpose] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('default');

  const propertyTypes = ['All', 'Residential', 'Commercial', 'Plot'];
  const bhkChips = [1, 2, 3, 4];
  const purposes = ['All', 'Buy', 'Rent'];

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    // Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query) ||
          p.features.some((f) => f.toLowerCase().includes(query))
      );
    }

    // Property Type
    if (selectedType !== 'All') {
      result = result.filter((p) => p.type === selectedType);
    }

    // BHK Chips
    if (selectedBHK !== null) {
      result = result.filter((p) => p.bhk === selectedBHK);
    }

    // Purpose Filter
    if (selectedPurpose !== 'All') {
      result = result.filter((p) => p.purpose === selectedPurpose);
    }

    // Sort By Price
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.priceValue - a.priceValue);
    }

    return result;
  }, [properties, searchQuery, selectedType, selectedBHK, selectedPurpose, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedType('All');
    setSelectedBHK(null);
    setSelectedPurpose('All');
    setSortBy('default');
  };

  return (
    <div className="space-y-8">
      
      {/* Interactive Control Console */}
      <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 shadow-xl space-y-6">
        
        {/* Row 1: Search & Sort */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          <div className="md:col-span-8 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by location, building specs, key amenities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
            />
          </div>

          <div className="md:col-span-4 relative">
            <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="default">Default Sorting</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* Row 2: Filtering Panels */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-slate-900">
          
          {/* Category Filters */}
          <div className="space-y-2">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Category</span>
            <div className="flex flex-wrap gap-1.5">
              {propertyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    selectedType === type
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'bg-slate-900/50 text-slate-400 hover:text-white border border-slate-900 hover:border-slate-800'
                  }`}
                >
                  {type === 'All' ? 'All categories' : type === 'Plot' ? 'Plots for Sale' : `${type} Properties`}
                </button>
              ))}
            </div>
          </div>

          {/* BHK Chip Filters */}
          {selectedType === 'Residential' || selectedType === 'All' ? (
            <div className="space-y-2">
              <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Unit Size</span>
              <div className="flex gap-1.5">
                {bhkChips.map((bhk) => (
                  <button
                    key={bhk}
                    onClick={() => setSelectedBHK(selectedBHK === bhk ? null : bhk)}
                    className={`h-8 w-12 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center justify-center border ${
                      selectedBHK === bhk
                        ? 'bg-cyan-400 border-cyan-400 text-slate-950'
                        : 'bg-slate-900/50 border-slate-900 text-slate-400 hover:text-white hover:border-slate-850'
                    }`}
                  >
                    {bhk} BHK
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Buy vs Rent Toggles */}
          <div className="space-y-2">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Listing Type</span>
            <div className="flex bg-slate-900/50 p-1 rounded-lg border border-slate-900 w-fit">
              {purposes.map((purpose) => (
                <button
                  key={purpose}
                  onClick={() => setSelectedPurpose(purpose)}
                  className={`px-3 py-1 rounded-md text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    selectedPurpose === purpose
                      ? 'bg-slate-800 text-white font-semibold'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {purpose === 'All' ? 'Buy or Rent' : `For ${purpose}`}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Filters */}
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-amber-500 transition-colors uppercase cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>

        </div>

      </div>

      {/* Grid Display */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <div key={property.id} className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <PropertyCard
                property={property}
                onSelect={onSelectProperty}
                onEnquire={onEnquireProperty}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-950/20 border border-slate-900 rounded-2xl">
          <Filter className="h-10 w-10 text-slate-600 mx-auto mb-3" />
          <h4 className="text-base font-semibold text-white">No Matching Properties</h4>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Try resetting your active filters or expanding your search queries to see more available spaces in West Delhi.
          </p>
          <button
            onClick={handleReset}
            className="mt-4 px-4 py-2 bg-slate-900 hover:bg-slate-850 text-amber-500 hover:text-white border border-slate-800 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
          >
            Show All Listings
          </button>
        </div>
      )}

    </div>
  );
}
