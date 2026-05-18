import { useEffect, Suspense, lazy } from 'react';
import HeroShutter from './HeroShutter';
import HeroOverlay from './HeroOverlay';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'motion/react';
import { useForgeStore } from '@/store/useForgeStore';

const MetalScene = lazy(() => import('./MetalScene'));

export default function HeroContainer({ onShopNow }: { onShopNow: () => void }) {
  const { state, setOpen } = useForgeStore();

  useEffect(() => {
    if (state === 'REVEALING') {
      const timer = setTimeout(() => {
        setOpen();
      }, 1800); // Wait for shutter animation
      return () => clearTimeout(timer);
    }
  }, [state, setOpen]);

  return (
    <section className="relative h-screen w-full bg-[#050505] overflow-hidden">
      {/* Texture Layer */}
      <div className="metal-noise z-20" />

      {/* Shutter Entry */}
      <HeroShutter />

      <motion.div
        animate={{ filter: state === 'OPEN' ? 'blur(0px)' : 'blur(10px)', opacity: state === 'CLOSED' ? 0.2 : 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 h-full"
      >
        {/* 3D Scene */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#121212] to-[#050505]">
          <Canvas 
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            shadows
            dpr={[1, 2]}
          >
            <Suspense fallback={null}>
              <MetalScene />
            </Suspense>
          </Canvas>
        </div>

        {/* UI Overlay - Only show when open or revealing */}
        {(state === 'REVEALING' || state === 'OPEN') && <HeroOverlay onShopNow={onShopNow} />}
      </motion.div>
    </section>
  );
}
