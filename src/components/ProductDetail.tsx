import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, Heart, Share2, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '@/store/useCart';
import { useUIStore } from '@/store/useUIStore';

interface ProductDetailProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    sku: string;
    description: string;
    specs: Record<string, string>;
  };
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const addItem = useCart((state) => state.addItem);
  const showToast = useUIStore((state) => state.showToast);

  const handleAddToCart = () => {
    addItem({ 
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      sku: product.sku
    });
    showToast(`${product.name} added to collection`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[3000] bg-kansa-50 overflow-y-auto"
    >
      {/* Dynamic Header */}
      <nav className="sticky top-0 z-50 px-6 md:px-12 h-20 flex items-center justify-between bg-kansa-50/80 backdrop-blur-xl border-b border-rajat-200">
        <button onClick={onClose} className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold hover:text-tamra-600 transition-colors">
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Back to Selection</span>
          <span className="sm:hidden">Back</span>
        </button>
        
        <div className="flex items-center gap-6">
          <button className="p-2 hover:text-tamra-600 transition-colors"><Heart size={20} /></button>
          <button className="p-2 hover:text-tamra-600 transition-colors"><Share2 size={20} /></button>
        </div>
      </nav>

      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Left: Immersive Image Stage */}
        <div className="space-y-8 md:space-y-12">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="aspect-square bg-[#0A0A0A] border border-rajat-200 flex items-center justify-center p-8 md:p-24 overflow-hidden relative"
          >
             {/* Product specific 3D view could be here, for now HQ Image */}
             <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-screen" />
             
             {/* Corner technical label */}
             <div className="absolute bottom-8 right-8 text-right font-mono text-[9px] uppercase tracking-widest opacity-30 text-kansa-50">
                Studio Shot . Phase 04<br/>
                Lighting: Warm Forge
             </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
             <div className="p-6 md:p-8 border border-rajat-200 bg-white shadow-sm flex flex-col gap-4">
                <Truck className="text-tamra-600" size={24} />
                <div>
                   <h5 className="font-display font-bold text-sm uppercase tracking-widest mb-2">Global Transit</h5>
                   <p className="text-xs text-rajat-500 font-light leading-relaxed">Secure, insured shipping to over 80 countries. Expected delivery in 12-14 days.</p>
                </div>
             </div>
             <div className="p-8 border border-rajat-200 bg-white shadow-sm flex flex-col gap-4">
                <ShieldCheck className="text-peetal-400" size={24} />
                <div>
                   <h5 className="font-display font-bold text-sm uppercase tracking-widest mb-2">Artisan Guarantee</h5>
                   <p className="text-xs text-rajat-500 font-light leading-relaxed">Every piece comes with a certificate of authenticity signed by our Lead Smith.</p>
                </div>
             </div>
          </div>
        </div>

        {/* Right: Product Narration */}
        <div className="space-y-8 md:space-y-12">
          <div>
            <div className="flex items-center gap-4 mb-4 md:mb-6">
               <span className="w-12 h-px bg-tamra-600"></span>
               <span className="font-mono text-[11px] uppercase tracking-[0.5em] text-tamra-400">{product.category} Heritage</span>
            </div>
            
            <h1 className="font-display text-[clamp(2rem,5vw,6rem)] font-bold text-kansa-900 leading-[0.9] tracking-tighter mb-6 md:mb-8">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 md:gap-6 mb-8 md:mb-12">
               <span className="font-mono text-3xl md:text-4xl font-bold text-kansa-900 italic">
                 ₹{(product.price / 100).toLocaleString('en-IN')}
               </span>
               <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] opacity-30">Incl. Luxury Surcharge</span>
            </div>

            <p className="font-sans text-lg text-rajat-700 leading-relaxed font-light mb-12">
              {product.description}
            </p>

            <div className="flex flex-col gap-4">
              <button 
                onClick={handleAddToCart}
                className="liquid-button w-full py-6 flex items-center justify-center gap-4"
              >
                 <ShoppingBag size={18} />
                 <span className="font-display font-bold uppercase tracking-[0.3em] text-[11px]">Initiate Acquisition</span>
              </button>
              <p className="text-[9px] text-center uppercase tracking-widest opacity-40 italic">
                Only 12 pieces forged this month. Reserve yours today.
              </p>
            </div>
          </div>

          {/* Specifications Table */}
          <div className="border-t border-rajat-200 pt-12">
             <h4 className="font-display font-bold uppercase text-sm tracking-widest mb-8">Compositional Specs</h4>
             <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="border-b border-rajat-200 pb-4">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-rajat-500 mb-2">{key}</p>
                    <p className="font-serif italic text-sm text-kansa-900">{val}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
