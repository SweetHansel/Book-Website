"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import * as THREE from "three";
import DomPanel from "./DomPanel";
import ThreeScene from "./ThreeScene";


export default function DomTextureApp() {
  const domRef = useRef<HTMLDivElement>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const isCapturingRef = useRef(false);

  console.log("Test")

  const captureDOM = useCallback(async () => {
    console.log("captureDOM called", {
      hasRef: !!domRef.current,
      isCapturing: isCapturingRef.current
    });

    if (!domRef.current) {
      console.log("No ref, returning");
      return;
    }
    if (isCapturingRef.current) {
      console.log("Already capturing, returning");
      return;
    }

    isCapturingRef.current = true;
    try {
      console.log("Starting capture...");
      const htmlToImage = await import("html-to-image");
      console.log("html-to-image loaded");

      const canvas = await htmlToImage.toCanvas(domRef.current, {
        pixelRatio: 2,
        skipFonts: true,
      });
      console.log("Canvas created", canvas);

      const newTexture = new THREE.CanvasTexture(canvas);
      newTexture.colorSpace = THREE.SRGBColorSpace;
      newTexture.needsUpdate = true;
      setTexture(newTexture);
      console.log("Texture set successfully");
    } catch (error) {
      console.error("Failed to capture DOM:", error);
    } finally {
      isCapturingRef.current = false;
    }
  }, []);

  // Initial capture (short delay to ensure DOM is mounted)
  useEffect(() => {
    const timer = setTimeout(() => {
      captureDOM();
    }, 100);
    return () => clearTimeout(timer);
  }, [captureDOM]);

  // Set up interval for continuous updates (for animations)
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     captureDOM();
  //   }, 1000);
  //   return () => clearInterval(interval);
  // }, [captureDOM]);

  return (
    <div className="flex h-screen w-full">
      {/* Left Panel - DOM Content */}
      <div className="w-1/2 h-full border-r border-gray-200 dark:border-gray-800 overflow-auto bg-gray-50 dark:bg-gray-900">
        <DomPanel ref={domRef} onContentChange={captureDOM} />
      </div>

      {/* Right Panel - Three.js Scene */}
      <div className="w-1/2 h-full bg-black">
        <div className="absolute top-4 right-4 z-10 bg-black/50 text-white px-3 py-1 rounded text-sm">
          Drag to rotate | Scroll to zoom
        </div>
        <ThreeScene texture={texture} />
      </div>
    </div>
  );
}
