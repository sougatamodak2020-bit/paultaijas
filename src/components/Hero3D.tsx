import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, MeshReflectorMaterial, ContactShadows } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';

function FloatingMetal({ position, color, speed = 1 }: { position: [number, number, number], color: string, speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.005 * speed;
    meshRef.current.rotation.y += 0.005 * speed;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.1;
  });

  return (
    <Float speed={2 * speed} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <torusKnotGeometry args={[0.5, 0.15, 128, 32]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={40}
          roughness={0.1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color={color}
          metalness={1}
          mirror={1}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-kansa-50">
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-start px-24">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
           className="max-w-3xl"
        >
          <div className="flex items-center gap-4 text-peetal-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-8">
            <span className="w-12 h-px bg-peetal-400/40"></span>
            Heritage Series 01
          </div>
          <h1 className="text-[clamp(4rem,12vw,10rem)] leading-[0.85] font-serif tracking-tighter text-kansa-900">
            Kansa<br/>
            <span className="italic text-tamra-600">Kriti.</span>
          </h1>
          <p className="max-w-sm text-sm leading-relaxed opacity-60 font-light mt-8 text-kansa-900">
            Hand-forged bell metal utilizing a lost-wax process refined over six centuries. 
            A resonant alloy of copper and tin, quenched in the primordial hearth.
          </p>
          <div className="flex gap-6 mt-12 pointer-events-auto">
             <button className="glass-button">Acquire Piece</button>
             <button className="px-10 py-4 border border-kansa-900/20 text-kansa-900 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-kansa-900 hover:text-kansa-50 transition-all duration-500">
                The Forge
             </button>
          </div>
        </motion.div>
      </div>

      <Canvas dpr={[1, 2]} shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <FloatingMetal position={[-2, 1, 0]} color="#B87333" speed={0.8} /> {/* Tamra */}
          <FloatingMetal position={[2, -1, 1]} color="#D4AF37" speed={1.2} /> {/* Peetal */}
          <FloatingMetal position={[0, 0, -2]} color="#E6E1D6" speed={0.5} />  {/* Kansa */}
          
          <ContactShadows 
            position={[0, -2, 0]} 
            opacity={0.2} 
            scale={10} 
            blur={2.5} 
            far={4.5} 
          />
        </Suspense>
      </Canvas>
    </section>
  );
}
