/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Suspense, lazy, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ManifestoScroll from '@/components/ManifestoScroll';
import ProductGrid from '@/components/ProductGrid';
import ExplodedView from '@/components/ExplodedView';
import ProductDetail from '@/components/ProductDetail';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import CategoryView from '@/components/CategoryView';
import ProductDetailView from '@/components/ProductDetailView';
import ProfileView from '@/components/ProfileView';
import OrdersView from '@/components/OrdersView';
import WishlistView from '@/components/WishlistView';
import AddressesView from '@/components/AddressesView';
import ShopView from '@/components/ShopView';
import ContactView from '@/components/ContactView';
import { useUIStore } from '@/store/useUIStore';
import { useAuthStore } from '@/store/useAuthStore';
import { getCategoryConfig } from '@/lib/categories';
import { Product } from '@/types';

// Simple list of products for the shop
const ALL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Pure Copper Water Jug',
    slug: 'pure-copper-water-jug',
    description: 'A beautiful copper jug for daily drinking water.',
    price: 185000,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1616489953149-8d7607283995?auto=format&fit=crop&q=80',
    images: [],
    category: { id: 'c1', name: 'Copper', slug: 'copper' },
    category_id: 'c1',
    is_active: true,
    is_featured: true,
    is_bestseller: false,
    is_new: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'p2',
    name: 'Brass Dinner Plate (Thali)',
    slug: 'royal-brass-thali',
    description: 'A traditional brass dinner set for special meals.',
    price: 450000,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1596797038530-2c39fa20b6c2?auto=format&fit=crop&q=80',
    images: [],
    category: { id: 'c2', name: 'Brass', slug: 'brass' },
    category_id: 'c2',
    is_active: true,
    is_featured: true,
    is_bestseller: true,
    is_new: false,
    created_at: new Date().toISOString()
  }
];

const HeroContainer = lazy(() => import('@/components/hero/HeroContainer'));

const queryClient = new QueryClient();

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'category' | 'shop' | 'product' | 'profile' | 'orders' | 'wishlist' | 'addresses' | 'contact'>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { searchOpen, closeAll } = useUIStore();
  const { user } = useAuthStore();

  const handleContactSelect = () => {
    setCurrentView('contact');
    window.scrollTo(0, 0);
  };

  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
    setCurrentView('category');
    window.scrollTo(0, 0);
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product');
    window.scrollTo(0, 0);
  };

  const handleShopSelect = () => {
    setCurrentView('shop');
    window.scrollTo(0, 0);
  };

  const handleProfileSelect = () => {
    setCurrentView('profile');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedCategory(null);
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  const handleBackToCategory = () => {
    setCurrentView('category');
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  const handleBackToProfile = () => {
    setCurrentView('profile');
    window.scrollTo(0, 0);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen bg-kansa-50 overflow-x-hidden md:border-[1rem] border-[0.25rem] border-kansa-900">
        {/* Global Texture */}
        <div className="metal-noise opacity-[0.03]" />
        
        <Navbar 
          onCartOpen={() => setIsCartOpen(true)} 
          onCategorySelect={handleCategorySelect}
          onHomeSelect={handleBackToHome}
          onProfileSelect={handleProfileSelect}
          onShopSelect={handleShopSelect}
          onContactSelect={handleContactSelect}
        />
        
        <main className="flex">
          {/* Vertical Branding Sidebar */}
          <div className="hidden lg:flex w-16 border-r border-rajat-200 items-center justify-center py-8 z-20 sticky top-0 h-screen bg-kansa-50">
            <span className="rotate-180 [writing-mode:vertical-lr] text-[10px] tracking-[0.5em] uppercase opacity-40 whitespace-nowrap italic font-serif">
               PAUL TAIJAS HERITAGE SINCE 1826
            </span>
          </div>

          <div className="flex-1">
            <AnimatePresence mode="wait">
               {currentView === 'home' && (
                 <motion.div
                   key="home"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.8 }}
                 >
                    <Suspense fallback={<LoadingScreen />}>
                      <div className="relative">
                        <HeroContainer onShopNow={handleShopSelect} />
                        <ManifestoScroll />
                        <ExplodedView />
                        <ProductGrid onProductClick={handleProductSelect} />
                        <ArtisanSection />
                      </div>
                    </Suspense>
                 </motion.div>
               )}

               {currentView === 'category' && selectedCategory && (
                 <motion.div
                   key="category"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   transition={{ duration: 0.6 }}
                 >
                   <CategoryView 
                     category={getCategoryConfig(selectedCategory)!}
                     products={[]} // In a real app, this would be fetched
                     onProductClick={handleProductSelect}
                     onBack={handleBackToHome}
                     onHome={handleBackToHome}
                   />
                 </motion.div>
               )}

               {currentView === 'shop' && (
                 <motion.div
                   key="shop"
                   initial={{ opacity: 0, scale: 0.98 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 1.02 }}
                   transition={{ duration: 0.6 }}
                 >
                    <ShopView 
                      products={ALL_PRODUCTS} 
                      onProductClick={handleProductSelect} 
                      onBack={handleBackToHome} 
                      onContactSelect={handleContactSelect}
                    />
                 </motion.div>
               )}

               {currentView === 'product' && selectedProduct && (
                 <motion.div
                   key="product"
                   initial={{ opacity: 0, scale: 0.98 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 1.02 }}
                   transition={{ duration: 0.6 }}
                 >
                   <ProductDetailView 
                     product={selectedProduct}
                     onBack={selectedCategory ? handleBackToCategory : handleBackToHome}
                     onHome={handleBackToHome}
                   />
                 </motion.div>
               )}

               {currentView === 'profile' && (
                 <motion.div
                   key="profile"
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -20 }}
                   transition={{ duration: 0.6 }}
                 >
                   <ProfileView 
                     onNavigate={(subview) => setCurrentView(subview as any)} 
                     onHome={handleBackToHome}
                   />
                 </motion.div>
               )}

               {currentView === 'orders' && (
                 <motion.div
                   key="orders"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   transition={{ duration: 0.6 }}
                 >
                   <OrdersView onBack={handleBackToProfile} onHome={handleBackToHome} />
                 </motion.div>
               )}

               {currentView === 'wishlist' && (
                 <motion.div
                   key="wishlist"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   transition={{ duration: 0.6 }}
                 >
                   <WishlistView 
                     onBack={handleBackToProfile} 
                     onHome={handleBackToHome} 
                     onProductClick={handleProductSelect}
                   />
                 </motion.div>
               )}

               {currentView === 'addresses' && (
                 <motion.div
                   key="addresses"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   transition={{ duration: 0.6 }}
                 >
                   <AddressesView onBack={handleBackToProfile} onHome={handleBackToHome} />
                 </motion.div>
               )}

               {currentView === 'contact' && (
                 <motion.div
                   key="contact"
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -20 }}
                   transition={{ duration: 0.6 }}
                 >
                   <ContactView />
                 </motion.div>
               )}
            </AnimatePresence>
          </div>
        </main>

        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        
        <SearchOverlay 
          isOpen={searchOpen} 
          onClose={closeAll} 
        />

        <Toast />

        <Footer onProfileSelect={handleProfileSelect} />
      </div>
    </QueryClientProvider>
  );
}

