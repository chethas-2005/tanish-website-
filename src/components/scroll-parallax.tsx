"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePreferReducedMotion } from "@/lib/use-reduced-motion";

interface ScrollParallaxProps {
  children: ReactNode;
  /** Speed multiplier — positive moves up (slower than scroll), negative reverses */
  speed?: number;
  /** Tailwind/CSS className for the outer wrapper */
  className?: string;
  /** Offset for when scroll tracking starts/ends */
  offset?: any;
}

/**
 * Wraps children in a parallax scroll container.
 * Uses useScroll + useTransform to map scrollYProgress → translateY.
 * Respects prefers-reduced-motion: if true, renders static (no parallax).
 */
export function ScrollParallax({
  children,
  speed = 0.3,
  className = "",
  offset = ["start end", "end start"],
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePreferReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  // Map scroll progress 0→1 to a y translation. Positive speed = slower scroll (moves up)
  const yRange = speed * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`${yRange}px`, `-${yRange}px`]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`${className} overflow-hidden`}>
      <motion.div
        style={{ y, willChange: "transform" }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
