"use client";

import { motion } from "motion/react";
import { usePreferReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Animated scroll-down indicator for the hero section.
 * Bouncing chevron animation that fades out as user scrolls.
 */
export function ScrollIndicator() {
  const prefersReduced = usePreferReducedMotion();

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <motion.span
        className="text-xs tracking-widest uppercase text-warm-brown/60"
        style={{ fontFamily: "var(--font-inter)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        Scroll
      </motion.span>

      {/* Stitch line above chevron */}
      <motion.div
        className="flex flex-col items-center gap-0.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="block w-px bg-gold rounded-full"
            style={{ height: 6, opacity: 1 - i * 0.22 }}
          />
        ))}
      </motion.div>

      {/* Animated chevron */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={
          prefersReduced
            ? { opacity: 1, y: 0 }
            : { opacity: 1, y: [0, 8, 0] }
        }
        transition={
          prefersReduced
            ? { delay: 2.1, duration: 0.4 }
            : {
                delay: 2.1,
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <svg
          width="24"
          height="16"
          viewBox="0 0 24 16"
          fill="none"
          className="text-gold"
        >
          <path
            d="M3 3 L12 12 L21 3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 8 L12 17 L21 8"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
        </svg>
      </motion.div>
    </div>
  );
}
