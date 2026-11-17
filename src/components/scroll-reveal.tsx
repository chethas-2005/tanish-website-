"use client";

import { useRef, type ReactNode } from "react";
import React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePreferReducedMotion } from "@/lib/use-reduced-motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Delay before the reveal starts (seconds) */
  delay?: number;
  /** How far the element travels upward during reveal (px) */
  distance?: number;
}

/**
 * Scroll-linked progressive reveal.
 * Maps scrollYProgress [0→0.4] → opacity [0→1] and y [distance→0].
 * The animation is tied to actual scroll position, not just a one-shot trigger.
 * Reduced-motion: simple fade-in when element enters viewport.
 */
export function ScrollReveal({
  children,
  className = "",
  style,
  delay = 0,
  distance = 50,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePreferReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.4"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [distance, 0]);

  if (prefersReduced) {
    return (
      <motion.div
        ref={ref}
        className={className}
        style={style}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, delay }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ opacity, y, willChange: "opacity, transform", ...style }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered scroll reveal for a group of children.
 * Each child is individually revealed as it comes into view.
 */
interface ScrollRevealGroupProps {
  children: ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
}

export function ScrollRevealGroup({
  children,
  className = "",
  itemClassName = "",
  staggerDelay = 0.12,
}: ScrollRevealGroupProps) {
  const prefersReduced = usePreferReducedMotion();

  return (
    <div className={className}>
      {children.map((child, i) => (
        <ScrollReveal
          key={i}
          className={itemClassName}
          delay={prefersReduced ? i * 0.08 : 0}
          distance={40}
        >
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
}
