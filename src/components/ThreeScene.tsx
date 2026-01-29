"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, useAnimations, Sky } from "@react-three/drei";
import * as THREE from "three";

type ModelType = "box" | "glb";

interface TexturedObjectProps {
  texture: THREE.Texture | null;
}

function TexturedBox({ texture }: TexturedObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  useEffect(() => {
    if (materialRef.current && texture) {
      materialRef.current.map = texture;
      materialRef.current.needsUpdate = true;
    }
  }, [texture]);

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshStandardMaterial
        ref={materialRef}
        map={texture}
        color={texture ? "#ffffff" : "#888888"}
      />
    </mesh>
  );
}

function TexturedGLB({ texture }: TexturedObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/geopage-abc-baked.glb");
  const { actions, names } = useAnimations(animations, groupRef);

  // Play all animations on mount
  useEffect(() => {
    console.log(names);
    actions[names[0]]?.reset().play();
  }, [actions, names]);

  // Apply texture to all meshes in the model
  useEffect(() => {
    if (texture) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (child.material instanceof THREE.MeshStandardMaterial) {
            child.material.map = texture;
            child.material.needsUpdate = true;
          } else {
            child.material = new THREE.MeshStandardMaterial({
              map: texture,
              color: "#ffffff",
            });
          }
        }
      });
    }
  }, [texture, scene]);

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

// Preload the model
useGLTF.preload("/geopage-abc-baked.glb");

interface ThreeSceneProps {
  texture: THREE.Texture | null;
}

export default function ThreeScene({ texture }: ThreeSceneProps) {
  const [modelType, setModelType] = useState<ModelType>("glb");

  return (
    <div className="w-full h-full relative">
      {/* Model Selector */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <button
          onClick={() => setModelType("box")}
          className={`px-3 py-1 rounded text-sm ${
            modelType === "box"
              ? "bg-white text-black"
              : "bg-black/50 text-white hover:bg-black/70"
          }`}
        >
          Box
        </button>
        <button
          onClick={() => setModelType("glb")}
          className={`px-3 py-1 rounded text-sm ${
            modelType === "glb"
              ? "bg-white text-black"
              : "bg-black/50 text-white hover:bg-black/70"
          }`}
        >
          Book GLB
        </button>
      </div>

      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 15]} intensity={10} />
        {modelType === "box" ? (
          <TexturedBox texture={texture} />
        ) : (
          <TexturedGLB texture={texture} />
        )}
        <OrbitControls enableZoom={true} enablePan={true} />
      </Canvas>
    </div>
  );
}
