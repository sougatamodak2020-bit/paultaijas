import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ChevronRight, Lock } from 'lucide-react';
import { useCart } from '@/store/useCart';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity } = useCart();
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[4000] bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-screen w-full md:w-[480px] z-[4001] bg-ink flex flex-col border-l border-gold/10 shadow-2xl"
          >
            {/* Header */}
            <div className="h-20 px-6 md:px-8 flex items-center justify-between border-b border-gold/10 bg-ink/50 backdrop-blur-md">
               <div className="flex items-center gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(200,146,42,0.6)]" />
                 <h2 className="font-display font-medium text-[10px] uppercase tracking-[0.5em] text-cream">My Cart</h2>
               </div>
               <button 
                 onClick={onClose} 
                 className="w-10 h-10 flex items-center justify-center text-muted hover:text-gold hover:bg-gold/5 rounded-full transition-all"
               >
                  <X size={20} />
               </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-8 md:py-10 space-y-6 md:space-y-8 no-scrollbar">
               {items.length === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-px bg-gold/10 mb-8" />
                    <p className="font-serif italic text-xl text-muted/40 mb-8 font-light">Your cart is empty.</p>
                    <button 
                      onClick={onClose} 
                      className="text-[10px] uppercase tracking-[0.3em] font-black text-gold border border-gold/20 px-8 py-3 hover:bg-gold hover:text-ink transition-all"
                    >
                      Start Shopping
                    </button>
                 </div>
               ) : (
                 items.map((item) => (
                   <div key={item.id} className="flex gap-6 group">
                      <div className="w-20 h-24 bg-white border border-gold/10 flex-shrink-0 p-3 group-hover:border-gold/30 transition-colors">
                         <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                         <div>
                            <div className="flex justify-between items-start mb-1">
                               <h3 className="font-display font-bold text-sm text-cream uppercase tracking-tight">{item.name}</h3>
                               <button 
                                 onClick={() => removeItem(item.id)} 
                                 className="text-muted/30 hover:text-red-500 transition-colors p-1"
                               >
                                  <Trash2 size={12} />
                               </button>
                            </div>
                            <p className="text-[9px] font-bold uppercase tracking-widest text-gold/40">Hand-polished Metal</p>
                         </div>

                         <div className="flex items-center justify-between">
                            <div className="flex items-center bg-gold/5 border border-gold/10 h-8 px-3">
                               <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-gold text-sm font-bold hover:scale-125 transition-transform">－</button>
                               <span className="w-10 text-center font-mono text-[11px] font-bold text-cream">{item.quantity}</span>
                               <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-gold text-sm font-bold hover:scale-125 transition-transform">＋</button>
                            </div>
                            <p className="font-mono text-sm font-black text-gold">₹{((item.price * item.quantity) / 100).toLocaleString('en-IN')}</p>
                         </div>
                      </div>
                   </div>
                 ))
               )}
            </div>

            {/* Footer */}
            <div className="p-6 md:p-8 bg-black/40 border-t border-gold/10 space-y-6">
               <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-muted/60">
                     <span>Estimated Tax</span>
                     <span>Included</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-muted/60 pb-4 border-b border-gold/5">
                     <span>Shipping</span>
                     <span className="text-gold">Free</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-4">
                     <span className="font-display font-bold text-[10px] uppercase tracking-widest text-cream">Subtotal</span>
                     <span className="font-mono text-2xl font-black text-gold">₹{(total / 100).toLocaleString('en-IN')}</span>
                  </div>
               </div>

               <div className="space-y-4">
                  <button className="group relative w-full bg-gold text-ink h-16 flex items-center justify-center gap-4 transition-all hover:bg-cream hover:shadow-[8px_8px_0_0_var(--gold)] hover:-translate-x-1 hover:-translate-y-1">
                     <Lock size={14} />
                     <span className="font-display font-black uppercase tracking-[0.3em] text-[10px]">Secure Checkout</span>
                     <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-[8px] text-center font-bold uppercase tracking-[0.2em] text-muted/30">
                     128-bit SSL encrypted & Insured Delivery
                  </p>
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
