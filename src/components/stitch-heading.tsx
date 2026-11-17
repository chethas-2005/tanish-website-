"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StitchHeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  variant?: "gold" | "maroon" | "dashed";
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  center?: boolean;
}

const sizeClasses = {
  sm: "text-2xl md:text-3xl",
  md: "text-3xl md:text-4xl",
  lg: "text-4xl md:text-5xl",
  xl: "text-5xl md:text-6xl",
  "2xl": "text-6xl md:text-7xl lg:text-8xl",
};

const variantUnderlineClass = {
  gold: "stitch-underline",
  maroon: "stitch-underline stitch-underline-maroon",
  dashed: "stitch-underline stitch-dashed",
};

/**
 * Heading component styled to evoke embroidered/stitched lettering.
 * Uses Playfair Display serif font with a decorative zigzag underline
 * that mimics embroidery thread/stitching.
 */
export function StitchHeading({
  children,
  as: Tag = "h2",
  className,
  variant = "gold",
  size = "md",
  center = false,
}: StitchHeadingProps) {
  return (
    <Tag
      className={cn(
        "font-semibold leading-tight tracking-tight",
        "text-warm-brown",
        sizeClasses[size],
        center && "text-center",
        className
      )}
      style={{ fontFamily: "var(--font-playfair)" }}
    >
      <span className={variantUnderlineClass[variant]}>{children}</span>
    </Tag>
  );
}
