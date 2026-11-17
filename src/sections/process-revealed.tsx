"use client";

import { motion } from "motion/react";
import { ScrollReveal } from "@/components/scroll-reveal";
import TrueFocus from "@/components/TrueFocus";
import { staggerContainer, cardReveal } from "@/lib/animation-variants";

const processDetails = [
  {
    step: "01",
    title: "Consultation & Requirement Mapping",
    body:
      "We begin with a detailed consultation — understanding your institution's identity, dress code requirements, size distribution across your team, preferred fabrics, and delivery timeline. We strictly serve organisations and do not cater to individual walk-in customers.",
    detail: "Duration: 1–2 days",
  },
  {
    step: "02",
    title: "On-Site Measurement",
    body:
      "Our team visits your location to take individual measurements of every employee or student. We bring our tailoring expertise directly to your premises, ensuring every person gets a customized fit rather than a generic standard size.",
    detail: "Duration: Varies by team size",
  },
  {
    step: "03",
    title: "Fabric Selection & Design",
    body:
      "Our specialists present curated swatches aligned to your requirements and finalize colors, designs, and specifications. We prepare physical samples so you can see, touch, and approve before bulk production begins.",
    detail: "Duration: 3–5 days",
  },
  {
    step: "04",
    title: "Production & Quality Gates",
    body:
      "Master patterns are cut and skilled tailors stitch each garment according to the precise measurements. Each batch passes three quality gates: post-cutting, mid-assembly, and final inspection to guarantee consistency across large orders.",
    detail: "Variable by order volume",
  },
  {
    step: "05",
    title: "Finishing, Packaging & Delivery",
    body:
      "Completed garments are steam-pressed, inspected for appearance, labelled, and securely packed according to your specifications. Quality-checked uniforms are then delivered to your organisation exactly on schedule.",
    detail: "Duration: 1–3 days",
  },
];

/**
 * PAGE 6 — Detailed Process.
 * Formatted cleanly with heritage colors to blend seamlessly with the website fabric background.
 */
export function ProcessRevealed() {
  return (
    <section
      className="py-16 md:py-24 px-6 text-dark-linen"
      aria-label="Our Process — Details"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="block w-16 h-px bg-gold/50" />
            <span
              className="text-xs tracking-[0.3em] uppercase text-warm-brown font-semibold"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              The Inside Method
            </span>
            <span className="block w-16 h-px bg-gold/50" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-dark-linen mb-5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <span className="stitch-underline stitch-underline-maroon">
              <TrueFocus
                sentence="From Measurement to Delivery."
                separator=" "
                manualMode={false}
                blurAmount={2}
                borderColor="#B89528"
                glowColor="rgba(184, 149, 40, 0.14)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.5}
              />
            </span>
          </h2>
          <p
            className="text-warm-brown/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            A transparent, methodical process built over five decades — so you always
            know where your order is and what happens next.
          </p>
        </ScrollReveal>

        {/* Process steps */}
        <motion.div
          className="relative"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Vertical connector line */}
          <div
            className="absolute left-8 md:left-10 top-8 bottom-8 w-px hidden md:block"
            style={{ background: "linear-gradient(to bottom, rgba(184,150,12,0.6), rgba(184,150,12,0.15))" }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6">
            {processDetails.map((item, i) => (
              <motion.div
                key={i}
                variants={cardReveal}
                className="flex gap-6 md:gap-8 items-start relative p-5 rounded-xl border transition-shadow hover:shadow-md"
                style={{
                  background: "rgba(255, 255, 255, 0.75)",
                  borderColor: "rgba(184, 150, 12, 0.25)",
                  backdropFilter: "blur(6px)",
                }}
              >
                {/* Step number bubble */}
                <div
                  className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full border flex items-center justify-center z-10 shadow-sm"
                  style={{
                    background: "rgba(255, 255, 255, 0.95)",
                    borderColor: "rgba(184,150,12,0.6)",
                  }}
                >
                  <span
                    className="text-sm font-bold text-warm-brown tracking-wider"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item.step}
                  </span>
                </div>

                {/* Step content */}
                <div
                  className="flex-1 pt-2 pb-2"
                >
                  <div className="flex flex-wrap items-baseline gap-3 mb-2">
                    <h3
                      className="text-lg md:text-xl font-semibold text-warm-brown"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {item.title}
                    </h3>
                    <span
                      className="text-xs text-gold tracking-wider font-semibold"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {item.detail}
                    </span>
                  </div>
                  <p
                    className="text-warm-brown/70 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA hint */}
        <ScrollReveal className="mt-14 text-center">
          <p
            className="text-warm-brown/75 text-sm tracking-wider font-medium"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Ready to begin? Reach out via our contact section below.
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="block rounded-full bg-gold"
                style={{
                  width: i === 4 ? 16 : 4,
                  height: 2,
                  opacity: i === 4 ? 0.9 : 0.35,
                }}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
