"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StitchHeading } from "@/components/stitch-heading";
import TrueFocus from "@/components/TrueFocus";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhyChooseRevealed } from "@/sections/why-choose-revealed";
import { staggerContainer, cardReveal } from "@/lib/animation-variants";
import SpecularButton from "@/components/SpecularButton";
import { useIsTouch, useNoWebGL2 } from "@/hooks/useIsTouch";

const streams = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 12 L16 6 L24 12 L24 26 L8 26 Z" stroke="#7A3B3E" strokeWidth="1.4" fill="rgba(122,59,62,0.1)" />
        <rect x="12" y="18" width="8" height="8" stroke="#7A3B3E" strokeWidth="1.2" fill="rgba(122,59,62,0.05)" />
        <path d="M13 12 L15 12 M17 12 L19 12 M13 15 L15 15 M17 15 L19 15" stroke="#7A3B3E" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
    heading: "Schools & Education",
    body: "Trusted by institutions for student uniforms across all grades.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="8" width="20" height="18" rx="2" stroke="#7A3B3E" strokeWidth="1.4" fill="rgba(122,59,62,0.1)" />
        <path d="M11 8 L11 5 M16 8 L16 5 M21 8 L21 5" stroke="#7A3B3E" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="16" cy="17" r="4" stroke="#7A3B3E" strokeWidth="1.2" fill="rgba(122,59,62,0.05)" />
      </svg>
    ),
    heading: "Corporate & Offices",
    body: "Professional attire for businesses and corporate environments.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 5 C9 5 5 9 5 16 C5 23 9 27 16 27 C23 27 27 23 27 16 C27 9 23 5 16 5Z" stroke="#7A3B3E" strokeWidth="1.4" fill="rgba(122,59,62,0.1)" />
        <path d="M16 11 L16 16 L20 16" stroke="#7A3B3E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 20 L13 22 M21 20 L19 22" stroke="#7A3B3E" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    heading: "Healthcare",
    body: "Comfortable, durable scrubs and medical uniforms for hospitals and clinics.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="5" y="9" width="22" height="16" rx="2" stroke="#7A3B3E" strokeWidth="1.4" fill="rgba(122,59,62,0.1)" />
        <path d="M10 14 L14 14 M18 14 L22 14 M10 18 L14 18 M18 18 L22 18 M10 22 L14 22 M18 22 L22 22" stroke="#7A3B3E" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    heading: "Industrial & Service",
    body: "Heavy-duty workwear for factories, workshops, hotels, and more.",
  },
];

/**
 * PAGE 2 — "Sector Overview" front page.
 * Opens PAGE 5 ("Detailed Sectors") as a separate, full-screen, hidden second-layer page on Explore.
 */
