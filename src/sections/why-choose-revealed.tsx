"use client";

import { motion } from "motion/react";
import { ScrollReveal } from "@/components/scroll-reveal";
import TrueFocus from "@/components/TrueFocus";
import { cardReveal } from "@/lib/animation-variants";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import PaperCrumple from "@/components/ui/PaperCrumple";

const sectors = [
  {
    id: "schools",
    title: "Schools & Educational Institutions",
    shortDesc: "From nursery to university",
    image: "/sectors/schools.jpg",
  },
  {
    id: "corporate",
    title: "Corporate & Office Environments",
    shortDesc: "Professional business attire",
    image: "/sectors/corporate.jpg",
  },
  {
    id: "healthcare",
    title: "Healthcare & Medical",
    shortDesc: "Medical scrubs and hospital uniforms",
    image: "/sectors/healthcare.jpg",
  },
  {
    id: "industrial",
    title: "Industrial & Manufacturing",
    shortDesc: "Heavy-duty workwear",
    image: "/sectors/industrial.jpg",
  },
  {
    id: "government",
    title: "Government & Public Services",
    shortDesc: "Official government uniforms",
    image: "/sectors/government.jpg",
  },
  {
    id: "hospitality",
    title: "Hospitality & Service Industry",
    shortDesc: "Hotels, restaurants & service",
    image: "/sectors/hospitality.jpg",
  },
];

/**
 * PAGE 5 — Detailed Sectors.
 * Formatted cleanly with heritage colors to blend seamlessly with the website fabric background.
 */
export function WhyChooseRevealed() {
  return (
    <section
      className="py-16 md:py-24 px-6 text-dark-linen"
      aria-label="Streams We Serve — Detailed"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="block w-16 h-px bg-gold/50" />
            <span
              className="text-xs tracking-[0.3em] uppercase text-warm-brown font-semibold"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Complete Sector Coverage
            </span>
            <span className="block w-16 h-px bg-gold/50" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-dark-linen leading-tight mb-5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <span className="stitch-underline stitch-underline-maroon">
              <TrueFocus
                sentence="Every Sector. Every Need."
                separator=" "
                manualMode={false}
                blurAmount={2}
                borderColor="#8B302E"
                glowColor="rgba(139, 48, 46, 0.14)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.5}
              />
            </span>
          </h2>
          <p
            className="text-warm-brown/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            For over 55 years, Tanish has proudly served diverse organizations across Tamil Nadu — 
            delivering uniforms that balance durability, comfort, and professional appearance.
          </p>
        </ScrollReveal>

        {/* Sector Visual Grid - 3x2 on Desktop with 3D Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {sectors.map((sector) => (
            <motion.div
              key={sector.id}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="w-full"
            >
              <CardContainer className="w-full" containerClassName="py-0 w-full">
                <CardBody
                  className="relative group/card rounded-xl overflow-hidden border transition-all duration-300 hover:border-gold/50 hover:shadow-[0_16px_36px_rgba(58,47,40,0.14)] w-full h-full"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                    borderColor: "rgba(184, 150, 12, 0.25)",
                    boxShadow: "0 8px 24px rgba(58, 47, 40, 0.08)",
                  }}
                >
                  {/* Image Area with Paper Crumple Effect */}
                  <CardItem translateZ="100" className="w-full">
                    <div className="w-full aspect-[4/3] overflow-hidden">
                      {sector.image ? (
                        <PaperCrumple
                          src={sector.image}
                          alt={sector.title}
                          width={400}
                          height={300}
                          sceneHeight={300}
                          paperColor="#3A2F28"
                          crumpleAmount={0.75}
                          crumpleDuration={0.6}
                          releaseDuration={0.5}
                          releaseBehavior="restore"
                          foldCount={5}
                          foldSharpness={0.5}
                          wrinkleDepth={0.6}
                          shadow={true}
                          shadowOpacity={0.15}
                          className="w-full h-full"
                        />
                      ) : (
                        <div
                          className="relative w-full h-full"
                          style={{
                            background: "linear-gradient(135deg, rgba(237, 229, 216, 0.9) 0%, rgba(245, 240, 232, 0.85) 100%)",
                          }}
                        >
                          <div
                            className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                "repeating-linear-gradient(0deg, rgba(184,150,12,0.1) 0px, rgba(184,150,12,0.1) 1px, transparent 1px, transparent 3px), " +
                                "repeating-linear-gradient(90deg, rgba(184,150,12,0.1) 0px, rgba(184,150,12,0.1) 1px, transparent 1px, transparent 3px)",
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </CardItem>

                  {/* Content Area */}
                  <div
                    className="p-5 transition-colors duration-300"
                    style={{
                      background: "rgba(255, 255, 255, 0.65)",
                    }}
                  >
                    <CardItem
                      translateZ="50"
                      className="text-lg font-semibold text-warm-brown mb-1.5 leading-tight group-hover/card:text-muted-maroon transition-colors duration-300 w-full"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {sector.title}
                    </CardItem>
                    <CardItem
                      translateZ="60"
                      className="text-warm-brown/70 text-xs leading-relaxed w-full"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {sector.shortDesc}
                    </CardItem>

                    {/* Decorative bottom accent */}
                    <CardItem translateZ="40" className="mt-4 flex items-center gap-1.5 w-full">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="block h-px bg-gold rounded-full"
                          style={{
                            width: idx === 2 ? 14 : 5,
                            opacity: idx === 2 ? 0.7 : 0.35,
                          }}
                        />
                      ))}
                    </CardItem>
                  </div>
                </CardBody>
              </CardContainer>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <ScrollReveal className="mt-16 text-center">
          <p
            className="text-base md:text-lg font-medium text-warm-brown/85 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Trusted by organizations across Tamil Nadu for over 55 years — 
            delivering quality uniforms tailored to every sector&apos;s unique needs.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
