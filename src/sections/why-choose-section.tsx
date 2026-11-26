"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StitchHeading } from "@/components/stitch-heading";
import TrueFocus from "@/components/TrueFocus";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhyChooseRevealed } from "@/sections/why-choose-revealed";
import SpecularButton from "@/components/SpecularButton";
import { useIsTouch, useNoWebGL2 } from "@/hooks/useIsTouch";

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
      <div className="pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-10 md:pb-12 px-6 section-bg">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section header */}
          <ScrollReveal className="text-center mb-10 sm:mb-12 md:mb-14">
            <div className="flex items-center justify-center gap-4 mb-4 sm:mb-5">
              <span className="block w-12 h-px bg-gold/50" />
              <span
                className="label-who-we-serve text-soft-taupe"
                style={{
                  fontFamily: 'var(--font-pinyon), "Pinyon Script", "Snell Roundhand", cursive',
                  fontWeight: 400,
                  fontSize: 'clamp(1.3rem, 1.6vw, 1.8rem)',
                  letterSpacing: '0',
                  textTransform: 'none',
                }}
              >
                Who We Serve
              </span>
              <span className="block w-12 h-px bg-gold/50" />
            </div>
            <StitchHeading as="h2" size="lg" center variant="maroon" className="sector-heading">
              <TrueFocus
                sentence="Uniforms for Every Sector"
                separator=" "
                manualMode={false}
                blurAmount={2}
                borderColor="#8B302E"
                glowColor="rgba(139, 48, 46, 0.14)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.5}
                fontFamily='var(--font-cormorant), "Cormorant Garamond", Georgia, serif'
                fontWeight={500}
                fontSize="inherit"
              />
            </StitchHeading>
          </ScrollReveal>

          {/* Highlight messaging block replacing old 4 stream cards */}
          <ScrollReveal className="my-8 md:my-12 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
            <h3
              className="sector-subtitle text-dark-linen text-center mb-6"
              style={{
                fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
                fontWeight: 500,
                fontSize: "clamp(24px, 3.5vw, 48px)",
                lineHeight: 1.25,
                color: "#7A3B3E",
              }}
            >
              Different Industries. One Trusted Uniform Partner.
            </h3>
            <p
              className="sector-intro mx-auto leading-relaxed text-center"
              style={{
                fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
                fontWeight: 400,
                fontSize: "clamp(0.9rem, 1.3vw, 1.15rem)",
                lineHeight: 1.65,
                maxWidth: "720px",
                color: "rgba(92, 61, 46, 0.78)",
              }}
            >
              Every industry has its own requirements. We create uniforms tailored to the people, purpose, and personality of your organization.
            </p>
          </ScrollReveal>

          {/* Explore button */}
          <ScrollReveal className="mt-8 sm:mt-9 md:mt-10 flex justify-center">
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
                  className="label-exclusive-heritage text-warm-brown"
                  style={{
                    fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                  }}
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
