import Logo from './ui/Logo';

export default function Footer({ onProfileSelect }: { onProfileSelect?: () => void }) {
  return (
    <footer className="bg-kansa-900 text-kansa-50 py-16 md:py-24 px-6 md:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 lg:gap-24">
        <div className="col-span-1 md:col-span-2 space-y-8 md:space-y-10">
          <div className="flex items-center gap-4">
             <Logo className="w-10 h-10 md:w-12 md:h-12" color="#F9F5F1" />
             <h2 className="font-display text-3xl md:text-4xl font-black tracking-tighter uppercase">PAUL TAIJAS.</h2>
          </div>
          <p className="max-w-md text-kansa-100/60 leading-relaxed font-sans text-lg">
            Preserving the ancient craft of metal smithing for the modern home. 
            Every piece is handcrafted with devotion by master artisans.
          </p>
            <div className="flex gap-4 md:gap-6 mt-4 md:mt-0">
               <button onClick={onProfileSelect} className="w-full sm:w-auto px-8 py-3 bg-white/5 border border-white/10 hover:bg-white hover:text-ink transition-all text-[10px] font-black uppercase tracking-widest text-center">
                 Sign In / Account
               </button>
            </div>
          </div>
          
          <div className="pt-2">
            <h4 className="font-display opacity-40 font-bold uppercase tracking-[0.4em] text-[10px] mb-6 md:mb-8">Selected Works</h4>
            <ul className="space-y-3 md:space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-tamra-400 transition-all">Heritage Brass</a></li>
              <li><a href="#" className="hover:text-tamra-400 transition-all">Stellar Steel</a></li>
              <li><a href="#" className="hover:text-tamra-400 transition-all">Sacred Kansa</a></li>
              <li><a href="#" className="hover:text-tamra-400 transition-all">New Arrivals</a></li>
            </ul>
          </div>

          <div className="pt-2">
            <h4 className="font-display opacity-40 font-bold uppercase tracking-[0.4em] text-[10px] mb-6 md:mb-8">The Studio</h4>
            <ul className="space-y-3 md:space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-tamra-400 transition-all">Our Story</a></li>
              <li><a href="#" className="hover:text-tamra-400 transition-all">Artisans</a></li>
              <li><a href="#" className="hover:text-tamra-400 transition-all">Bespoke Orders</a></li>
              <li><a href="#" className="hover:text-tamra-400 transition-all">Legal & Privacy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 md:mt-24 pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 text-[10px] uppercase tracking-[0.3em] font-black">
        <p>&copy; 2026 PaulTaijas. Hand-forged Heritage.</p>
        <div className="flex gap-12">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Pinterest</a>
          <a href="#" className="hover:text-white transition-colors">Vimeo</a>
        </div>
      </div>
    </footer>
  );
}
