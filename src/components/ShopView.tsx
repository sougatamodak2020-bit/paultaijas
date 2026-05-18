import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Search, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { Product } from '@/types';
import { getAllCategories } from '@/lib/categories';
import BackButton from '@/components/ui/BackButton';
import Footer from '@/components/Footer';

// ─── Aurora Background (WebGL) ────────────────────────────────────────────────
function AuroraBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animId: number;
    let renderer: any, program: any, mesh: any;

    async function init() {
      const { Renderer, Program, Mesh, Triangle } = await import('ogl');

      const ctn = ref.current;
      if (!ctn) return;

      renderer = new Renderer({ alpha: true, antialias: true });
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      ctn.appendChild(gl.canvas);

      const VERT = `#version 300 es
        in vec2 position;
        void main() { gl_Position = vec4(position, 0.0, 1.0); }
      `;
      const FRAG = `#version 300 es
        precision highp float;
        uniform float uTime;
        uniform vec2 uResolution;
        out vec4 fragColor;

        vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x,289.0); }
        float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
          vec2 i=floor(v+dot(v,C.yy)); vec2 x0=v-i+dot(i,C.xx);
          vec2 i1=(x0.x>x0.y)?vec2(1,0):vec2(0,1);
          vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1;
          i=mod(i,289.0);
          vec3 p=permute(permute(i.y+vec3(0,i1.y,1))+i.x+vec3(0,i1.x,1));
          vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
          m=m*m*m*m;
          vec3 x=2.0*fract(p*C.www)-1.0; vec3 h=abs(x)-0.5;
          vec3 a0=x-floor(x+0.5);
          m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
          vec3 g; g.x=a0.x*x0.x+h.x*x0.y; g.yz=a0.yz*x12.xz+h.yz*x12.yw;
          return 130.0*dot(m,g);
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / uResolution;
          float n = snoise(vec2(uv.x*1.5+uTime*0.04, uTime*0.12))*0.5+0.5;
          float h = exp(n*1.4) * 0.3;
          float band = uv.y - h;
          float alpha = smoothstep(0.05, 0.0, band) * 0.18;
          vec3 warm = mix(vec3(0.8,0.35,0.15), vec3(0.65,0.28,0.08), uv.x);
          vec3 cool = mix(vec3(0.55,0.22,0.06), vec3(0.9,0.5,0.2), n);
          vec3 col = mix(warm, cool, n*0.4);
          fragColor = vec4(col * alpha * 3.0, alpha);
        }
      `;

      const geometry = new Triangle(gl);
      program = new Program(gl, {
        vertex: VERT, fragment: FRAG,
        uniforms: {
          uTime: { value: 0 },
          uResolution: { value: [ctn.offsetWidth, ctn.offsetHeight] },
        }
      });
      mesh = new Mesh(gl, { geometry, program });

      const resize = () => {
        if (!ctn) return;
        renderer.setSize(ctn.offsetWidth, ctn.offsetHeight);
        program.uniforms.uResolution.value = [ctn.offsetWidth, ctn.offsetHeight];
      };
      window.addEventListener('resize', resize);
      resize();

      const update = (t: number) => {
        animId = requestAnimationFrame(update);
        program.uniforms.uTime.value = t * 0.001;
        renderer.render({ scene: mesh });
      };
      animId = requestAnimationFrame(update);

      return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(animId);
        if (gl.canvas.parentNode === ctn) ctn.removeChild(gl.canvas);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    }

    const cleanup = init();
    return () => { cleanup.then(fn => fn?.()); cancelAnimationFrame(animId); };
  }, []);

  return (
    <div
      ref={ref}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}

