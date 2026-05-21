import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function ImagePlane({ texture }) {

  const meshRef = useRef();

  useFrame(() => {

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
    }
  });

  return (

    <mesh ref={meshRef}>

      <planeGeometry args={[4, 4, 100, 100]} />

      <meshStandardMaterial
        map={texture}
        displacementMap={texture}
        displacementScale={0.5}
      />

    </mesh>
  );
}

export default function Viewer({ image }) {

  if (!image) return null;

  const texture = new THREE.TextureLoader().load(image);

  return (

    <div className="w-full h-[600px] mt-10 rounded-2xl overflow-hidden border border-cyan-500">

      <Canvas camera={{ position: [0, 0, 5] }}>

        <ambientLight intensity={1.5} />

        <directionalLight position={[2, 2, 5]} intensity={2} />

        <ImagePlane texture={texture} />

        <OrbitControls />

        <Environment preset="city" />

      </Canvas>

    </div>
  );
}