import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ExplodedView() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1,
        }
      });

      // Cinematic Explode
      const isMobile = window.innerWidth < 768;
      tl.to('.layer-shroud', { y: isMobile ? -150 : -350, opacity: 0.2, rotateX: 60, scale: isMobile ? 0.6 : 0.8 }, 0)
        .to('.layer-mantle', { y: isMobile ? -80 : -150, opacity: 0.4, rotateX: 45, scale: isMobile ? 0.7 : 0.9 }, 0)
        .to('.layer-core', { scale: isMobile ? 1.2 : 1.4, filter: 'brightness(2)', color: '#D4AF37' }, 0)
        .to('.layer-base', { y: isMobile ? 120 : 250, opacity: 0.3, rotateX: -45 }, 0);

      // Data Lines Appear
      tl.from('.data-node', { 
        opacity: 0, 
        scaleX: 0, 
        stagger: 0.2,
        ease: 'power4.out' 
      }, 0.3);

      tl.from('.data-text', {
        opacity: 0,
        y: 10,
        stagger: 0.2,
        ease: 'power4.out'
      }, 0.5);
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen md:h-screen bg-[#050505] flex flex-col items-center justify-center overflow-hidden border-y border-rajat-200 py-20">
      <div className="relative w-full max-w-[320px] md:w-[500px] h-[320px] md:h-[500px] flex items-center justify-center scale-75 md:scale-100">
        
        {/* The Metal Geometry Layers */}
        <div className="layer-shroud absolute w-64 md:w-80 h-64 md:h-80 border border-peetal-600/30 rounded-full" />
        <div className="layer-mantle absolute w-48 md:w-64 h-48 md:h-64 border border-tamra-400/40 rounded-full" />
        <div className="layer-core absolute w-24 md:w-40 h-24 md:h-40 bg-gradient-to-tr from-peetal-600 to-peetal-400 rounded-full flex items-center justify-center shadow-[0_0_100px_rgba(212,175,55,0.3)]">
           <span className="font-display font-bold text-kansa-900 text-[10px] md:text-sm tracking-widest text-center px-2">K-CORE</span>
        </div>
        <div className="layer-base absolute w-56 md:w-72 h-56 md:h-72 border border-rajat-300/10 rounded-full" />

        {/* Technical Data Overlay */}
        <div className="absolute inset-0 pointer-events-none">
           {/* Node 1 */}
           <div className="absolute top-0 -left-4 md:left-0 flex items-center gap-4">
              <div className="data-node w-12 md:w-24 h-px bg-peetal-400/40" />
              <div className="data-text">
                 <p className="font-mono text-[8px] md:text-[9px] uppercase tracking-widest text-peetal-400 mb-1">01 / Density</p>
                 <p className="font-serif italic text-[10px] md:text-xs text-kansa-50">8.92 g/cm³ Refined</p>
              </div>
           </div>

           {/* Node 2 */}
           <div className="absolute bottom-10 -right-4 md:right-0 flex items-center gap-4 text-right">
              <div className="data-text">
                 <p className="font-mono text-[8px] md:text-[9px] uppercase tracking-widest text-tamra-400 mb-1">02 / Thermal</p>
                 <p className="font-serif italic text-[10px] md:text-xs text-kansa-50">1140°C Quench Point</p>
              </div>
              <div className="data-node w-12 md:w-24 h-px bg-tamra-400/40" />
           </div>

           {/* Node 3 */}
           <div className="absolute top-1/2 -left-12 md:-left-32 flex flex-col items-start gap-4">
              <div className="data-node h-8 md:h-12 w-px bg-rajat-500/40" />
              <div className="data-text">
                 <p className="font-mono text-[8px] md:text-[9px] uppercase tracking-widest text-rajat-500 mb-1">03 / Resonance</p>
                 <p className="font-serif italic text-[10px] md:text-xs text-kansa-50">Symphonic Sustain</p>
              </div>
           </div>
        </div>
      </div>

      <div className="absolute bottom-12 md:bottom-20 left-6 md:left-12">
        <div className="flex items-center gap-4 mb-4 md:mb-6">
           <span className="w-8 md:w-12 h-px bg-tamra-400"></span>
           <span className="font-mono text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-tamra-400">The Forge Process</span>
        </div>
        <h3 className="font-display text-[clamp(2rem,6vw,5rem)] leading-none font-bold text-kansa-50">
           Invisible<br/>
           <span className="text-tamra-600">Precision.</span>
        </h3>
      </div>
    </section>
  );
}
