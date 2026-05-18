import { motion, AnimatePresence } from 'motion/react';
import { useForgeStore } from '@/store/useForgeStore';

export default function HeroShutter() {
  const { state, setRevealing } = useForgeStore();

  const slats = Array.from({ length: 12 });

  return (
    <AnimatePresence>
      {state !== 'OPEN' && (
        <div className="fixed inset-0 z-[2000] overflow-hidden flex flex-col">
          {/* Top Slats */}
          <div className="flex-1 flex overflow-hidden">
            {slats.map((_, i) => (
              <motion.div
                key={`top-${i}`}
                initial={{ y: 0 }}
                animate={state === 'REVEALING' ? { y: '-100%' } : { y: 0 }}
                transition={{ 
                  duration: 1.5, 
                  delay: i * 0.05, 
                  ease: [0.87, 0, 0.13, 1] 
                }}
                className="flex-1 bg-[#121212] border-r border-peetal-400/5 relative overflow-hidden"
              >
                {/* Metallic Grain Texture */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/brushed-alum.png')] pointer-events-none" />
                <div className="absolute bottom-4 right-2 text-[8px] font-mono opacity-20 text-peetal-400 uppercase rotate-90">PT-FORGE-SEC</div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Slats */}
          <div className="flex-1 flex overflow-hidden">
            {slats.map((_, i) => (
              <motion.div
                key={`bottom-${i}`}
                initial={{ y: 0 }}
                animate={state === 'REVEALING' ? { y: '100%' } : { y: 0 }}
                transition={{ 
                  duration: 1.5, 
                  delay: (slats.length - i) * 0.05, 
                  ease: [0.87, 0, 0.13, 1] 
                }}
                className="flex-1 bg-[#0A0A0A] border-r border-peetal-400/5 relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/brushed-alum.png')] pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {/* Center Forge Key */}
          {state === 'CLOSED' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative"
              >
                <button 
                  onClick={setRevealing}
                  className="group relative px-10 md:px-16 py-6 md:py-8 overflow-hidden transition-all duration-700"
                >
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl border border-peetal-400/30 group-hover:border-peetal-400 transition-all rounded-sm" />
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  <span className="relative z-10 font-display text-xs tracking-[0.6em] uppercase text-peetal-400 group-hover:text-white transition-colors">
                    Enter The Store
                  </span>

                  <div className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-opacity bg-peetal-400/10 blur-2xl rounded-full" />
                </button>
                
                <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-48 text-center">
                   <p className="font-serif italic text-xs text-peetal-600 opacity-60">200 Years of Bengal's Breath</p>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