const CATEGORY_IMAGES: Record<string, { src: string; focal?: string }> = {
  'puja-essentials': { src: 'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=900&q=85', focal: '50% 40%' },
  'stainless-steel': { src: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&q=85', focal: '50% 50%' },
  'brass': { src: 'https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=900&q=85', focal: '50% 50%' },
  'copper': { src: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=900&q=85', focal: '50% 30%' },
  'kansa': { src: 'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=900&q=85', focal: '50% 50%' },
  'dinnerware': { src: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85', focal: '50% 60%' },
  'drinkware': { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85', focal: '50% 40%' },
  'serveware': { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=85', focal: '50% 50%' },
  'kitchenware': { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=85', focal: '50% 50%' },
  'cookware': { src: 'https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?w=900&q=85', focal: '50% 40%' },
  'home-decor': { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=85', focal: '50% 50%' },
  'gifting': { src: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=900&q=85', focal: '50% 50%' },
  'storage': { src: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=900&q=85', focal: '50% 50%' },
  'barware': { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&q=85', focal: '50% 30%' },
};

const FALLBACK = 'https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=900&q=85';

interface ShopViewProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onBack: () => void;
  onContactSelect: () => void;
}

export default function ShopView({ products, onProductClick, onBack, onContactSelect }: ShopViewProps) {
  const categories = getAllCategories();
  const heroRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onScroll = () => {
      const y = window.scrollY;
      hero.style.transform = `translateY(${y * 0.35}px)`;
      hero.style.opacity = String(Math.max(0, 1 - y / 500));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const displayedProducts = selectedCategory 
    ? products.filter(p => p.category.slug === selectedCategory)
    : products;

  return (
    <div className="min-h-screen bg-ink selection:bg-gold selection:text-ink">
      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] bg-ink flex items-center overflow-hidden">
        <AuroraBackground />
        <div className="absolute inset-0 bg-noise-overlay opacity-60 pointer-events-none z-1" />

        <div className="absolute left-[clamp(1.5rem,6vw,6rem)] top-0 bottom-0 w-[1px] bg-gold/10" />
        <div className="absolute right-[clamp(1.5rem,6vw,6rem)] top-0 bottom-0 w-[1px] bg-gold/10" />
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-gold/10" />

        <div className="relative z-10 w-full px-6 md:px-[clamp(1.5rem,6vw,6rem)]" ref={heroRef}>
          <div className="flex items-center gap-3 text-gold text-[10px] uppercase tracking-[0.4em] mb-6 md:mb-8">
            <div className="w-8 md:w-10 h-[1px] bg-gold" />
            <span>Items for your Home</span>
          </div>
          
          <h1 className="font-display font-bold text-[clamp(1.8rem,10vw,7rem)] text-cream leading-[1.05] md:leading-[1] tracking-tighter mb-8 md:mb-12">
            Real Metal.<br />
            <span className="text-transparent border-t-2 border-gold [-webkit-text-stroke:1.5px_var(--gold)]">Good Quality.</span><br />
            For Everyone.
          </h1>

          <p className="w-full md:max-w-[420px] text-muted text-base md:text-lg leading-relaxed mb-8 md:mb-12 font-body font-medium opacity-80">
            Strong metal items like Brass and Steel for your kitchen and home. 
            Everything is made by hand.
          </p>

          <a href="#shop-grid" className="group relative inline-flex items-center gap-4 bg-gold text-ink px-8 py-4 text-xs font-bold uppercase tracking-widest overflow-hidden transition-colors hover:text-cream">
             <span className="relative z-10">See All Items →</span>
             <div className="absolute inset-0 bg-ink translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-muted text-[10px] uppercase tracking-widest">
           <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
           <span>Scroll</span>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-gold py-6 px-6 md:px-[clamp(1.5rem,6vw,6rem)] flex items-center gap-10 md:gap-12 overflow-x-auto no-scrollbar whitespace-nowrap border-y border-ink/10">
        {[
          { num: '18+', label: 'Collections' },
          { num: '200+', label: 'Products' },
          { num: '5', label: 'Materials' },
          { num: '100%', label: 'Handcrafted' },
        ].map((s, i) => (
          <div key={s.label} className="flex items-center gap-10 md:gap-12 flex-shrink-0">
            {i > 0 && <div className="w-[1px] h-8 md:h-10 bg-ink/20" />}
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl md:text-2xl text-ink leading-none">{s.num}</span>
              <span className="text-[9px] md:text-[10px] font-bold text-ink/60 uppercase tracking-widest">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ── SHOP GRID ── */}
      <section id="shop-grid" className="bg-cream min-h-screen py-16 md:py-24 px-4 md:px-[clamp(1.5rem,6vw,6rem)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12 mb-12 md:mb-20 border-b border-border pb-12">
           <div className="space-y-4">
              <h2 className="font-display font-bold text-5xl md:text-8xl tracking-tight text-ink leading-none">
                 The<br/>Collection.
              </h2>
              <p className="text-muted text-base md:text-lg font-medium">Browse our full range of mastercrafted items.</p>
           </div>
           
           <div className="flex flex-col gap-6 items-start md:items-end w-full md:w-auto">
              <div className="flex gap-2 w-full overflow-x-auto no-scrollbar md:flex-wrap md:justify-end pb-4 md:pb-0">
                 <button 
                   onClick={() => setSelectedCategory(null)}
                   className={`flex-shrink-0 px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${!selectedCategory ? 'bg-ink text-cream shadow-[4px_4px_0_0_var(--gold)] translate-x-[-1px] translate-y-[-1px]' : 'bg-white border border-border text-muted hover:border-gold'}`}
                 >
                    All Metals
                 </button>
                 {categories.map(cat => (
                   <button 
                     key={cat.slug}
                     onClick={() => setSelectedCategory(cat.slug)}
                     className={`flex-shrink-0 px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${selectedCategory === cat.slug ? 'bg-ink text-cream shadow-[4px_4px_0_0_var(--gold)] translate-x-[-1px] translate-y-[-1px]' : 'bg-white border border-border text-muted hover:border-gold'}`}
                   >
                      {cat.name}
                   </button>
                 ))}
              </div>
              <span className="text-[10px] font-bold text-muted uppercase tracking-[0.2em]">
                 Showing {displayedProducts.length} items
              </span>
           </div>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-16 overflow-x-auto md:overflow-visible no-scrollbar pb-12 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
           <AnimatePresence mode="popLayout">
              {displayedProducts.map((product, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={product.id}
                  onClick={() => onProductClick(product)}
                  className="group cursor-pointer flex-shrink-0 w-[85vw] md:w-auto"
                >
                   <div className="relative aspect-[4/5] bg-sand overflow-hidden border border-border mb-6 group-hover:border-gold transition-colors">
                      <div className="absolute inset-0 bg-ink/5 group-hover:bg-transparent transition-colors z-10" />
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {product.is_new && (
                        <div className="absolute top-4 left-4 z-20 bg-gold text-ink text-[8px] font-black uppercase tracking-widest px-3 py-1">
                           New
                        </div>
                      )}
                      <div className="absolute bottom-4 right-4 z-20 w-12 h-12 bg-white border border-border flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                         <ChevronRight size={18} />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <div className="flex justify-between items-start gap-4">
                         <h3 className="font-display font-bold text-xl text-ink leading-tight flex-1">
                            {product.name}
                         </h3>
                         <span className="font-mono text-sm font-black text-ink">
                            ₹{(product.price / 100).toLocaleString('en-IN')}
                         </span>
                      </div>
                      <p className="text-[10px] font-bold text-muted uppercase tracking-[0.2em]">
                         {product.category.name}
                      </p>
                      <p className="text-xs text-muted/60 line-clamp-2 italic font-serif">
                         {product.short_description}
                      </p>
                   </div>
                </motion.div>
              ))}
           </AnimatePresence>
        </div>

        {displayedProducts.length === 0 && (
          <div className="py-40 text-center border-2 border-dashed border-border">
             <Search className="mx-auto text-muted mb-6 opacity-20" size={64} />
             <p className="font-serif italic text-2xl text-muted">We couldn't find items in this category.</p>
          </div>
        )}
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-ink py-32 px-[clamp(1.5rem,6vw,6rem)] relative overflow-hidden">
         <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] rounded-full bg-radial-gradient from-gold/10 to-transparent pointer-events-none" />
         
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="space-y-6">
               <h2 className="font-display font-bold text-4xl md:text-7xl text-cream leading-none tracking-tight">
                  Can't find<br/>
                  <span className="text-gold italic">what you need?</span>
               </h2>
               <p className="text-muted text-lg max-w-lg">
                  We curate custom collections and bespoke gift sets. Tell us what you're looking for and we'll forge it for you.
               </p>
            </div>
            
            <button 
              onClick={onContactSelect}
              className="group relative bg-gold text-ink px-12 py-5 text-sm font-black uppercase tracking-widest whitespace-nowrap transition-all hover:bg-cream hover:shadow-[8px_8px_0_0_var(--gold)] hover:translate-x-[-4px] hover:translate-y-[-4px]"
            >
               Get In Touch →
            </button>
         </div>
      </section>

      <Footer />
    </div>
  );
}

