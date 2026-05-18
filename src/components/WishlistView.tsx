import { Heart, Trash2, ShoppingBag, ChevronRight } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useCart } from '@/store/useCart';
import BackButton from '@/components/ui/BackButton';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { Product } from '@/types';
import { motion } from 'motion/react';

interface WishlistViewProps {
  onBack: () => void;
  onHome: () => void;
  onProductClick: (product: Product) => void;
}

export default function WishlistView({ onBack, onHome, onProductClick }: WishlistViewProps) {
  const { user } = useAuthStore();
  const addItem = useCart((state) => state.addItem);

  // Mock wishlist products
  const wishlistItems: Product[] = [
    {
      id: 'p1',
      name: 'Tamra Hammered Water Lota',
      slug: 'tamra-water-lota',
      description: 'A pure copper vessel for vitality.',
      price: 185000,
      stock: 5,
      image: '/placeholder-lota.jpg',
      images: [],
      category: { id: 'c1', name: 'Pure Copper', slug: 'copper' },
      category_id: 'c1',
      is_active: true,
      is_featured: true,
      is_bestseller: false,
      is_new: true,
      created_at: new Date().toISOString()
    }
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-kansa-50 pt-24 pb-40">
      <div className="max-w-7xl mx-auto px-8 lg:px-24">
        
        {/* Navigation */}
        <div className="flex flex-wrap items-center gap-8 py-12 border-b border-rajat-200 mb-16">
           <BackButton onClick={onBack} label="Back to Profile" />
           <Breadcrumb items={[
             { label: 'Home', onClick: onHome },
             { label: 'Profile', onClick: onBack },
             { label: 'My Saved Items' }
           ]} />
        </div>

        <div className="mb-16 space-y-4">
           <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-tamra-600">Wishlist</p>
           <h1 className="font-display text-5xl font-bold tracking-tighter leading-none">
              Your Items<span className="text-tamra-600">.</span>
           </h1>
           <p className="font-serif italic text-lg text-kansa-900/40">These are the items you liked and saved for later.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
           {wishlistItems.map((product, idx) => (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.1 }}
               key={product.id} 
               className="bg-white border border-rajat-200 group relative flex flex-col"
             >
                <div 
                  className="aspect-square bg-rajat-50 p-12 flex items-center justify-center cursor-pointer overflow-hidden" 
                  onClick={() => onProductClick(product)}
                >
                   <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-1000" />
                </div>
                
                <div className="p-8 flex-1 flex flex-col gap-6">
                   <div className="space-y-1">
                      <h3 className="font-display font-bold text-lg uppercase tracking-tight text-kansa-900 leading-tight">{product.name}</h3>
                      <p className="font-mono text-[9px] uppercase tracking-widest opacity-40">{product.category.name}</p>
                   </div>
                   
                   <div className="mt-auto space-y-6">
                      <p className="font-mono text-xl font-bold">₹{(product.price / 100).toLocaleString('en-IN')}</p>
                      
                      <div className="flex gap-2">
                        <button 
                          onClick={() => addItem({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                            quantity: 1,
                            sku: product.slug,
                          })}
                          className="flex-1 liquid-button py-4 flex items-center justify-center gap-3"
                        >
                           <ShoppingBag size={14} />
                           <span className="font-display text-[9px] uppercase font-bold tracking-widest">Add to Cart</span>
                        </button>
                        <button className="w-12 h-12 border border-rajat-200 flex items-center justify-center text-ember-600 hover:bg-ember-600 hover:text-white transition-all">
                           <Trash2 size={16} />
                        </button>
                      </div>
                   </div>
                </div>

                <div className="absolute top-4 left-4">
                   <div className="w-8 h-8 bg-white border border-rajat-200 rounded-full flex items-center justify-center text-tamra-600 shadow-sm">
                      <Heart size={14} fill="currentColor" />
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        {wishlistItems.length === 0 && (
          <div className="py-40 border border-dashed border-rajat-200 text-center space-y-6">
             <Heart className="mx-auto opacity-20" size={64} />
             <p className="font-serif italic text-2xl opacity-40">Your list is empty.</p>
             <button 
               onClick={onHome}
               className="text-[10px] uppercase tracking-widest font-bold border-b border-kansa-900 pb-1 hover:text-tamra-600 transition-colors"
             >
                Start Shop
             </button>
          </div>
        )}
      </div>
    </div>
  );
}
