import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Phone, ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useState, useRef } from 'react';
import Footer from '@/components/Footer';

// Reuse aurora background logic or similar high-end background
export default function ContactView() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-ink" ref={containerRef}>
      {/* ── HERO ── */}
      <section className="relative pt-24 md:pt-40 pb-16 md:pb-24 px-6 md:px-[clamp(1.5rem,6vw,6rem)] overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 text-gold text-[10px] uppercase tracking-[0.4em] mb-8">
            <div className="w-10 h-[1px] bg-gold" />
            <span>Bespoke & Custom</span>
          </div>
          
          <h1 className="font-display font-bold text-[clamp(1.8rem,8vw,8rem)] text-cream leading-[1.05] md:leading-[0.9] tracking-tighter mb-8 md:mb-12">
            Forged for<br />
            <span className="text-transparent border-t-2 border-gold [-webkit-text-stroke:1.5px_var(--gold)]">Your Needs.</span>
          </h1>

          <p className="max-w-xl text-muted text-lg leading-relaxed font-body font-medium">
            Looking for something unique? We create custom collections, 
            personalized gift sets, and bespoke metal designs for homes, 
            hotels, and special occasions.
          </p>
        </div>
      </section>

      {/* ── CONTACT GRID ── */}
      <section className="bg-cream py-16 md:py-24 px-6 md:px-[clamp(1.5rem,6vw,6rem)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          
          {/* Left: Info */}
          <div className="space-y-12 md:space-y-16">
            <div className="space-y-6">
              <h2 className="font-display font-bold text-4xl text-ink uppercase tracking-tight">Visit Our Workshop</h2>
              <p className="text-muted text-lg font-medium">Located in the heart of West Bengal's metal-casting heritage.</p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <MapPin size={20} />, title: 'The Bengal Forge', text: 'Artisan Row, Bankura District,\nWest Bengal, India - 722101' },
                { icon: <Mail size={20} />, title: 'Digital Inquiries', text: 'heritage@paultaijas.com\nbespoke@paultaijas.com' },
                { icon: <Phone size={20} />, title: 'Direct Line', text: '+91 98300 XXXXX\nMon - Sat, 10am - 6pm IST' },
              ].map((item) => (
                <div key={item.title} className="flex gap-6 items-start group">
                  <div className="w-12 h-12 bg-white border border-border flex items-center justify-center text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-ink mb-2">{item.title}</h4>
                    <p className="text-muted text-sm leading-relaxed whitespace-pre-line font-medium">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social / Extra */}
            <div className="pt-12 border-t border-border flex gap-12">
               <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-muted mb-4">Follow Our Process</h4>
                  <div className="flex gap-6 text-ink font-bold text-xs uppercase tracking-widest">
                     <a href="#" className="hover:text-gold transition-colors underline decoration-gold/30 underline-offset-4">Instagram</a>
                     <a href="#" className="hover:text-gold transition-colors underline decoration-gold/30 underline-offset-4">Vimeo</a>
                  </div>
               </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-ink p-8 md:p-12 border border-gold/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
               <MessageSquare size={120} className="text-gold" />
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-10 space-y-10"
                >
                   <div className="space-y-2">
                      <h3 className="font-display font-bold text-2xl text-cream uppercase tracking-tight">The Inquiry Form</h3>
                      <p className="text-muted text-xs font-bold uppercase tracking-widest">Tell us your vision</p>
                   </div>

                   <form className="space-y-8" onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gold/60">Full Name</label>
                            <input 
                               required
                               type="text" 
                               placeholder="John Doe"
                               className="w-full bg-transparent border-b border-gold/20 py-3 text-cream placeholder:text-muted/20 outline-none focus:border-gold transition-colors font-medium"
                            />
                         </div>
                         <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gold/60">Email Address</label>
                            <input 
                               required
                               type="email" 
                               placeholder="john@example.com"
                               className="w-full bg-transparent border-b border-gold/20 py-3 text-cream placeholder:text-muted/20 outline-none focus:border-gold transition-colors font-medium"
                            />
                         </div>
                      </div>

                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gold/60">Interest</label>
                         <select className="w-full bg-transparent border-b border-gold/20 py-3 text-cream outline-none focus:border-gold transition-colors font-medium appearance-none cursor-pointer">
                            <option className="bg-ink">Bespoke Collection</option>
                            <option className="bg-ink">Corporate Gifting</option>
                            <option className="bg-ink">Custom Home Decor</option>
                            <option className="bg-ink">Heritage Restoration</option>
                         </select>
                      </div>

                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gold/60">Message</label>
                         <textarea 
                            required
                            rows={4}
                            placeholder="Describe your bespoke requirement..."
                            className="w-full bg-transparent border-b border-gold/20 py-3 text-cream placeholder:text-muted/20 outline-none focus:border-gold transition-colors font-medium resize-none"
                         />
                      </div>

                      <button className="group relative w-full bg-gold text-ink h-16 flex items-center justify-center gap-4 transition-all hover:bg-cream hover:shadow-[8px_8px_0_0_var(--gold)] hover:-translate-x-1 hover:-translate-y-1">
                         <span className="font-display font-black uppercase tracking-[0.3em] text-[10px]">Send Inquiry</span>
                         <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                   </form>
                   
                   <p className="text-[9px] text-center font-bold uppercase tracking-[0.2em] text-muted/30 italic">
                      * All bespoke orders require an initial consultation
                   </p>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20 relative z-10"
                >
                   <CheckCircle2 size={64} className="text-gold mb-8" />
                   <h3 className="font-display font-bold text-3xl text-cream uppercase tracking-tight mb-4">Vision Received</h3>
                   <p className="text-muted text-sm font-medium max-w-xs leading-relaxed">
                      Your inquiry has been logged in our forge. An artisan consultant will reach out shortly.
                   </p>
                   <div className="w-12 h-px bg-gold/30 mt-12 mb-8" />
                   <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gold/60 italic">Heritage Awaits.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
