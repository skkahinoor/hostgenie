import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const { positions, colors } = useMemo(() => {
    const count = 400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    const colorPalette = [
      new THREE.Color('#a855f7'),
      new THREE.Color('#3b82f6'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#ec4899'),
    ];
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.008;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}

function GlowOrbs() {
  const orb1Ref = useRef<THREE.Mesh>(null);
  const orb2Ref = useRef<THREE.Mesh>(null);
  const orb3Ref = useRef<THREE.Mesh>(null);
  const orb4Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (orb1Ref.current) {
      orb1Ref.current.position.x = Math.sin(time * 0.4) * 10;
      orb1Ref.current.position.y = Math.cos(time * 0.3) * 5;
    }
    
    if (orb2Ref.current) {
      orb2Ref.current.position.x = Math.cos(time * 0.35) * 8;
      orb2Ref.current.position.y = Math.sin(time * 0.5) * 6;
    }
    
    if (orb3Ref.current) {
      orb3Ref.current.position.x = Math.sin(time * 0.6 + 2) * 9;
      orb3Ref.current.position.y = Math.cos(time * 0.4 + 1) * 4;
    }

    if (orb4Ref.current) {
      orb4Ref.current.position.x = Math.cos(time * 0.5 + 3) * 7;
      orb4Ref.current.position.y = Math.sin(time * 0.45 + 2) * 5;
    }
  });

  return (
    <>
      <mesh ref={orb1Ref} position={[0, 0, -8]}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.2}
        />
      </mesh>
      <mesh ref={orb2Ref} position={[0, 0, -12]}>
        <sphereGeometry args={[3, 32, 32]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.15}
        />
      </mesh>
      <mesh ref={orb3Ref} position={[0, 0, -6]}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.18}
        />
      </mesh>
      <mesh ref={orb4Ref} position={[0, 0, -10]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial
          color="#ec4899"
          transparent
          opacity={0.12}
        />
      </mesh>
    </>
  );
}

function AnimatedRings() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {[...Array(5)].map((_, i) => (
        <mesh key={i} rotation={[0, 0, 0]} position={[0, 0, -15 - i * 2]}>
          <ringGeometry args={[4 + i, 4.1 + i, 64]} />
          <meshBasicMaterial
            color={['#a855f7', '#3b82f6', '#06b6d4', '#ec4899', '#8b5cf6'][i]}
            transparent
            opacity={0.1 - i * 0.015}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

interface GridBackgroundProps {
  showParticles?: boolean;
  showOrbs?: boolean;
}

export default function GridBackground({ 
  showParticles = true, 
  showOrbs = true 
}: GridBackgroundProps) {
  return (
    <div className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#a855f7" />
        <pointLight position={[-10, -10, -5]} intensity={0.6} color="#3b82f6" />
        <pointLight position={[0, 10, -5]} intensity={0.6} color="#06b6d4" />
        
        {showParticles && <FloatingParticles />}
        {showOrbs && <GlowOrbs />}
        <AnimatedRings />
      </Canvas>
    </div>
  );
}
