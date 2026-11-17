import type { Variants } from "motion/react";

/** Fade up — used for section entry reveals */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/** Fade in — used for gentle opacity reveals */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/** Stagger container — orchestrates child animations */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

/** Stagger container — slower stagger for feature cards */
export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

/** Card slide-in with subtle scale */
export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/** Cloth drop — the fabric unfurl animation (cloth overlay) */
export const clothDrop: Variants = {
  closed: {
    y: "0%",
    scaleY: 1,
    opacity: 1,
    rotateX: 0,
  },
  open: {
    y: "105%",
    scaleY: 0.92,
    opacity: 0,
    rotateX: 3,
    transition: {
      duration: 1.1,
      ease: [0.6, 0.05, 0.01, 0.99],
    },
  },
};

/** Reduced-motion cloth drop — simple fade */
export const clothDropReduced: Variants = {
  closed: { opacity: 1 },
  open: {
    opacity: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

/** Content revealed after cloth drops */
export const revealContent: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: 0.4,
    },
  },
};

/** Reduced-motion reveal content */
export const revealContentReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, delay: 0.2 },
  },
};

/** Hero wordmark entrance */
export const heroWordmark: Variants = {
  hidden: { opacity: 0, letterSpacing: "0.3em", y: -20 },
  visible: {
    opacity: 1,
    letterSpacing: "0.15em",
    y: 0,
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/** Hero tagline entrance */
export const heroTagline: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.5, ease: "easeOut" },
  },
};

/** Touch prompt pulse */
export const touchPrompt: Variants = {
  rest: { scale: 1, opacity: 0.8 },
  pulse: {
    scale: [1, 1.06, 1],
    opacity: [0.8, 1, 0.8],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
  },
};
