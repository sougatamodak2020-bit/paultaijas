import { useState } from 'react';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';

const DUMMY_PRODUCTS = [
  { id: '1', name: 'Heritage Kansa Thali', price: 450000, category: 'Kansa', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800', sku: 'HKT-001' },
  { id: '2', name: 'Antique Tamra Jug', price: 280000, category: 'Copper', image: 'https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=800', sku: 'ATJ-002' },
  { id: '3', name: 'Palatial Peetal Vase', price: 850000, category: 'Brass', image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f737?auto=format&fit=crop&q=80&w=800', sku: 'PPV-003' },
  { id: '4', name: 'Forge Loha Kadai', price: 120000, category: 'Iron', image: 'https://images.unsplash.com/photo-1596797882943-1911744b4193?auto=format&fit=crop&q=80&w=800', sku: 'FLK-004' },
  { id: '5', name: 'Rajat Silver Goblet', price: 1500000, category: 'Silver', image: 'https://images.unsplash.com/photo-1603566023891-68985699516e?auto=format&fit=crop&q=80&w=800', sku: 'RSG-005' },
  { id: '6', name: 'Hand-Beaten Bell Metal Bowl', price: 320000, category: 'Kansa', image: 'https://images.unsplash.com/photo-1516637174067-177969bf90d3?auto=format&fit=crop&q=80&w=800', sku: 'HBBM-006' },
];

export default function ProductGrid({ onProductClick }: { onProductClick: (product: any) => void }) {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Kansa', 'Brass', 'Copper', 'Iron', 'Silver'];
  const filteredProducts = filter === 'All' 
    ? DUMMY_PRODUCTS 
    : DUMMY_PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="selection" className="py-20 lg:py-32 px-4 md:px-8 max-w-screen-2xl mx-auto">
      <div className="mb-24 flex flex-col lg:flex-row justify-between items-end gap-12 border-b border-rajat-200 pb-12">
        {/* ... headers ... */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-6">
             <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-peetal-400">Inventory . Vol 01</span>
          </div>
          <h2 className="font-display text-[clamp(2.5rem,6vw,8rem)] font-bold tracking-tighter mb-8 text-kansa-50 leading-none">
             The Selection.
          </h2>
          <p className="font-sans text-rajat-500 text-lg leading-relaxed font-light">
             Explore our vault of handcrafted rarities. Each piece is forged upon order, 
             carrying the signature of its maker into your sanctuary.
          </p>
        </div>
        
        <div className="flex flex-wrap lg:flex-nowrap gap-3 overflow-x-auto no-scrollbar whitespace-nowrap pb-4 md:pb-0 w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`flex-shrink-0 px-6 md:px-8 py-3 rounded-full font-display text-[10px] uppercase tracking-[0.2em] transition-all duration-700 border ${
                filter === cat 
                  ? 'bg-peetal-400 text-kansa-900 border-peetal-400' 
                  : 'bg-transparent text-kansa-50 border-rajat-300 hover:border-peetal-400 hover:text-peetal-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-12 gap-y-20 overflow-x-auto md:overflow-visible no-scrollbar pb-12 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
      >
        <AnimatePresence>
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="flex-shrink-0 w-[85vw] md:w-auto"
              onClick={() => onProductClick({
                ...product,
                description: "A masterwork of artisanal metalware, hand-forged using traditional techniques preserved over six generations. The unique patina and hammered finish are testament to the soul infused into every piece by our Master Smiths.",
                specs: {
                  "Material": product.category,
                  "Origin": "Bengal Heritage Forge",
                  "Weight": "1.2 - 1.5 KG",
                  "Process": "Lost-Wax Casting",
                  "Sustain": "Lifetime Guarantee"
                }
              })}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
