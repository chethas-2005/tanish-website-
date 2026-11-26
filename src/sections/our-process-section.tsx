"use client";

import { motion } from "motion/react";
import { StitchHeading } from "@/components/stitch-heading";
import TrueFocus from "@/components/TrueFocus";
import { ScrollReveal } from "@/components/scroll-reveal";
import { staggerContainer, cardReveal } from "@/lib/animation-variants";

const processSteps = [
  {
    number: "01",
    stepLabel: "STEP 01",
    title: "Understanding Your Needs",
    body: "We begin by understanding your organization's requirements, uniform quantities, design preferences, and budget.",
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
    stepLabel: "STEP 02",
    title: "Design & Fabric Selection",
    body: "Choose suitable fabrics, colors, styles, and branding options to create uniforms that reflect your organization's identity.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="20" height="20" rx="2" stroke="#5C3D2E" strokeWidth="1.3" fill="rgba(92,61,46,0.08)" />
        <path d="M4 14 L24 14 M14 4 L14 24" stroke="#5C3D2E" strokeWidth="0.8" />
      </svg>
    ),
  },
  {
    number: "03",
    stepLabel: "STEP 03",
    title: "Sampling & Approval",
    body: "Review the proposed uniform design, fit, and material before confirming bulk production.",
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
    stepLabel: "STEP 04",
    title: "Manufacturing & Quality Check",
    body: "Our production process focuses on consistent stitching, finishing, sizing, and quality across every order.",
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
    stepLabel: "STEP 05",
    title: "Packaging & Delivery",
    body: "Completed uniforms are organized, packed, and prepared for delivery according to the agreed order requirements.",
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
 * PAGE 3 — "Our Process" Section.
 */
export function OurProcessSection() {
  return (
    <div id="our-process" className="relative w-full">
      {/* ── Page 3 Content (Main Flow) ── */}
      <div className="pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24 px-6 section-bg">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section header */}
          <ScrollReveal className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4 sm:mb-5">
              <span className="block w-12 h-px bg-warm-brown/30" />
              <span
                className="label-how-we-work text-soft-taupe"
                style={{
                  fontFamily: 'var(--font-pinyon), "Pinyon Script", "Snell Roundhand", cursive',
                  fontWeight: 400,
                  fontSize: 'clamp(1.3rem, 1.6vw, 1.8rem)',
                  letterSpacing: '0',
                  textTransform: 'none',
                }}
              >
                How We Work
              </span>
              <span className="block w-12 h-px bg-warm-brown/30" />
            </div>
            <StitchHeading as="h2" size="lg" center className="process-heading">
              <TrueFocus
                sentence="Our Process"
                separator=" "
                manualMode={false}
                blurAmount={2}
                borderColor="#B89528"
                glowColor="rgba(184, 149, 40, 0.14)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.5}
                fontFamily='var(--font-cormorant), "Cormorant Garamond", Georgia, serif'
                fontWeight={500}
                fontSize="inherit"
              />
            </StitchHeading>
            <p
              className="process-intro mt-6 text-warm-brown/75 max-w-2xl mx-auto leading-relaxed"
              style={{
                fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
                fontWeight: 400,
                fontSize: "clamp(0.85rem, 1.05vw, 1rem)",
                lineHeight: 1.65,
              }}
            >
              Five carefully considered stages — from first conversation to final delivery.
              Transparent, thorough, and proven over 55 years.
            </p>
          </ScrollReveal>

          {/* Process cards — responsive grid */}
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
                <div className="flex flex-col flex-1">
                  <p
                    className="text-xs font-semibold tracking-wider uppercase text-gold mb-1"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {step.stepLabel || `STEP ${step.number}`}
                  </p>
                  <h3
                    className="process-step-title text-warm-brown mb-2"
                    style={{
                      fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                      fontWeight: 600,
                      fontSize: "clamp(1.25rem, 1.45vw, 1.65rem)",
                      lineHeight: 1.25,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="process-step-desc text-xs text-warm-brown/65 leading-relaxed mt-auto"
                    style={{
                      fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
                      fontWeight: 400,
                      lineHeight: 1.6,
                    }}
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
        </div>
      </div>
    </div>
  );
}
