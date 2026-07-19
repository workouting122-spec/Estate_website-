import { useState, FormEvent } from 'react';
import { X, Send, CheckCircle, Phone, MessageSquare } from 'lucide-react';
import { EnquiryInput } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetPropertyTitle?: string;
}

export default function EnquiryModal({ isOpen, onClose, presetPropertyTitle }: EnquiryModalProps) {
  const [formData, setFormData] = useState<EnquiryInput>({
    name: '',
    phone: '',
    email: '',
    message: presetPropertyTitle 
      ? `Hi, I am interested in your property: "${presetPropertyTitle}". Please share more details and schedule a site visit.` 
      : 'Hi, I would like to schedule a site visit / get more information about your real estate services.',
    propertyTitle: presetPropertyTitle || ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending enquiry - direct integration without heavy backend as requested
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
      propertyTitle: ''
    });
    setIsSuccess(false);
    onClose();
  };

  // Pre-generate WhatsApp link for immediate submission alternative
  const whatsappText = encodeURIComponent(
    `Hello Kartar Real Estate,\nMy Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n${formData.propertyTitle ? `Interested in: ${formData.propertyTitle}\n` : ''}Message: ${formData.message}`
  );
  const whatsappUrl = `https://wa.me/919716529111?text=${whatsappText}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-cyan-500/10 bg-slate-900/95 p-6 shadow-2xl md:p-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Neon accent borders */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {!isSuccess ? (
          <>
            <div className="mb-6">
              <span className="font-mono text-[10px] tracking-widest text-cyan-400 uppercase">Interactive Booking</span>
              <h3 className="text-xl font-semibold text-white tracking-tight mt-1">
                {presetPropertyTitle ? 'Inquire About Property' : 'Book a VIP Site Visit'}
              </h3>
              {presetPropertyTitle && (
                <p className="text-sm text-amber-500 font-medium mt-1 truncate">
                  {presetPropertyTitle}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">Your Full Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">Phone Number *</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="e.g. rahul@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">Your Message *</label>
                <textarea 
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3.5 py-2 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 text-slate-950 font-medium py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/10 active:scale-[0.99]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-slate-950/30 border-t-slate-950 animate-spin" />
                      Processing Request...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Enquiry via Email
                    </>
                  )}
                </button>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-800"></div>
                  <span className="flex-shrink mx-4 text-slate-500 text-[10px] uppercase font-mono tracking-widest">or instant reply</span>
                  <div className="flex-grow border-t border-slate-800"></div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-all text-center shadow-lg shadow-emerald-600/10 active:scale-[0.99]"
                >
                  <MessageSquare className="h-4 w-4 fill-white" />
                  Connect via WhatsApp Now
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/15 border border-cyan-400/20 mb-4 animate-bounce">
              <CheckCircle className="h-8 w-8 text-cyan-400" />
            </div>
            <h3 className="text-lg font-semibold text-white tracking-tight">Enquiry Received Successfully!</h3>
            <p className="text-sm text-slate-400 mt-2 max-w-sm mx-auto">
              Thank you, <strong className="text-slate-200">{formData.name}</strong>. Ankit Sethi or our team will reach out to you at <strong className="text-amber-500">{formData.phone}</strong> shortly to discuss your real estate interest.
            </p>
            <button
              onClick={resetForm}
              className="mt-6 px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
