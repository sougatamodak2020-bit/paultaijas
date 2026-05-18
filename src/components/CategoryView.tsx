import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, ChevronDown, Grid, List as ListIcon } from 'lucide-react';
import { CategoryConfig } from '@/lib/categories';
import { Product, SortOption } from '@/types';
import Breadcrumb from '@/components/ui/Breadcrumb';
import BackButton from '@/components/ui/BackButton';

interface CategoryViewProps {
  category: CategoryConfig;
  products: Product[];
  onProductClick: (product: Product) => void;
  onBack: () => void;
}

export default function CategoryView({ category, products, onProductClick, onBack, onHome }: CategoryViewProps & { onHome: () => void }) {
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const [sort, setSort] = useState<SortOption>('popular');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    // Subcategory Filter
    if (activeSub) {
      // In a real app, products would have a subcategory_id
      // result = result.filter(p => p.subcategory_slug === activeSub);
    }

    // Sorting
    switch (sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'newest': result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()); break;
    }

    return result;
  }, [products, activeSub, sort]);

  return (
    <div className="min-h-screen bg-kansa-50 pt-24 pb-20">
      {/* Header Section */}
      <header className="bg-kansa-900 text-kansa-50 py-12 md:py-20 px-6 lg:px-24 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-tamra-600/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
         
         <div className="max-w-7xl mx-auto space-y-8 md:space-y-12 relative z-10">
            <div className="flex flex-wrap items-center gap-4 md:gap-8">
               <BackButton onClick={onBack} label="All Collections" />
               <Breadcrumb items={[
                 { label: 'Home', onClick: onHome },
                 { label: 'Selection', onClick: onBack },
                 { label: category.name }
               ]} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-end">
               <div className="space-y-4 md:space-y-6">
                  <p className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-peetal-400">Master Collection</p>
                  <h1 className="font-display text-[clamp(2rem,8vw,7rem)] font-bold tracking-tighter leading-[1] md:leading-[0.85]">
                     {category.name}<span className="text-tamra-600">.</span>
                  </h1>
               </div>
               <div className="max-w-md">
                  <p className="text-kansa-100/60 text-base md:text-lg font-light leading-relaxed">
                     {category.longDescription}
                  </p>
               </div>
            </div>

            {/* Sub-pills */}
            <div className="flex flex-wrap gap-2 md:gap-3">
               <button 
                 onClick={() => setActiveSub(null)}
                 className={`px-6 py-2.5 rounded-full font-display text-[10px] uppercase tracking-widest font-bold transition-all border ${
                   !activeSub ? 'bg-peetal-400 border-peetal-400 text-kansa-900' : 'border-white/10 text-white/40 hover:border-white/40 hover:text-white'
                 }`}
               >
                 Everything
               </button>
               {category.subcategories.map(sub => (
                 <button 
                   key={sub.slug}
                   onClick={() => setActiveSub(sub.slug)}
                   className={`px-6 py-2.5 rounded-full font-display text-[10px] uppercase tracking-widest font-bold transition-all border ${
                     activeSub === sub.slug ? 'bg-peetal-400 border-peetal-400 text-kansa-900' : 'border-white/10 text-white/40 hover:border-white/40 hover:text-white'
                   }`}
                 >
                   {sub.name}
                 </button>
               ))}
            </div>
         </div>
      </header>

      {/* Toolbar */}
      <div className="border-b border-rajat-200 sticky top-24 z-40 bg-kansa-50/80 backdrop-blur-xl">
         <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 md:py-6 flex items-center justify-between">
            <div className="flex items-center gap-4 md:gap-8">
               <button 
                 onClick={() => setIsFilterOpen(!isFilterOpen)}
                 className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-kansa-900/60 hover:text-kansa-900 transition-colors"
               >
                  <SlidersHorizontal size={14} />
                  Filters
               </button>
               <span className="w-px h-6 bg-rajat-200 hidden md:block"></span>
               <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest hidden md:block">
                  Current Count: <span className="font-bold text-kansa-900">{filteredProducts.length} Items</span>
               </p>
            </div>

            <div className="flex items-center gap-6">
               <div className="relative group">
                  <select 
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortOption)}
                    className="appearance-none bg-transparent pr-8 pl-0 border-none font-display text-[10px] uppercase tracking-widest font-bold text-kansa-900/60 hover:text-kansa-900 cursor-pointer outline-none"
                  >
                     <option value="popular">Popularity</option>
                     <option value="price-low">Price: Low-High</option>
                     <option value="price-high">Price: High-Low</option>
                     <option value="newest">New Arrivals</option>
                  </select>
                  <ChevronDown size={12} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-40" />
               </div>
               <div className="flex items-center gap-2 border-l border-rajat-200 pl-6 ml-2">
                  <button className="p-2 text-kansa-900"><Grid size={16} /></button>
                  <button className="p-2 text-kansa-900/30 hover:text-kansa-900 "><ListIcon size={16} /></button>
               </div>
            </div>
         </div>
      </div>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 py-8 md:py-12">
         <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 overflow-x-auto md:overflow-visible no-scrollbar pb-12 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            {filteredProducts.map((product, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={product.id}
                onClick={() => onProductClick(product)}
                className="group cursor-pointer flex-shrink-0 w-[85vw] md:w-auto"
              >
                 <div className="aspect-[3/4] bg-[#F5F5F5] border border-rajat-200 p-8 flex items-center justify-center overflow-hidden relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                       {product.is_new && (
                         <span className="px-2 py-1 bg-tamra-600 text-white font-mono text-[8px] uppercase tracking-widest">New</span>
                       )}
                       {product.is_bestseller && (
                         <span className="px-2 py-1 bg-peetal-400 text-kansa-900 font-mono text-[8px] uppercase tracking-widest">Best</span>
                       )}
                    </div>
                    <div className="absolute inset-0 bg-kansa-900/0 group-hover:bg-kansa-900/5 transition-colors duration-500" />
                 </div>
                 
                 <div className="py-6 space-y-1">
                    <div className="flex justify-between items-start">
                       <h3 className="font-display font-bold text-sm uppercase tracking-tight text-kansa-900 leading-tight">
                          {product.name}
                       </h3>
                       <p className="font-mono text-xs font-bold whitespace-nowrap">₹{(product.price / 100).toLocaleString('en-IN')}</p>
                    </div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-kansa-900/40">
                       Metal: {product.category.name}
                    </p>
                 </div>
              </motion.div>
            ))}
         </div>

         {filteredProducts.length === 0 && (
           <div className="py-40 text-center space-y-6">
              <p className="font-serif italic text-2xl opacity-40">The forge is currently quiet for these filters.</p>
              <button 
                onClick={() => { setActiveSub(null); setSort('popular'); }}
                className="text-[10px] uppercase tracking-widest font-bold border-b border-kansa-900 pb-1 hover:text-tamra-600 transition-colors"
              >
                 Clear all filters
              </button>
           </div>
         )}
      </main>
    </div>
  );
}
