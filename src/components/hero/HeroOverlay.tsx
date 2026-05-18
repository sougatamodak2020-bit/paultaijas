import { motion, Variants } from 'motion/react';
import { useForgeStore } from '@/store/useForgeStore';

export default function HeroOverlay({ onShopNow }: { onShopNow: () => void }) {
  const { state } = useForgeStore();

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 1.2
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    show: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)', 
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center text-center p-6 md:p-8">
      <motion.div 
        variants={container}
        initial="hidden"
        animate={state === 'OPEN' ? "show" : "hidden"}
        className="max-w-5xl"
      >
        <motion.div variants={item} className="mb-12">
          <span className="font-mono text-[9px] uppercase tracking-[0.8em] text-peetal-400 opacity-60">
            [ Since 1826 ]
          </span>
        </motion.div>

        <h1 className="font-display font-medium text-[clamp(2rem,10vw,9rem)] leading-[1] md:leading-[0.95] tracking-tighter text-kansa-50 mb-12 md:mb-16">
          <motion.span variants={item} className="block">
            Best Quality
          </motion.span>
          <motion.span variants={item} className="block text-tamra-600 italic">
            Metal Items.
          </motion.span>
        </h1>

        <motion.p variants={item} className="max-w-md mx-auto font-sans text-sm md:text-base leading-relaxed opacity-60 text-kansa-100 mb-12 md:mb-16 font-light">
           We make each item by hand using the best metals. 
           Good for your home and lasts for many years.
        </motion.p>

        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 pointer-events-auto w-full max-w-sm sm:max-w-none">
          <button 
            onClick={onShopNow}
            className="liquid-button group relative w-full sm:w-auto px-10 md:px-16 py-5 md:py-6 transition-all duration-700"
          >
            <span className="relative z-10 font-display font-bold uppercase tracking-[0.3em] text-[10px] text-kansa-900 group-hover:text-black">
              See All Items
            </span>
          </button>
          
          <button className="w-full sm:w-auto px-10 md:px-16 py-5 md:py-6 border border-kansa-100/10 text-kansa-100 hover:border-peetal-400 hover:text-peetal-400 transition-all duration-700 font-display font-bold uppercase tracking-[0.3em] text-[10px]">
             Our Story
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Interface */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={state === 'OPEN' ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-16 w-full px-16 flex justify-between items-end hidden md:flex"
      >
         <div className="flex flex-col gap-4">
            <span className="font-mono text-[8px] uppercase tracking-[0.4em] opacity-30 text-kansa-100">Coordinate</span>
            <span className="font-mono text-[10px] text-peetal-400">22.5726° N, 88.3639° E</span>
         </div>
         
         <div className="flex flex-col items-center gap-8">
            <span className="font-mono text-[8px] uppercase tracking-[0.4em] opacity-30 text-kansa-100">Explore Depth</span>
            <div className="w-px h-16 bg-gradient-to-b from-peetal-400/50 to-transparent relative overflow-hidden">
               <motion.div 
                 animate={{ y: ['-100%', '100%'] }}
                 transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-0 bg-peetal-400"
               />
            </div>
         </div>

         <div className="text-right flex flex-col gap-4">
            <span className="font-mono text-[8px] uppercase tracking-[0.4em] opacity-30 text-kansa-100">Status</span>
            <span className="font-mono text-[10px] text-patina-400 animate-pulse">● LIVE FORGE FEED</span>
         </div>
      </motion.div>
    </div>
  );
}
