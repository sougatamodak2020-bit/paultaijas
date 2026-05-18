import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Minus, 
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  Lock,
  ArrowLeft
} from 'lucide-react';
import { Product } from '@/types';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { useCart } from '@/store/useCart';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onHome: () => void;
}

export default function ProductDetailView({ product, onBack, onHome }: ProductDetailViewProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart((state) => state.addItem);

  const images = product.images.length > 0 ? product.images : [{ url: product.image, alt: product.name, is_primary: true }];
  const discount = product.mrp ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
      sku: product.slug,
    });
  };

  return (
    <main className="min-h-screen bg-ink pt-20">
      {/* ── Top Bar ── */}
      <div className="border-b border-gold/10 bg-ink/50 backdrop-blur-md sticky top-0 z-50 px-6 py-4 md:px-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="group flex items-center gap-2 text-gold font-bold text-[10px] uppercase tracking-widest"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              <span>Go Back</span>
            </button>
            <div className="hidden md:block w-[1px] h-4 bg-gold/20" />
            <Breadcrumb items={[
              { label: 'Home', onClick: onHome },
              { label: 'Shop', onClick: onBack },
              { label: product.name }
            ]} />
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-24 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-4 md:space-y-6">
          <div className="aspect-square bg-white overflow-hidden relative group border border-gold/10 touch-pan-y">
             <AnimatePresence mode="wait">
               <motion.img 
                 key={activeImage}
                 src={images[activeImage].url}
                 alt={images[activeImage].alt}
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 1.05 }}
                 transition={{ duration: 0.5 }}
                 drag="x"
                 dragConstraints={{ left: 0, right: 0 }}
                 onDragEnd={(_, info) => {
                   if (info.offset.x > 50) {
                     setActiveImage(p => (p === 0 ? images.length - 1 : p - 1));
                   } else if (info.offset.x < -50) {
                     setActiveImage(p => (p === images.length - 1 ? 0 : p + 1));
                   }
                 }}
                 className="w-full h-full object-contain p-8 mix-blend-multiply cursor-grab active:cursor-grabbing"
               />
             </AnimatePresence>
             
             {images.length > 1 && (
               <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setActiveImage(p => (p === 0 ? images.length - 1 : p - 1))} className="w-10 h-10 bg-ink/80 text-cream flex items-center justify-center hover:bg-gold hover:text-ink"><ChevronLeft size={20} /></button>
                  <button onClick={() => setActiveImage(p => (p === images.length - 1 ? 0 : p + 1))} className="w-10 h-10 bg-ink/80 text-cream flex items-center justify-center hover:bg-gold hover:text-ink"><ChevronRight size={20} /></button>
               </div>
             )}
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar">
             {images.map((img, idx) => (
               <button 
                 key={idx}
                 onClick={() => setActiveImage(idx)}
                 className={`w-20 h-20 flex-shrink-0 border-2 transition-all ${activeImage === idx ? 'border-gold' : 'border-gold/10'} bg-white p-2`}
               >
                  <img src={img.url} className="w-full h-full object-contain mix-blend-multiply" />
               </button>
             ))}
          </div>
        </div>

        {/* Info Panel */}
        <div className="lg:col-span-5 space-y-8 md:space-y-10 lg:sticky lg:top-32">
          <div className="space-y-3 md:space-y-4">
             <button onClick={onBack} className="text-gold text-[10px] font-bold uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">
               {product.category.name}
             </button>
             <h1 className="font-display text-3xl md:text-6xl font-bold text-cream tracking-tighter leading-[1] md:leading-[0.95]">
               {product.name}
             </h1>
             <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-gold">
                   {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < 4 ? 'currentColor' : 'none'} />)}
                </div>
                <span className="text-muted text-[10px] uppercase font-bold tracking-widest">12 Verified Reviews</span>
             </div>
          </div>

          {/* Pricing */}
          <div className="p-8 bg-[#1A0D04] border border-gold/20 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-gold" />
             <div className="flex items-baseline gap-4 mb-2">
                <span className="font-mono text-4xl font-bold text-cream">₹{(product.price / 100).toLocaleString('en-IN')}</span>
                {product.mrp && <span className="font-mono text-lg text-muted line-through">₹{(product.mrp / 100).toLocaleString('en-IN')}</span>}
             </div>
             {discount > 0 && (
               <p className="text-gold text-[10px] font-bold uppercase tracking-widest">You save ₹{((product.mrp! - product.price) / 100).toLocaleString('en-IN')} ({discount}% off)</p>
             )}
             <p className="text-muted text-[10px] uppercase tracking-widest mt-2">All taxes included</p>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-3">
             <div className={`w-2 h-2 rounded-full animate-pulse ${product.stock > 0 ? 'bg-gold' : 'bg-red-500'} shadow-[0_0_8px_rgba(200,146,42,0.5)]`} />
             <span className={`text-[10px] font-bold uppercase tracking-widest ${product.stock > 0 ? 'text-gold' : 'text-red-500'}`}>
                {product.stock > 0 ? 'Ready to Ship' : 'Out of Stock'}
             </span>
          </div>

          <p className="text-muted text-lg font-medium leading-relaxed italic border-l border-gold/20 pl-6">
             {product.short_description || "A mastercrafted vessel forged for a lifetime of service."}
          </p>

          {/* Cart Section */}
          <div className="space-y-6">
             <div className="flex gap-4">
                <div className="flex items-center bg-gold/5 border border-gold/20 h-16 px-6">
                   <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-gold hover:scale-125 transition-transform"><Minus size={16} /></button>
                   <span className="w-12 text-center text-cream font-mono font-bold">{quantity}</span>
                   <button onClick={() => setQuantity(q => q + 1)} className="text-gold hover:scale-125 transition-transform"><Plus size={16} /></button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 bg-gold text-ink h-16 flex items-center justify-center gap-4 font-display font-black uppercase tracking-[0.2em] text-[11px] group transition-all hover:bg-cream hover:shadow-[8px_8px_0_0_var(--gold)] hover:-translate-x-1 hover:-translate-y-1 disabled:opacity-50 disabled:grayscale"
                >
                   <ShoppingBag size={18} />
                   <span>Add to Collection</span>
                </button>
             </div>

             <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Truck size={16} />, text: 'Free Delivery ₹500+' },
                  { icon: <RotateCcw size={16} />, text: '7-Day Easy Returns' },
                  { icon: <Lock size={16} />, text: 'Secure Payments' },
                  { icon: <ShoppingBag size={16} />, text: 'Handcrafted Item' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-gold/[0.03] border border-gold/10 text-muted text-[10px] font-bold uppercase tracking-widest">
                     <span className="text-gold">{item.icon}</span>
                     <span>{item.text}</span>
                  </div>
                ))}
             </div>
          </div>

          {/* Specs */}
          <div className="pt-10 border-t border-gold/10 space-y-6">
             <h3 className="text-gold text-[10px] font-bold uppercase tracking-[0.4em]">Item Details</h3>
             <div className="space-y-3 font-mono text-[11px] uppercase tracking-widest text-muted">
                {Object.entries(product.specs || { Metal: product.category.name, Look: 'Shiny Polished' }).map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-gold/5 pb-2">
                    <span className="opacity-50">{k}</span>
                    <span className="text-cream font-bold">{String(v)}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <section className="bg-[#120A04] py-32 mt-20">
         <div className="max-w-[1440px] mx-auto px-6 md:px-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
               <div className="text-gold text-[10px] font-bold uppercase tracking-[0.4em] flex items-center gap-4">
                  <div className="w-8 h-[1px] bg-gold" />
                  <span>The Story</span>
               </div>
               <h2 className="font-display text-4xl md:text-6xl font-black text-cream tracking-tighter uppercase leading-[0.95]">
                  How it's<br/>Made<br/><span className="text-gold italic">By Hand.</span>
               </h2>
            </div>
            <div className="lg:col-span-8">
               <p className="text-muted text-2xl font-body font-medium leading-relaxed whitespace-pre-line pb-12 border-b border-gold/10 mb-12">
                  {product.description}
               </p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                     <h4 className="text-cream font-display font-bold uppercase tracking-widest flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        Old Ways
                     </h4>
                     <p className="text-muted text-sm leading-relaxed">
                        Made using old ways from our grandfathers in our local workshops.
                     </p>
                  </div>
                  <div className="space-y-4">
                     <h4 className="text-cream font-display font-bold uppercase tracking-widest flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        Lasts Forever
                     </h4>
                     <p className="text-muted text-sm leading-relaxed">
                        Real metal that stays with your family for a very long time.
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </main>
  );
}
