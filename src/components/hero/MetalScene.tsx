import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, ContactShadows, PerspectiveCamera, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useForgeStore } from '@/store/useForgeStore';

function MetalObject({ 
  position, 
  textureUrl, 
  index, 
  state,
  scale = 1.8
}: { 
  position: [number, number, number], 
  textureUrl: string,
  index: number,
  state: string,
  scale?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(textureUrl);

  useFrame((stateCtx) => {
    if (!meshRef.current) return;
    const time = stateCtx.clock.getElapsedTime();
    
    // Idle float
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      position[1] + Math.sin(time * 0.8 + index) * 0.2,
      0.02
    );
    
    // Subtle wobbling
    meshRef.current.rotation.z = Math.sin(time * 0.5 + index) * 0.05;
    meshRef.current.rotation.y = Math.cos(time * 0.3 + index) * 0.05;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh 
        ref={meshRef} 
        position={position}
        scale={state === 'OPEN' ? scale : 0}
      >
        <circleGeometry args={[1, 64]} />
        <meshStandardMaterial 
          map={texture}
          transparent
          side={THREE.DoubleSide}
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
}

export default function MetalScene() {
  const { mouse, camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const { state } = useForgeStore();

  useFrame((stateCtx) => {
    if (!groupRef.current) return;
    const time = stateCtx.clock.getElapsedTime();
    
    // Camera dolly effect on reveal
    if (state === 'OPEN') {
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7, 0.03);
    } else {
      camera.position.z = 12;
    }

    // Parallax mouse interaction
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.2, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.2, 0.05);
    
    // Subtle breathing scale
    const s = 1 + Math.sin(time * 0.5) * 0.01;
    groupRef.current.scale.set(s, s, s);
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={35} />
      
      <Environment preset="studio" />
      
      <group ref={groupRef}>
        {/* Brass Product - Central */}
        <MetalObject 
          position={[0, 0, 0]} 
          textureUrl="https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=900&q=85" 
          index={0} 
          state={state}
          scale={2.2}
        />
        
        {/* Copper Product */}
        <MetalObject 
          position={[-3.5, -1, -2]} 
          textureUrl="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=900&q=85" 
          index={1} 
          state={state}
          scale={1.5}
        />
        
        {/* Steel Product */}
        <MetalObject 
          position={[3.5, 1, -1]} 
          textureUrl="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&q=85" 
          index={2} 
          state={state}
          scale={1.6}
        />
      </group>

      {/* Atmospheric God Rays */}
      <mesh position={[0, 0, -5]} rotation={[0, 0, 0.5]}>
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial 
          color="#C8922A"
          transparent
          opacity={0.03}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <spotLight position={[10, 10, 10]} intensity={4} color="#ffffff" castShadow />
      <ambientLight intensity={0.2} />

      <ContactShadows 
         position={[0, -3.5, 0]} 
         opacity={0.4} 
         scale={20} 
         blur={2.5} 
         far={8} 
      />
    </>
  );
}

