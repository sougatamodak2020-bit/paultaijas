import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, X, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

const SEARCH_SUGGESTIONS = [
  'Heritage Kansa Thali Set',
  'Hammered Tamra Jug',
  'Brass Uruli with Handles',
  'Steel Dinnerware',
  'Ritual Puja Diya'
];

export default function SearchOverlay({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [query, setQuery] = useState('');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[5000] bg-kansa-50/98 backdrop-blur-3xl flex flex-col"
        >
          {/* Header */}
          <div className="h-24 px-6 md:px-12 lg:px-24 flex items-center justify-between border-b border-rajat-200">
             <span className="font-display font-bold uppercase tracking-[0.4em] text-xs">Search our vault</span>
             <button onClick={onClose} className="p-2 md:p-4 hover:bg-rajat-100 rounded-full transition-colors">
                <X size={20} className="md:size-6" />
             </button>
          </div>

          {/* Search Input Area */}
          <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-12 lg:px-24 py-12">
             <div className="w-full max-w-4xl">
                <div className="relative mb-12 md:mb-20">
                   <input
                     autoFocus
                     type="text"
                     value={query}
                     onChange={(e) => setQuery(e.target.value)}
                     placeholder="Looking for a specific heirloom?"
                     className="w-full bg-transparent border-b-2 border-kansa-900 py-6 md:py-8 font-display text-[clamp(1.5rem,6vw,5rem)] font-bold tracking-tighter outline-none focus:border-tamra-400 transition-colors"
                   />
                   <div className="absolute right-0 top-1/2 -translate-y-1/2 p-2 md:p-4 text-kansa-900/40">
                      <SearchIcon size={32} className="md:size-[48px]" />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 overflow-y-auto no-scrollbar">
                   <div className="space-y-8">
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-40">Quick Discoveries</h4>
                      <div className="flex flex-wrap gap-4">
                         {SEARCH_SUGGESTIONS.map(s => (
                           <button 
                             key={s}
                             onClick={() => setQuery(s)}
                             className="px-6 py-3 border border-rajat-300 rounded-full font-display text-sm tracking-tight hover:border-peetal-400 hover:text-peetal-600 transition-all"
                           >
                              {s}
                           </button>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-8">
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-40">Forge Trends</h4>
                      <div className="space-y-6">
                         {[
                           { term: 'Antique Copper Finish', category: 'Materials' },
                           { term: 'Lost Wax Casting', category: 'Technique' },
                           { term: 'Bengal Heritage', category: 'Origins' }
                         ].map(t => (
                           <div key={t.term} className="flex items-center justify-between group cursor-pointer border-b border-rajat-200 pb-4">
                              <div>
                                 <p className="font-display text-xl font-medium group-hover:text-tamra-600 transition-colors">{t.term}</p>
                                 <p className="font-mono text-[9px] uppercase tracking-widest opacity-40">{t.category}</p>
                              </div>
                              <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0" />
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Footer Branding */}
          <div className="p-12 text-center border-t border-rajat-200">
             <p className="font-serif italic text-sm opacity-20">Every query fuels the forge.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
