import { useState } from 'react';
import { Home, TrendingUp, Sparkles, ShieldCheck, Phone, MapPin, MessageSquare, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PropertyCard from './components/PropertyCard';
import PropertyGrid from './components/PropertyGrid';
import PropertyDetailView from './components/PropertyDetailView';
import ServicesView from './components/ServicesView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import TestimonialSection from './components/TestimonialSection';
import EnquiryModal from './components/EnquiryModal';
import Mascot3D from './components/Mascot3D';
import Footer from './components/Footer';

import { propertiesData, servicesData, uspsData } from './data';
import { Property } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState<boolean>(false);
  const [enquiryPresetTitle, setEnquiryPresetTitle] = useState<string>('');

  // Filtering state for Home category shortcut clicking
  const [homeCategoryFilter, setHomeCategoryFilter] = useState<string>('All');
  const [homeBhkFilter, setHomeBhkFilter] = useState<number | null>(null);

  const handleOpenEnquiry = (propertyTitle?: string) => {
    setEnquiryPresetTitle(propertyTitle || '');
    setIsEnquiryOpen(true);
  };

  const handleSelectProperty = (property: Property) => {
    setSelectedProperty(property);
    setActiveTab('property-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryShortcut = (category: string) => {
    setActiveTab('properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredProperties = propertiesData.filter(p => p.isFeatured);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-white">
      
      {/* Navbar Section */}
      <Navbar 
        activeTab={activeTab === 'property-detail' ? 'properties' : activeTab} 
        setActiveTab={(tab) => {
          setSelectedProperty(null);
          setActiveTab(tab);
        }} 
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {/* 3D CHARACTER VIEWPORT CONTAINER (PERSISTENT FIXED ROLE)
          Floating on desktop right margin, shrinking to a bottom-right corner widget on smaller viewports */}
      <div 
        className="fixed bottom-6 right-6 w-36 h-48 lg:top-24 lg:bottom-0 lg:right-0 lg:w-[24%] lg:max-w-[380px] lg:min-w-[250px] lg:h-[calc(100vh-96px)] z-30 pointer-events-none animate-fade-in"
      >
        <Mascot3D mode={activeTab} />
      </div>

      {/* Main Page Content Body */}
      <main className="flex-grow">
        
        {/* Layout container shifts width when 3D Mascot is active on desktop to ensure zero overlap */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-[26%] xl:pr-[28%] py-8">
          
          {/* HOME PAGE LAYOUT */}
          {activeTab === 'home' && (
            <div className="space-y-24">
              
              {/* 1. Hero Section */}
              <HeroSection 
                onViewProperties={() => setActiveTab('properties')}
                onTalkAgent={() => handleOpenEnquiry()}
              />

              {/* 2. Services Strip (Section 6: Buy · Sale · Rent · Investment) */}
              <section className="space-y-8 text-left">
                <div className="border-l-2 border-amber-500 pl-4 space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Expertise Core</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Our Core Offerings</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {servicesData.map((srv, idx) => {
                    // Match icons dynamically
                    const icons = [Home, TrendingUp, Sparkles, ShieldCheck];
                    const Icon = icons[idx] || Home;
                    return (
                      <div 
                        key={srv.id}
                        className="bg-slate-950 border border-slate-900 rounded-2xl p-6 hover:border-amber-500/20 transition-all duration-300 relative group text-left"
                      >
                        <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center text-amber-500 mb-4 group-hover:text-cyan-400 transition-colors">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">{srv.title}</h4>
                        <p className="text-slate-400 text-xs leading-relaxed font-light">{srv.description}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 3. Property Categories (Section 6: Residential / Commercial / Plots + BHK Filter chips) */}
              <section className="space-y-8 text-left">
                <div className="border-l-2 border-cyan-400 pl-4 space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Fast Navigation</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Property Categories</h3>
                </div>

                {/* 3 cards: Residential, Commercial, Plots */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { title: 'Residential', count: '12 Vetted floors', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80', tag: ' floors, flats' },
                    { title: 'Commercial', count: '5 Premium retail', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80', tag: ' shops, offices' },
                    { title: 'Plots', count: '8 Registered plots', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80', tag: ' approved layout' }
                  ].map((cat) => (
                    <div 
                      key={cat.title}
                      onClick={() => handleCategoryShortcut(cat.title)}
                      className="group relative h-48 rounded-2xl overflow-hidden border border-slate-900 bg-slate-900 cursor-pointer"
                    >
                      <img src={cat.image} alt={cat.title} className="w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                      
                      <div className="absolute bottom-5 left-5 text-left">
                        <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest block mb-1">{cat.count}</span>
                        <h4 className="text-base font-bold text-white">{cat.title} Properties</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Explore {cat.tag}</p>
                      </div>

                      <div className="absolute top-4 right-4 bg-black/60 p-2 rounded-lg border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="h-4 w-4 text-cyan-400" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* BHK Filter Shortcut Strip */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Size Selector</h4>
                    <p className="text-slate-500 text-[11px]">Filter featured builder floors instantly by number of bedrooms.</p>
                  </div>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((bhk) => (
                      <button
                        key={bhk}
                        onClick={() => {
                          setActiveTab('properties');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-850 hover:border-slate-800 rounded-xl text-xs font-bold font-mono text-slate-300 hover:text-amber-500 transition-all cursor-pointer"
                      >
                        {bhk} BHK Floor
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* 4. Featured Listings (Section 6: 3–6 property cards) */}
              <section className="space-y-8 text-left">
                <div className="flex flex-wrap items-end justify-between gap-4 border-l-2 border-amber-500 pl-4">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Premium collection</span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Featured Listings</h3>
                  </div>
                  <button
                    onClick={() => setActiveTab('properties')}
                    className="text-xs font-mono text-cyan-400 hover:text-amber-500 uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View all properties</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {featuredProperties.slice(0, 3).map((property) => (
                    <PropertyCard 
                      key={property.id} 
                      property={property} 
                      onSelect={handleSelectProperty}
                      onEnquire={(property) => handleOpenEnquiry(property.title)}
                    />
                  ))}
                </div>
              </section>

              {/* 5. Why Kartar Real Estate (Section 6: the 5 USPs as a clean value-prop grid) */}
              <section className="space-y-8 text-left">
                <div className="border-l-2 border-cyan-400 pl-4 space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Verified credentials</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Why Kartar Real Estate</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {uspsData.map((usp, idx) => {
                    return (
                      <div 
                        key={idx}
                        className="bg-slate-950 border border-slate-900 rounded-2xl p-6 hover:border-cyan-500/20 transition-all duration-300 relative text-left space-y-2"
                      >
                        <span className="font-mono text-[9px] text-slate-600 block">VALUE PROP 0{idx + 1}</span>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">{usp.title}</h4>
                        <p className="text-slate-400 text-xs leading-relaxed font-light">{usp.description}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 6. Home Loan Facility (Section 6: banner: Low Interest Rate / Quick Approval / Easy Process) */}
              <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-900 rounded-3xl p-8 relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 space-y-3">
                    <span className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-full font-mono text-[9px] text-amber-500 uppercase">Available Facility</span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Home Loan Assistance</h3>
                    <p className="text-slate-400 text-xs leading-relaxed font-light">
                      We provide in-house liaison for secure home loan processing with all premium banks.
                    </p>
                  </div>

                  <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { title: 'Low Interest Rate', desc: 'Saves your money long-term' },
                      { title: 'Quick Approval', desc: 'Fast track paper verification' },
                      { title: 'Easy Process', desc: 'Doorstep compliance service' }
                    ].map((usp, i) => (
                      <div key={i} className="bg-slate-950 border border-slate-900/60 p-4.5 rounded-xl">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 mb-2" />
                        <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider">{usp.title}</h4>
                        <p className="text-slate-500 text-[10px] leading-snug mt-1">{usp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 7. Testimonial (Section 6: 1 client quote, styled prominently) */}
              <section className="space-y-8 text-left">
                <div className="border-l-2 border-amber-500 pl-4 space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Client satisfaction</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Client Testimonial</h3>
                </div>

                <TestimonialSection />
              </section>

              {/* 8. Contact / CTA band (Section 6: address, both phone numbers, "Book a Viewing" button, embedded map) */}
              <section className="bg-slate-950/60 border border-slate-900 rounded-3xl p-6 md:p-8 space-y-8 text-left relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-5 space-y-6">
                    <span className="font-mono text-[9px] uppercase text-cyan-400 tracking-widest block">Site Coordination</span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Book a Site Viewing</h3>
                    
                    <div className="space-y-3 text-xs text-slate-400">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-cyan-400 shrink-0" />
                        <span>A-55 & 56, Bhagwati Garden, Dwarka Mor, Uttam Nagar, New Delhi – 110059</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                        <span>Office: 9310559691 · Support: 9716529111</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => handleOpenEnquiry()}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-amber-500/10"
                      >
                        Book a Viewing
                      </button>

                      <a
                        href="tel:9716529111"
                        className="bg-slate-900 hover:bg-slate-850 text-white border border-slate-850 px-6 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-widest transition-all cursor-pointer text-center"
                      >
                        Call Ankit Sethi
                      </a>
                    </div>
                  </div>

                  {/* Embedded Google Map Frame */}
                  <div className="lg:col-span-7 h-64 rounded-2xl overflow-hidden border border-slate-900 relative">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.996960810376!2d77.0315802!3d28.6298516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d05051ec72ebf%3A0xe67bc7ed009ec867!2sBhagwati%20Garden%20Dwarka%20Mor!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)" }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Kartar Real Estate Map"
                    />
                  </div>

                </div>
              </section>

            </div>
          )}

          {/* PROPERTIES GRID PAGE */}
          {activeTab === 'properties' && (
            <div className="space-y-8">
              <div className="text-left space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500">Live Collection</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Verified Listings</h2>
                <p className="text-slate-400 text-sm max-w-xl">
                  Explore registry floors, direct-to-builder flats, commercial spaces, and layout-approved plots in West Delhi.
                </p>
              </div>

              <PropertyGrid 
                properties={propertiesData} 
                onSelectProperty={handleSelectProperty}
                onEnquireProperty={(prop) => handleOpenEnquiry(prop.title)}
              />
            </div>
          )}

          {/* PROPERTY DETAIL VIEW */}
          {activeTab === 'property-detail' && selectedProperty && (
            <PropertyDetailView 
              property={selectedProperty} 
              onBack={() => setActiveTab('properties')}
              onEnquire={(prop) => handleOpenEnquiry(prop.title)}
            />
          )}

          {/* SERVICES FULL DETAILS PAGE */}
          {activeTab === 'services' && (
            <ServicesView onOpenEnquiry={() => handleOpenEnquiry()} />
          )}

          {/* ABOUT US STORY PAGE */}
          {activeTab === 'about' && (
            <AboutView />
          )}

          {/* CONTACT INFO PAGE */}
          {activeTab === 'contact' && (
            <ContactView />
          )}

        </div>

      </main>

      {/* Footer Section */}
      <Footer 
        onNav={(tab) => {
          setSelectedProperty(null);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {/* Global Interactive Enquiry Modal */}
      <EnquiryModal 
        isOpen={isEnquiryOpen} 
        onClose={() => setIsEnquiryOpen(false)}
        presetPropertyTitle={enquiryPresetTitle}
      />

    </div>
  );
}
