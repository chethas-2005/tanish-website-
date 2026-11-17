"use client";

import { useReducedMotion } from "motion/react";

/**
 * Custom hook wrapping Motion's useReducedMotion.
 * Returns true if the user prefers reduced motion.
 * All animation components should check this.
 */
export function usePreferReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  return prefersReduced ?? false;
}
