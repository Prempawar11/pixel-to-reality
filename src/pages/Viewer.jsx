import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Float,
  Stars
} from "@react-three/drei";

import { useRef } from "react";
import * as THREE from "three";

function ImageMesh({ texture }) {

  const meshRef = useRef();

  useFrame(() => {

    if (meshRef.current) {

      meshRef.current.rotation.y += 0.002;

    }
  });

  return (

    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >

      <mesh ref={meshRef}>

        <planeGeometry args={[4, 4, 256, 256]} />

        <meshStandardMaterial
          map={texture}
          displacementMap={texture}
          displacementScale={0.7}
        />

      </mesh>

    </Float>
  );
}

export default function Viewer() {

  const image = localStorage.getItem("image");

  if (!image) {

    return (

      <div className="min-h-screen bg-black flex items-center justify-center text-white text-4xl">

        No Image Found

      </div>
    );
  }

  const texture = new THREE.TextureLoader().load(image);

  return (

    <div className="relative w-screen h-screen bg-black overflow-hidden">

      {/* Overlay */}

      <div className="absolute top-8 left-8 z-20">

        <h1 className="text-white text-5xl font-black">
          3D Reconstruction
        </h1>

        <p className="text-cyan-400 mt-3 text-xl">
          Interactive AI-generated scene
        </p>

      </div>

      {/* 3D Scene */}

      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>

        <color attach="background" args={["black"]} />

        <ambientLight intensity={1.5} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <pointLight
          position={[-5, -5, -5]}
          intensity={2}
          color="#22d3ee"
        />

        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        <ImageMesh texture={texture} />

        <OrbitControls
          enableZoom={true}
          autoRotate={false}
        />

        <Environment preset="city" />

      </Canvas>

    </div>
  );
}