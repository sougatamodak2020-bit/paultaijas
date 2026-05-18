import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Search, User, ChevronDown } from 'lucide-react';
import { useCart } from '@/store/useCart';
import { useUIStore } from '@/store/useUIStore';
import Logo from '@/components/ui/Logo';

const METAL_LINKS = [
  { label: 'Stainless Steel', slug: 'stainless-steel' },
  { label: 'Heritage Brass',  slug: 'brass'           },
  { label: 'Pure Copper',     slug: 'copper'          },
  { label: 'Kansa',           slug: 'kansa'           },
];

const COLLECTION_LINKS = [
  { label: 'Puja Essentials', slug: 'brass' },
  { label: 'Cookware',        slug: 'stainless-steel' },
  { label: 'Dinnerware',      slug: 'kansa' },
  { label: 'Drinkware',       slug: 'copper' },
  { label: 'Serveware',       slug: 'brass' },
  { label: 'Home Decor',      slug: 'brass' },
  { label: 'Lamps & Diyas',   slug: 'brass' },
  { label: 'Gifting',         slug: 'brass' },
  { label: 'Barware',         slug: 'copper' },
  { label: 'Storage',         slug: 'stainless-steel' },
];

function NavDropdown({
  label, open, onOpen, onClose, children, wide = false,
}: {
  label: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const enter = () => {
    if (timer.current) clearTimeout(timer.current);
    onOpen();
  };
  const leave = () => {
    timer.current = setTimeout(onClose, 120);
  };

  return (
    <div
      className="relative group"
      onMouseEnter={enter}
      onMouseLeave={leave}
    >
      <button
        className={`flex items-center gap-1.5 font-display text-[10px] uppercase tracking-[0.4em] font-bold transition-colors py-4 ${
          open ? 'text-tamra-600' : 'text-kansa-900 hover:text-tamra-600'
        }`}
      >
        {label}
        <ChevronDown size={12} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 ${wide ? 'min-w-[480px]' : 'min-w-[240px]'}`}
          >
            <div className="bg-kansa-50/95 backdrop-blur-3xl border border-rajat-200 p-8 shadow-2xl">
              <div className="mb-6 pb-4 border-b border-rajat-200">
                 <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-peetal-600 font-bold">Quick List</span>
              </div>
              <div className={wide ? 'grid grid-cols-2 gap-x-8 gap-y-4' : 'flex flex-col gap-4'}>
                {children}
              </div>
              <div className="mt-8 pt-6 border-t border-rajat-200">
                 <a href="#selection" className="text-[9px] uppercase tracking-widest font-bold text-tamra-600 hover:text-kansa-900 transition-colors flex items-center gap-2">
                    See All Items →
                 </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar({ onCartOpen, onCategorySelect, onHomeSelect, onProfileSelect, onShopSelect, onContactSelect }: { onCartOpen: () => void, onCategorySelect: (slug: string) => void, onHomeSelect: () => void, onProfileSelect: () => void, onShopSelect: () => void, onContactSelect: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'metals' | 'collections' | null>(null);
  const { mobileMenuOpen, toggleMobileMenu, toggleSearch } = useUIStore();
  
  const items = useCart((state) => state.items);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleLinkClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    onCategorySelect(slug);
    setOpenDropdown(null);
    if (mobileMenuOpen) toggleMobileMenu();
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onHomeSelect();
    setOpenDropdown(null);
    if (mobileMenuOpen) toggleMobileMenu();
  };

  const handleShopClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onShopSelect();
    setOpenDropdown(null);
    if (mobileMenuOpen) toggleMobileMenu();
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onContactSelect();
    setOpenDropdown(null);
    if (mobileMenuOpen) toggleMobileMenu();
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-700 h-24 flex items-center px-6 md:px-12 lg:px-24 ${
        isScrolled ? 'bg-kansa-50/90 backdrop-blur-3xl border-b border-rajat-200' : 'bg-transparent'
      }`}
    >
      <div className="flex-1 flex items-center gap-4 lg:gap-12">
        {/* Logo and Desktop Nav */}
        <div className="flex items-center gap-3 lg:gap-6">
          <a href="/" onClick={handleHomeClick} className="flex-shrink-0 group">
             <Logo className="w-8 h-8 lg:w-10 lg:h-10 transition-transform duration-500 group-hover:rotate-12" />
          </a>
          
          <div className="hidden lg:flex items-center gap-10">
          <a 
            href="/" 
            onClick={handleHomeClick}
            className="font-display text-[10px] uppercase tracking-[0.4em] font-bold text-kansa-900 hover:text-tamra-600 transition-colors"
          >
            Home
          </a>
          <a 
            href="/shop" 
            onClick={handleShopClick}
            className="font-display text-[10px] uppercase tracking-[0.4em] font-bold text-kansa-900 hover:text-tamra-600 transition-colors"
          >
            All Products
          </a>
          <a 
            href="/bespoke" 
            onClick={handleContactClick}
            className="font-display text-[10px] uppercase tracking-[0.4em] font-bold text-kansa-900 hover:text-tamra-600 transition-colors"
          >
            Bespoke
          </a>
          <NavDropdown
            label="Shop by Metal"
            open={openDropdown === 'metals'}
            onOpen={() => setOpenDropdown('metals')}
            onClose={() => setOpenDropdown(null)}
          >
            {METAL_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={`#${link.slug}`} 
                onClick={(e) => handleLinkClick(e, link.slug)}
                className="group flex items-center gap-3 font-display text-[11px] uppercase tracking-widest font-medium text-kansa-900/60 hover:text-kansa-900 transition-all"
              >
                <span className="w-1.5 h-1.5 bg-tamra-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                {link.label}
              </a>
            ))}
          </NavDropdown>

          <NavDropdown
            label="Categories"
            open={openDropdown === 'collections'}
            onOpen={() => setOpenDropdown('collections')}
            onClose={() => setOpenDropdown(null)}
            wide
          >
            {COLLECTION_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={`#${link.slug}`} 
                onClick={(e) => handleLinkClick(e, link.slug)}
                className="group flex items-center gap-3 font-display text-[11px] uppercase tracking-widest font-medium text-kansa-900/60 hover:text-kansa-900 transition-all"
              >
                <span className="w-1.5 h-1.5 bg-peetal-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                {link.label}
              </a>
            ))}
          </NavDropdown>
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <button onClick={toggleMobileMenu} className="lg:hidden text-kansa-900 p-2">
           <Menu size={24} />
        </button>
      </div>

      <div className="flex-shrink-0 absolute left-1/2 -translate-x-1/2 pointer-events-none lg:pointer-events-auto">
        <a href="/" onClick={handleHomeClick} className="font-display font-black text-[1.4rem] md:text-[2.2rem] tracking-tighter text-kansa-900 group block leading-none">
          PAUL<span className="text-tamra-600 italic">TAIJAS.</span>
          <div className="h-px w-full bg-kansa-900 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
        </a>
      </div>

      <div className="flex-1 flex items-center justify-end gap-4 md:gap-10">
        <div className="hidden md:flex items-center gap-8">
           <button 
             onClick={toggleSearch}
             className="text-kansa-900 hover:text-tamra-600 transition-colors"
           >
              <Search size={18} />
           </button>
           <button 
             onClick={onProfileSelect}
             className="text-kansa-900 hover:text-tamra-600 transition-colors"
           >
              <User size={18} />
           </button>
        </div>

        <button 
          onClick={onCartOpen}
          className="group relative flex items-center gap-2 md:gap-3"
        >
          <div className="flex flex-col items-end hidden sm:flex">
             <span className="font-mono text-[8px] uppercase tracking-[0.2em] font-bold text-kansa-900">Your Cart</span>
             <span className="font-mono text-[10px] text-tamra-600 font-bold">{itemCount} ITEMS</span>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-rajat-200 flex items-center justify-center group-hover:bg-kansa-900 group-hover:text-white transition-all duration-500">
             <ShoppingBag size={16} className="md:size-[18px]" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[2000] bg-kansa-50 px-6 md:px-12 py-12 lg:hidden flex flex-col"
          >
             <div className="flex justify-between items-center mb-10 md:mb-16">
                <div className="flex items-center gap-4">
                  <Logo className="w-8 h-8" />
                  <span className="font-display text-xl md:text-2xl font-black tracking-tighter uppercase">PAUL TAIJAS.</span>
                </div>
                <button onClick={toggleMobileMenu} className="p-2 text-kansa-900"><X size={24} /></button>
             </div>

             <div className="flex-1 space-y-10 md:space-y-12 overflow-y-auto no-scrollbar">
                <div className="space-y-4 md:space-y-6 text-kansa-900">
                   <a href="/" onClick={handleHomeClick} className="block font-display text-3xl md:text-4xl font-bold tracking-tight hover:text-tamra-600 transition-colors">Home</a>
                   <a href="/shop" onClick={handleShopClick} className="block font-display text-3xl md:text-4xl font-bold tracking-tight hover:text-tamra-600 transition-colors">All Products</a>
                   <a href="/bespoke" onClick={handleContactClick} className="block font-display text-3xl md:text-4xl font-bold tracking-tight hover:text-tamra-600 transition-colors">Bespoke Orders</a>
                   <button 
                     onClick={() => { onProfileSelect(); toggleMobileMenu(); }} 
                     className="block text-left font-display text-3xl md:text-4xl font-bold tracking-tight hover:text-tamra-600 transition-colors"
                   >
                     My Profile
                   </button>
                   <p className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-30 pt-4">By Metal</p>
                   {METAL_LINKS.map(l => (
                     <a key={l.label} href={`#${l.slug}`} onClick={(e) => handleLinkClick(e, l.slug)} className="block font-display text-3xl md:text-4xl font-bold tracking-tight hover:text-tamra-600 transition-colors text-kansa-900/80">{l.label}</a>
                   ))}
                </div>
                <div className="space-y-6 pt-10 md:pt-12 border-t border-rajat-200">
                   <p className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-30">Collections</p>
                   <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                      {COLLECTION_LINKS.slice(0, 8).map(l => (
                        <a key={l.label} href={`#${l.slug}`} onClick={(e) => handleLinkClick(e, l.slug)} className="block font-display text-base md:text-lg font-medium opacity-60 hover:opacity-100 transition-opacity">{l.label}</a>
                      ))}
                   </div>
                </div>
             </div>

             <div className="mt-auto pt-12 border-t border-rajat-200">
                <button onClick={onCartOpen} className="w-full py-5 bg-kansa-900 text-kansa-50 font-display font-medium uppercase tracking-[0.2em]">Buy Now</button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
