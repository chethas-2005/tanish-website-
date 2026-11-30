"use client";

import React from "react";
import { ScrollReveal } from "@/components/scroll-reveal";
import TrueFocus from "@/components/TrueFocus";
import FlexCarousel from "../components/FlexCarousel/FlexCarousel";

const items = [
  {
    src: "/sectors/schools.jpg",
    alt: "Schools & Educational Institutions",
    title: "Schools & Educational Institutions",
    subtitle: "From nursery to university",
  },
  {
    src: "/sectors/corporate.jpg",
    alt: "Corporate & Office Environments",
    title: "Corporate & Office Environments",
    subtitle: "Professional business attire",
  },
  {
    src: "/sectors/healthcare.jpg",
    alt: "Healthcare & Medical",
    title: "Healthcare & Medical",
    subtitle: "Medical scrubs and hospital uniforms",
  },
  {
    src: "/sectors/industrial.jpg",
    alt: "Industrial & Manufacturing",
    title: "Industrial & Manufacturing",
    subtitle: "Heavy-duty workwear",
  },
  {
    src: "/sectors/government.jpg",
    alt: "Government & Public Services",
    title: "Government & Public Services",
    subtitle: "Official government uniforms",
  },
  {
    src: "/sectors/hospitality.jpg",
    alt: "Hospitality & Service Industry",
    title: "Hospitality & Service Industry",
    subtitle: "Hotels, restaurants & service",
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
          <div className="flex items-center justify-center gap-4 mb-4 sm:mb-5">
            <span className="block w-16 h-px bg-gold/50" />
            <span
              className="label-sector-coverage text-warm-brown"
              style={{
                fontFamily: 'var(--font-pinyon), "Pinyon Script", "Snell Roundhand", cursive',
                fontWeight: 400,
                fontSize: 'clamp(1.3rem, 1.6vw, 1.8rem)',
                letterSpacing: '0',
                textTransform: 'none',
              }}
            >
              Complete Sector Coverage
            </span>
            <span className="block w-16 h-px bg-gold/50" />
          </div>
          <h2
            className="sector-page-heading font-medium text-dark-linen leading-tight mb-5"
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
                fontFamily='var(--font-cormorant), "Cormorant Garamond", Georgia, serif'
                fontWeight={500}
                fontSize="inherit"
              />
            </span>
          </h2>
          <p
            className="sector-page-text text-warm-brown/85 max-w-3xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(0.85rem, 1vw, 1rem)',
              lineHeight: 1.65,
            }}
          >
            For over 55 years, Tanish has proudly served diverse organizations across Tamil Nadu — 
            delivering uniforms that balance durability, comfort, and professional appearance.
          </p>
        </ScrollReveal>

        {/* Sector FlexCarousel */}
        <div className="relative w-full h-[380px] sm:h-[460px] md:h-[560px]">
          <FlexCarousel
            items={items}
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
            gap={12}
            squeeze={0.2}
            focusOnClick
            captions
          />
        </div>

        {/* Bottom statement */}
        <ScrollReveal className="mt-16 text-center">
          <p
            className="sector-page-text font-medium text-warm-brown/85 max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(0.85rem, 1vw, 1rem)',
              lineHeight: 1.65,
            }}
          >
            Trusted by organizations across Tamil Nadu for over 55 years — 
            delivering quality uniforms tailored to every sector&apos;s unique needs.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
