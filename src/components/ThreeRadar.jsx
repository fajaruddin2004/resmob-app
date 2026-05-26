import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Ring, Line, Text } from '@react-three/drei';
import * as THREE from 'three';

// 3D Scanner Sweep
const Scanner = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z -= 0.02; // Rotate clockwise
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0.01]}>
      <circleGeometry args={[5, 64, 0, Math.PI / 4]} />
      <meshBasicMaterial
        color="#d4af37"
        transparent
        opacity={0.15}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
};

// Map Points (Incidents)
const IncidentMarkers = ({ hotspots }) => {
  return hotspots.map((spot, i) => {
    // Convert arbitrary lat/lng to radar coordinates (simple projection)
    // -4.01 is roughly center.
    const x = (spot.lng - 122.5) * 2;
    const y = (spot.lat + 4.01) * 2;
    
    // Scale size by count
    const scale = 0.1 + (spot.count * 0.05);
    
    return (
      <group key={i} position={[x, y, 0.1]}>
        <Sphere args={[scale, 16, 16]}>
          <meshStandardMaterial 
            color={spot.count > 3 ? '#e11d48' : '#d4af37'} 
            emissive={spot.count > 3 ? '#e11d48' : '#d4af37'}
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
        {/* Simple Label */}
        <Text
          position={[0, -0.3, 0]}
          fontSize={0.2}
          color="#111827"
          anchorX="center"
          anchorY="middle"
        >
          {spot.nama}
        </Text>
      </group>
    );
  });
};

const RadarBase = () => {
  return (
    <group>
      {/* Dark Elegant Base Plate */}
      <mesh position={[0, 0, -0.1]}>
        <circleGeometry args={[5.2, 64]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} metalness={0.2} />
      </mesh>
      
      {/* Outer Gold Ring */}
      <Ring args={[5, 5.05, 64]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#d4af37" />
      </Ring>
      
      {/* Inner Rings */}
      <Ring args={[3.5, 3.52, 64]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#d4af37" transparent opacity={0.3} />
      </Ring>
      <Ring args={[2, 2.02, 64]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#d4af37" transparent opacity={0.3} />
      </Ring>
      
      {/* Crosshairs */}
      <Line points={[[-5, 0, 0], [5, 0, 0]]} color="#d4af37" opacity={0.2} transparent lineWidth={1} />
      <Line points={[[0, -5, 0], [0, 5, 0]]} color="#d4af37" opacity={0.2} transparent lineWidth={1} />
    </group>
  );
};

export default function ThreeRadar({ reports = [] }) {
  // Aggregate reports by polres to create hotspots
  const hotspots = useMemo(() => {
    if (!reports.length) return [];
    
    const aggregated = {};
    reports.forEach(r => {
      const polres = r.polres_nama || 'Unknown';
      if (!aggregated[polres]) {
        // Assign some dummy coordinates based on name for visual spread
        let lat = -4.0;
        let lng = 122.0;
        if (polres.includes('Kendari')) { lat = -3.99; lng = 122.51; }
        else if (polres.includes('Baubau')) { lat = -5.46; lng = 122.62; }
        else if (polres.includes('Kolaka')) { lat = -4.05; lng = 121.60; }
        else { lat = -4.0 + (Math.random() * 2 - 1); lng = 122.0 + (Math.random() * 2 - 1); }
        
        aggregated[polres] = { nama: polres, lat, lng, count: 0 };
      }
      aggregated[polres].count += 1;
    });
    
    return Object.values(aggregated);
  }, [reports]);

  // If no hotspots, provide dummy ones for visual
  const displaySpots = hotspots.length ? hotspots : [
    { nama: 'Polresta Kendari', lat: -3.99, lng: 122.51, count: 5 },
    { nama: 'Polres Baubau', lat: -5.46, lng: 122.62, count: 2 },
    { nama: 'Polres Kolaka', lat: -4.05, lng: 121.60, count: 1 }
  ];

  return (
    <div className="w-full h-[400px] bg-tactical-panel rounded-lg shadow-3d border border-tactical-border overflow-hidden relative">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-sm font-bold text-tactical-dark tracking-wider flex items-center">
          <span className="w-2 h-2 rounded-full bg-polri-gold mr-2 animate-pulse"></span>
          RADAR PEMANTAUAN 3D
        </h3>
        <p className="text-xs text-tactical-muted mt-1 font-mono">STATUS: AKTIF | MODE: EKSKLUSIF</p>
      </div>
      
      <Canvas camera={{ position: [0, -6, 5], fov: 60 }}>
        {/* Elegant Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#d4af37" />
        
        {/* Radar Components */}
        <RadarBase />
        <Scanner />
        <IncidentMarkers hotspots={displaySpots} />
        
        {/* Controls - limit angle so we don't look from bottom */}
        <OrbitControls 
          enableZoom={true} 
          enablePan={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 2.2}
          minDistance={3}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
}
