"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StitchHeading } from "@/components/stitch-heading";
import TrueFocus from "@/components/TrueFocus";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ProcessRevealed } from "@/sections/process-revealed";
import { staggerContainer, cardReveal } from "@/lib/animation-variants";
import SpecularButton from "@/components/SpecularButton";
import { useIsTouch, useNoWebGL2 } from "@/hooks/useIsTouch";

const processSteps = [
  {
    number: "01",
    title: "Understand",
    tagline: "Understanding your needs",
    body: "We understand your organisation's uniform requirements.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3 C7.925 3 3 7.925 3 14 C3 20.075 7.925 25 14 25 C20.075 25 25 20.075 25 14 C25 7.925 20.075 3 14 3Z"
          stroke="#5C3D2E" strokeWidth="1.3" fill="rgba(92,61,46,0.08)" />
        <path d="M14 10 L14 14 L17 17" stroke="#5C3D2E" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Measure",
    tagline: "See it before you commit",
    body: "Our team visits your location and takes individual measurements.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="20" height="20" rx="2" stroke="#5C3D2E" strokeWidth="1.3" fill="rgba(92,61,46,0.08)" />
        <path d="M4 14 L24 14 M14 4 L14 24" stroke="#5C3D2E" strokeWidth="0.8" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Fabric & Design",
    tagline: "Accuracy at scale",
    body: "We finalise fabrics, colours, designs and specifications.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 22 L22 6 M6 6 L12 12 M22 22 L16 16" stroke="#5C3D2E" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="7" cy="7" r="3" stroke="#5C3D2E" strokeWidth="1.2" fill="rgba(92,61,46,0.1)" />
        <circle cx="21" cy="21" r="3" stroke="#5C3D2E" strokeWidth="1.2" fill="rgba(92,61,46,0.1)" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Stitch",
    tagline: "Stitch by stitch perfection",
    body: "Uniforms are professionally cut and stitched according to measurements.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 14 C5 14 9 8 14 8 C19 8 23 14 23 14 C23 14 19 20 14 20 C9 20 5 14 5 14Z"
          stroke="#5C3D2E" strokeWidth="1.3" fill="rgba(92,61,46,0.08)" />
        <circle cx="14" cy="14" r="3" stroke="#5C3D2E" strokeWidth="1.3" fill="rgba(92,61,46,0.15)" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Deliver",
    tagline: "On time, every time",
    body: "Quality-checked uniforms are delivered to your organisation.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="8" width="18" height="14" rx="2" stroke="#5C3D2E" strokeWidth="1.3" fill="rgba(92,61,46,0.08)" />
        <path d="M21 11 L25 14 L25 20 L21 22" stroke="#5C3D2E" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="24" r="2" stroke="#5C3D2E" strokeWidth="1.2" fill="rgba(92,61,46,0.15)" />
        <circle cx="17" cy="24" r="2" stroke="#5C3D2E" strokeWidth="1.2" fill="rgba(92,61,46,0.15)" />
      </svg>
    ),
  },
];

/**
 * PAGE 3 — "Our Process" front page.
 * Opens PAGE 6 ("Detailed Process") as a separate, full-screen, hidden second-layer page on Explore.
 */
export function OurProcessSection() {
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
    <div id="our-process" className="relative w-full">
      {/* ── Page 3 Content (Main Flow) ── */}
      <div className="py-20 md:py-28 px-6 section-bg">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section header */}
          <ScrollReveal className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="block w-12 h-px bg-warm-brown/30" />
              <span
                className="text-xs tracking-[0.3em] uppercase text-soft-taupe"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                How We Work
              </span>
              <span className="block w-12 h-px bg-warm-brown/30" />
            </div>
            <StitchHeading as="h2" size="lg" center>
              <TrueFocus
                sentence="Our Process"
                separator=" "
                manualMode={false}
                blurAmount={2}
                borderColor="#B89528"
                glowColor="rgba(184, 149, 40, 0.14)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.5}
              />
            </StitchHeading>
            <p
              className="mt-6 text-warm-brown/65 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Five carefully considered stages — from first conversation to final delivery.
              Transparent, thorough, and proven over 55 years.
            </p>
          </ScrollReveal>

          {/* Process cards — horizontal scroll on mobile, grid on desktop */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                variants={cardReveal}
                className="flex flex-col gap-3 rounded-xl p-5 border relative overflow-hidden group"
                style={{
                  background: "rgba(255,255,255,0.55)",
                  borderColor: "rgba(92,61,46,0.15)",
                }}
              >
                {/* Step number — vintage letterpress / stamped numeral */}
                <span
                  className="absolute top-3 right-3 text-[3.25rem] font-bold text-[#B8960C]/40 group-hover:text-[#B8960C]/65 transition-colors duration-300 leading-none select-none pointer-events-none"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    textShadow: "1px 1px 0px rgba(255,255,255,0.85), -0.5px -0.5px 0px rgba(92,61,46,0.25)",
                  }}
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(92,61,46,0.07)" }}
                >
                  {step.icon}
                </div>

                {/* Text */}
                <div>
                  <p
                    className="text-xs font-medium tracking-wider uppercase text-gold mb-1"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Step {step.number}
                  </p>
                  <h3
                    className="text-base font-semibold text-warm-brown mb-1"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-xs italic text-soft-taupe mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {step.tagline}
                  </p>
                  <p
                    className="text-xs text-warm-brown/55 leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {step.body}
                  </p>
                </div>

                {/* Connector arrow (not last item) */}
                {i < processSteps.length - 1 && (
                  <div
                    className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block"
                    aria-hidden="true"
                  >
                    <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                      <path d="M2 2 L6 7 L2 12" stroke="#B8960C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom note */}
          <ScrollReveal className="mt-12 text-center">
            <p
              className="text-xs text-warm-brown/45 tracking-wider"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Typical turnaround for bulk orders: 10–21 working days · Rush orders available on request
            </p>
          </ScrollReveal>

          {/* Explore button */}
          <ScrollReveal className="mt-8 flex justify-center" style={{ padding: "24px" }}>
            <SpecularButton
              size="lg"
              radius={9999}
              tint="#ffffff"
              tintOpacity={0.08}
              textColor="#5C3D2E"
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
              Explore Our Process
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

      {/* ── PAGE 6: Hidden Second-Layer Page (Full-screen overlay on Explore) ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="process-detailed"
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
                  borderColor: "rgba(92, 61, 46, 0.35)",
                  background: "rgba(255, 255, 255, 0.75)",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5C3D2E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:-translate-x-1"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span
                  className="text-xs tracking-[0.2em] uppercase font-semibold text-warm-brown"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Back
                </span>
              </button>
            </div>

            {/* Page 6 Content */}
            <div className="relative z-10">
              <ProcessRevealed />
            </div>

            {/* Bottom Back Button */}
            <div className="w-full flex items-center justify-center pb-16 pt-4 relative z-20">
              <button
                type="button"
                onClick={handleClose}
                className="group flex items-center justify-center gap-3 px-8 py-3.5 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer shadow-md"
                style={{
                  borderColor: "rgba(92, 61, 46, 0.35)",
                  background: "rgba(255, 255, 255, 0.8)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5C3D2E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:-translate-x-1"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span
                  className="text-xs sm:text-sm tracking-[0.24em] uppercase font-semibold text-warm-brown"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Back to Process
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