function Toast() {
  const toast = useUIStore((state) => state.toast);
  const hideToast = useUIStore((state) => state.hideToast);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 100, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 100, x: '-50%' }}
          className="fixed bottom-12 left-1/2 z-[5000] px-6 py-4 bg-ink border border-gold/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-4 w-[calc(100%-2rem)] max-w-sm"
        >
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse shadow-[0_0_8px_var(--gold)]" />
          <p className="font-display text-[10px] uppercase tracking-[0.3em] font-black text-cream">{toast.message}</p>
          <button 
            onClick={hideToast}
            className="ml-auto text-muted/40 hover:text-gold transition-colors"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-kansa-900 flex items-center justify-center z-[1000]">
      <motion.div 
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="font-display text-kansa-50 text-4xl tracking-widest uppercase"
      >
        LOADING...
      </motion.div>
    </div>
  );
}

function ArtisanSection() {
  return (
    <section id="manifesto" className="py-24 md:py-40 bg-kansa-900 border-t border-white/5 relative overflow-hidden">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-tamra-600/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />
       
       <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10 md:space-y-12"
          >
             <div className="flex items-center gap-4">
                <span className="w-8 md:w-12 h-px bg-peetal-400"></span>
                <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-peetal-400">Our Heritage Craft</span>
             </div>
             <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-bold text-kansa-50 leading-[1.1] tracking-tighter">
                Everything is<br/>
                <span className="italic text-tamra-600">Made by Hand.</span>
             </h2>
             <p className="text-kansa-100/70 text-base md:text-lg font-light leading-relaxed max-w-xl">
                Our shop in Bengal uses old ways to make these items. Every piece 
                is strong and stays with your family for many years.
             </p>
             <div className="flex gap-10 md:gap-16 pt-6 md:pt-8">
                <div className="relative group">
                   <p className="font-display text-4xl md:text-5xl font-bold text-peetal-400 tracking-tighter mb-1">246+</p>
                   <p className="font-mono text-[8px] uppercase tracking-widest opacity-40 text-kansa-50">Expert Smiths</p>
                </div>
                <div className="relative group">
                   <p className="font-display text-4xl md:text-5xl font-bold text-tamra-600 tracking-tighter mb-1">EST. 1826</p>
                   <p className="font-mono text-[8px] uppercase tracking-widest opacity-40 text-kansa-50">Royal Studio</p>
                </div>
             </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative aspect-square border border-white/10 p-4"
          >
             <img 
               src="https://images.unsplash.com/photo-1596797882943-1911744b4193?auto=format&fit=crop&q=80&w=1200" 
               className="w-full h-full object-cover grayscale brightness-50"
               alt="Artisan at work"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-kansa-900 to-transparent opacity-60" />
             <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-peetal-400 flex items-center justify-center animate-spin-slow">
                   <ArrowUpRight className="text-peetal-400 rotate-45 w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="font-display text-[10px] md:text-xs uppercase tracking-widest text-kansa-50 font-bold underline decoration-peetal-400 underline-offset-8 decoration-2 cursor-pointer">
                   Witness The Forge
                </span>
             </div>
          </motion.div>
       </div>
    </section>
  );
}

import { ArrowUpRight, X } from 'lucide-react';
