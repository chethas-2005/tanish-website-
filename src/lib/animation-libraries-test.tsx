"use client";

import React, { useEffect, useRef } from "react";
// 1. GSAP + ScrollTrigger verification
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// 2. Three.js + React Three Fiber + Drei verification
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

// 3. Lottie verification
import { Lottie } from "lottie-react";

// 4. Motion verification (already in project)
import { motion } from "motion/react";

/**
 * Verification test component to ensure all animation libraries:
 * - Import without TypeScript or bundle errors
 * - GSAP ScrollTrigger registers without issues
 * - React Three Fiber Canvas and Drei elements type-check cleanly
 * - Lottie component is fully recognized
 * - Motion continues to work seamlessly alongside them
 *
 * NOTE: This component is purely for verification and not mounted on live pages.
 */
export function AnimationLibrariesTest() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Confirm ScrollTrigger registration
    gsap.registerPlugin(ScrollTrigger);

    if (boxRef.current) {
      gsap.to(boxRef.current, {
        x: 100,
        duration: 1,
        scrollTrigger: {
          trigger: boxRef.current,
          start: "top center",
        },
      });
    }
  }, []);

  return (
    <div className="hidden">
      {/* GSAP test ref */}
      <div ref={boxRef} />

      {/* Motion test */}
      <motion.div animate={{ opacity: 1 }} />

      {/* Lottie test component */}
      <Lottie src={{ v: "5.5.7", fr: 30, ip: 0, op: 30, w: 100, h: 100, nm: "test", layers: [] }} loop={true} />

      {/* R3F Canvas test */}
      <div style={{ width: 100, height: 100 }}>
        <Canvas>
          <ambientLight intensity={0.5} />
          <Float>
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={new THREE.Color("#B8960C")} />
            </mesh>
          </Float>
          <OrbitControls />
        </Canvas>
      </div>
    </div>
  );
}