export function WhyChooseSection() {
  const [isOpen, setIsOpen] = useState(false);
  const scrollPosRef = useRef<number>(0);
  const isTouch = useIsTouch();
  const noWebGL2 = useNoWebGL2();

  const handleOpen = () => {
    if (typeof window !== "undefined") {
      scrollPosRef.current = window.scrollY;
    }
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // Restore scroll position after modal closes
  useEffect(() => {
    if (!isOpen && scrollPosRef.current) {
      window.scrollTo({ top: scrollPosRef.current, behavior: "instant" });
    }
  }, [isOpen]);

  // Lock body scroll while full-screen second layer is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  return (
    <div id="streams" className="relative w-full">
      {/* ── Page 2 Content (Main Flow) ── */}
      <div className="py-20 md:py-28 px-6 section-bg">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section header */}
          <ScrollReveal className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="block w-12 h-px bg-gold/50" />
              <span
                className="text-xs tracking-[0.3em] uppercase text-soft-taupe"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Who We Serve
              </span>
              <span className="block w-12 h-px bg-gold/50" />
            </div>
            <StitchHeading as="h2" size="lg" center variant="maroon">
              <TrueFocus
                sentence="Uniforms for Every Sector"
                separator=" "
                manualMode={false}
                blurAmount={2}
                borderColor="#8B302E"
                glowColor="rgba(139, 48, 46, 0.14)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.5}
              />
            </StitchHeading>
          </ScrollReveal>

          {/* Streams grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {streams.map((stream, i) => (
              <motion.div
                key={i}
                variants={cardReveal}
                className="flex flex-col items-start gap-4 rounded-xl p-6 border transition-shadow hover:shadow-md"
                style={{
                  background: "rgba(255,255,255,0.55)",
                  borderColor: "rgba(184,150,12,0.2)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(122,59,62,0.08)" }}
                >
                  {stream.icon}
                </div>
                <div>
                  <h3
                    className="text-base font-semibold text-warm-brown mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {stream.heading}
                  </h3>
                  <p
                    className="text-sm text-warm-brown/60 leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {stream.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Explore button */}
          <ScrollReveal className="mt-12 flex justify-center" style={{ padding: "24px" }}>
            <SpecularButton
              size="lg"
              radius={9999}
              tint="#ffffff"
              tintOpacity={0.08}
              textColor="#7A3B3E"
              lineColor="#B8960C"
              baseColor="#D9C38A"
              intensity={1.4}
              idleIntensity={isTouch ? 0.6 : 0.35}
              shineSize={10}
              shineFade={34}
              thickness={1.2}
              glow={1}
              followMouse={!isTouch}
              autoAnimate={isTouch}
              speed={0.5}
              proximity={250}
              onClick={handleOpen}
              className="group cursor-pointer font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.875rem",
                ...(noWebGL2 ? { border: "1px solid #D9C38A" } : {}),
              }}
            >
              Explore All Sectors
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-x-1 ml-1"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </SpecularButton>
          </ScrollReveal>
        </div>
      </div>

      {/* ── PAGE 5: Hidden Second-Layer Page (Full-screen overlay on Explore) ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="sectors-detailed"
            className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden w-screen h-screen section-bg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Shared Fabric Background Image (Identical to root layout) */}
            <div
              className="fixed inset-0 -z-10 pointer-events-none w-screen h-screen"
              style={{
                backgroundImage: "url('/new-fabric.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
              }}
              aria-hidden="true"
            />

            {/* Top Bar with Back Button */}
            <div className="sticky top-0 z-30 w-full px-6 py-4 flex items-center justify-between backdrop-blur-md border-b"
              style={{
                backgroundColor: "rgba(245, 240, 232, 0.88)",
                borderColor: "rgba(184, 150, 12, 0.25)",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="block w-8 sm:w-12 h-px bg-gold/50" />
                <span
                  className="text-xs tracking-[0.3em] uppercase font-semibold text-warm-brown"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Exclusive Heritage
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="group flex items-center gap-2.5 px-5 py-2 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer shadow-sm"
                style={{
                  borderColor: "rgba(122, 59, 62, 0.35)",
                  background: "rgba(255, 255, 255, 0.75)",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A3B3E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:-translate-x-1"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span
                  className="text-xs tracking-[0.2em] uppercase font-semibold text-muted-maroon"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Back
                </span>
              </button>
            </div>

            {/* Page 5 Content */}
            <div className="relative z-10">
              <WhyChooseRevealed />
            </div>

            {/* Bottom Back Button */}
            <div className="w-full flex items-center justify-center pb-16 pt-4 relative z-20">
              <button
                type="button"
                onClick={handleClose}
                className="group flex items-center justify-center gap-3 px-8 py-3.5 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer shadow-md"
                style={{
                  borderColor: "rgba(122, 59, 62, 0.35)",
                  background: "rgba(255, 255, 255, 0.8)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A3B3E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:-translate-x-1"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span
                  className="text-xs sm:text-sm tracking-[0.24em] uppercase font-semibold text-muted-maroon"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Back to Overview
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
