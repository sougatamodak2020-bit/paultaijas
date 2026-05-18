import { motion } from 'motion/react';
import { ShoppingBag, Eye, ArrowUpRight } from 'lucide-react';
import { useCart } from '@/store/useCart';
import { useUIStore } from '@/store/useUIStore';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    sku: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((state) => state.addItem);
  const showToast = useUIStore((state) => state.showToast);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({ ...product, quantity: 1 });
    showToast(`${product.name} added to collection`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#0F0F0F] border border-rajat-200 overflow-hidden flex flex-col h-full"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[10/12] overflow-hidden bg-[#0A0A0A] p-6 lg:p-12">
        {/* Specular Shine Overlay */}
        <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform ease-quench" />
        
        <motion.img 
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain mix-blend-screen opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
        />

        {/* SKU Floating Label */}
        <div className="absolute top-6 left-6 font-mono text-[8px] uppercase tracking-widest text-rajat-500 opacity-40">
           {product.sku}
        </div>

        {/* View Details Icon */}
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-40 transition-opacity">
           <ArrowUpRight size={16} className="text-kansa-50" />
        </div>
      </div>

      {/* Info Panel */}
      <div className="p-6 lg:p-8 border-t border-rajat-200 bg-[#0F0F0F] flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
             <span className="w-4 h-px bg-tamra-600"></span>
             <span className="font-mono text-[9px] uppercase tracking-widest text-tamra-400">
               {product.category} Series
             </span>
          </div>
          <h3 className="font-display font-medium text-xl md:text-2xl mb-6 text-kansa-50 group-hover:text-peetal-400 transition-colors leading-none">
            {product.name}
          </h3>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-xl font-bold text-kansa-100">
              ₹{(product.price / 100).toLocaleString('en-IN')}
            </p>
            <p className="text-[9px] uppercase tracking-widest opacity-20 text-kansa-50 mt-1">Authentic Metalware</p>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-peetal-400 hover:text-white transition-colors py-2"
          >
            <ShoppingBag size={14} />
            <span>Acquire</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
