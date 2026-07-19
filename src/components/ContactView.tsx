import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle, Clock } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    interest: 'General Inquiry'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      interest: 'General Inquiry'
    });
    setIsSuccess(false);
  };

  const whatsappMsg = encodeURIComponent(
    `Hello Kartar Real Estate,\nMy Name: ${formData.name}\nPhone: ${formData.phone}\nInterest: ${formData.interest}\nMessage: ${formData.message}`
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      
      {/* Header title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="font-mono text-[10px] tracking-widest text-amber-500 uppercase">Connect with Us</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Contact Our Office</h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Reach out directly to schedule immediate site visits, seek financial home loan guidance, or discuss properties.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Information Pane */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 md:p-8 space-y-8 text-left">
            
            <div className="space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400">Headquarters</span>
              <h3 className="text-lg font-bold text-white tracking-tight">Kartar Real Estate</h3>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-amber-500 shrink-0">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">Office Address</h4>
                <p className="text-slate-200 text-sm leading-relaxed font-semibold">
                  A-55 & 56, Bhagwati Garden,<br />
                  Dwarka Mor, Uttam Nagar,<br />
                  New Delhi – 110059
                </p>
              </div>
            </div>

            {/* Direct Phone support */}
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-cyan-400 shrink-0">
                <Phone className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1.5 w-full">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">Contact Numbers</h4>
                <div className="grid grid-cols-1 gap-2">
                  <a 
                    href="tel:9310559691"
                    className="flex items-center justify-between bg-slate-950/80 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 px-3 py-2 rounded-xl text-xs text-slate-300 transition-all cursor-pointer"
                  >
                    <span className="font-semibold">Office Hotline:</span>
                    <span className="text-cyan-400 font-mono">9310559691</span>
                  </a>
                  <a 
                    href="tel:9716529111"
                    className="flex items-center justify-between bg-slate-950/80 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 px-3 py-2 rounded-xl text-xs text-slate-300 transition-all cursor-pointer"
                  >
                    <span className="font-semibold">Ankit Sethi (Direct):</span>
                    <span className="text-amber-500 font-mono">9716529111</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-amber-500 shrink-0">
                <Clock className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">Business Hours</h4>
                <p className="text-slate-300 text-xs">
                  Open Everyday: <span className="text-slate-200 font-semibold">10:00 AM – 8:00 PM</span>
                </p>
                <p className="text-slate-500 text-[10px]">
                  * Site visits are scheduled on holidays and weekends.
                </p>
              </div>
            </div>

          </div>

          {/* Social and instant support badge */}
          <div className="bg-gradient-to-r from-emerald-950/20 to-teal-950/20 border border-emerald-900/10 p-6 rounded-2xl flex items-center justify-between gap-4">
            <div className="space-y-1 text-left">
              <h4 className="text-xs font-bold text-white">Need an Instant Response?</h4>
              <p className="text-slate-400 text-[11px]">Chat with our advisory team on WhatsApp for immediate floor plans.</p>
            </div>
            <a
              href="https://wa.me/919716529111"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl transition-all shadow-md shadow-emerald-600/10"
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="h-5 w-5 fill-white" />
            </a>
          </div>

        </div>

        {/* Right Column: Contact Enquiry Form */}
        <div className="lg:col-span-7">
          
          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 md:p-8">
            
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                
                <div className="space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500">Digital Desk</span>
                  <h3 className="text-lg font-bold text-white">Submit General Enquiry</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-amber-500/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-amber-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="e.g. rahul@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-amber-500/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">I am Interested In</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all appearance-none cursor-pointer"
                    >
                      <option value="General Inquiry">General Real Estate Query</option>
                      <option value="Buy Residential">Buy a Builder Floor / Flat</option>
                      <option value="Buy Commercial">Buy a Commercial Shop</option>
                      <option value="Buy Plots">Buy a Registry Plot</option>
                      <option value="Home Loan Assistance">Home Loan Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Your Message *</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Describe your requirements (e.g., area size, budget, number of bedrooms)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-amber-500/50 transition-all resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-grow bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 text-slate-950 font-bold py-3 rounded-xl text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/10"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-slate-950/30 border-t-slate-950 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/919716529111?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl text-xs font-mono uppercase tracking-widest transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 cursor-pointer"
                  >
                    <MessageSquare className="h-4 w-4 fill-white" />
                    WhatsApp Direct
                  </a>
                </div>

              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/15 border border-cyan-400/20">
                  <CheckCircle className="h-8 w-8 text-cyan-400 animate-bounce" />
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">Enquiry Registered!</h3>
                <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong className="text-slate-200">{formData.name}</strong>. Your inquiry about <strong className="text-amber-500">{formData.interest}</strong> has been logged. Ankit Sethi or an office advisor will get in touch with you shortly.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-6 px-6 py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-white text-xs font-mono uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Embedded Google Map Iframe for Dwarka Mor Uttam Nagar */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">Office Location Map</span>
          <span className="text-xs text-amber-500 font-semibold font-mono">Dwarka Mor, Uttam Nagar</span>
        </div>
        
        <div className="h-96 w-full rounded-2xl overflow-hidden border border-slate-900 bg-slate-950 relative">
          
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.996960810376!2d77.0315802!3d28.6298516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d05051ec72ebf%3A0xe67bc7ed009ec867!2sBhagwati%20Garden%20Dwarka%20Mor!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Kartar Real Estate Bhagwati Garden Dwarka Mor"
          />

        </div>
      </div>

    </div>
  );
}
