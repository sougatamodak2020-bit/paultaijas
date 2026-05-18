import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;

    const words = textRef.current.querySelectorAll('.word');
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 0.5,
        }
      });

      tl.fromTo(words, 
        { opacity: 0.1, y: 20, filter: 'blur(10px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)',
          stagger: 0.2,
          ease: 'power2.out'
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const text = "Every Paul Taijas piece is a testament to the artisan's iron will. We forge stories in metal, preserving a 200-year legacy for those who seek beauty that outlasts time itself.";

  return (
    <section ref={containerRef} className="min-h-screen md:h-screen bg-kansa-900 text-kansa-50 flex items-center justify-center px-6 md:px-8 py-20 md:py-0">
      <div 
        ref={textRef} 
        className="max-w-4xl text-center font-display text-[clamp(1.5rem,6vw,4.5rem)] leading-tight tracking-tight px-4"
      >
        {text.split(' ').map((word, i) => (
          <span key={i} className="word inline-block mr-[0.3em] font-medium">
            {word}
          </span>
        ))}
      </div>
    </section>
  );
}
