"use client";

import { motion } from "motion/react";
import { ScrollParallax } from "@/components/scroll-parallax";
import { ScrollIndicator } from "@/components/scroll-indicator";
import { usePreferReducedMotion } from "@/lib/use-reduced-motion";
import { heroWordmark, fadeIn } from "@/lib/animation-variants";

export function HeroSection() {
  const prefersReduced = usePreferReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden section-bg pt-14 sm:pt-16 pb-12"
      aria-label="Tanish — Home"
    >


      {/* ─── Decorative thread lines (top) ─── */}
      <div className="absolute top-0 left-0 right-0 h-1 z-10" aria-hidden="true">
        <div className="w-full h-full" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='4' viewBox='0 0 24 4'%3E%3Cpath d='M0 2 L4 0 L8 2 L12 0 L16 2 L20 0 L24 2' stroke='%23B8960C' stroke-width='1.2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat-x",
          backgroundSize: "24px 4px",
          opacity: 0.5,
        }} />
      </div>

      {/* ─── Main hero content (Protected Central Zone) ─── */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 w-full mx-auto max-w-7xl">

        {/* Circular Embroidered Brand Logo */}
        <motion.div
          className="mb-5 sm:mb-6 md:mb-7 flex items-center justify-center"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand-logo.png"
            alt="Tanish Brand Emblem"
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-48 lg:h-48 object-contain filter drop-shadow-[0_10px_24px_rgba(155,28,39,0.22)] transition-transform duration-300 hover:scale-105"
            draggable={false}
          />
        </motion.div>

        {/* Established badge */}
        <motion.div
          className="mb-3 sm:mb-4 flex items-center justify-center gap-3"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <span className="block w-10 sm:w-14 h-px bg-[#9B1C27]/40" />
          <span
            className="text-xs sm:text-sm tracking-[0.2em] uppercase font-medium text-[#9B1C27]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            55+ Years | 20,000+ Uniforms | 50+ Organisations
          </span>
          <span className="block w-10 sm:w-14 h-px bg-[#9B1C27]/40" />
        </motion.div>

        {/* Wordmark + Tagline — custom embroidery header */}
        <motion.div
          className="flex flex-col items-center justify-center w-full mb-6 sm:mb-8"
          variants={prefersReduced ? fadeIn : heroWordmark}
          initial="hidden"
          animate="visible"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/header-cutout.png"
            alt="Tanish — Tailored for you"
            className="w-full max-w-[540px] sm:max-w-[620px] md:max-w-[720px] lg:max-w-[800px] h-auto mx-auto block filter drop-shadow-[0_8px_16px_rgba(58,47,40,0.12)]"
            draggable={false}
          />
        </motion.div>

        {/* Hero headline & Subheading */}
        <motion.h2
          className="text-dark-linen text-xl md:text-2xl lg:text-3xl font-light leading-relaxed max-w-2xl mb-4"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
        >
          &ldquo;Uniforms That Define Your Identity.&rdquo;
        </motion.h2>

        <motion.div
          className="text-dark-linen/90 max-w-2xl mx-auto space-y-2 text-center"
          style={{ fontFamily: "var(--font-inter)" }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm md:text-base font-semibold text-warm-brown tracking-wide">
            Custom Uniform Manufacturing for Schools, Corporates &amp; Organizations.
          </p>
          <p className="text-sm md:text-base font-medium text-dark-linen/95 leading-relaxed">
            Every organization has an identity. We help you wear it with confidence.
          </p>
        </motion.div>
      </div>

      {/* ─── Scroll Indicator ─── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <ScrollIndicator />
      </motion.div>

      {/* ─── Responsive Heritage Photo Composition (Four Corners) ─── */}
      {/* Photos are positioned to frame the central Tanish branding without covering it */}

      {/* ========================================================
          TOP-LEFT CORNER — Responsive Photo Group
         ======================================================== */}

      {/* 📍 Top-Left Primary: Founder at Storefront (1969) */}
      <motion.div
        className="absolute z-10
          top-[clamp(0.5rem,2vw,1rem)] left-[clamp(0.5rem,2vw,1rem)]
          w-[clamp(90px,18vw,240px)]
          max-w-[240px]"
        initial={{ opacity: 0, x: -40, y: -20, rotate: -12, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -5, scale: 1 }}
        transition={{ delay: 0.4, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 md:p-2 bg-[#FAF7F2] shadow-[0_8px_24px_rgba(58,47,40,0.18)] md:shadow-[0_12px_32px_rgba(58,47,40,0.22)] border border-[#D4C8B8]/60 rounded-[2px] transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-30 hover:shadow-[0_20px_40px_rgba(58,47,40,0.3)]">
          {/* Tape corner - hidden on mobile */}
          <div className="hidden md:block absolute -top-2 left-4 lg:left-6 w-6 lg:w-8 h-3 lg:h-4 bg-[#EDE5D8]/80 backdrop-blur-xs -rotate-6 shadow-xs border-t border-b border-[#D4C8B8]/40" />
          <img
            src="/heritage/founder-storefront-1969.jpg"
            alt="Tanish Uniforms &amp; Stitching Storefront, Coimbatore Estd. 1969"
            className="w-full h-auto object-cover rounded-[1px] sepia-[0.1] contrast-[1.05]"
            draggable={false}
          />
          <div className="pt-1 md:pt-1.5 px-0.5 text-center">
            <span
              className="text-[7px] md:text-[9px] lg:text-[10px] tracking-wider uppercase text-warm-brown/70 font-medium block truncate"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Storefront · 1969
            </span>
          </div>
        </div>
      </motion.div>

      {/* 📍 Top-Left Secondary: Tailor on Singer machine — hidden on smaller screens */}
      <motion.div
        className="absolute z-[5] hidden lg:block
          top-[clamp(140px,28vh,200px)] left-[clamp(0.25rem,1.5vw,2rem)]
          w-[clamp(80px,12vw,140px)]
          max-w-[140px]"
        initial={{ opacity: 0, x: -30, scale: 0.8, rotate: 14 }}
        animate={{ opacity: 0.88, x: 0, scale: 1, rotate: 8 }}
        transition={{ delay: 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 bg-[#F5F0E8] shadow-[0_8px_24px_rgba(58,47,40,0.18)] border border-[#D4C8B8]/50 rounded-[2px] transition-all duration-300 hover:opacity-100 hover:scale-110 hover:rotate-0 hover:z-30 hover:shadow-[0_16px_36px_rgba(58,47,40,0.28)]">
          <img
            src="/heritage/tailor-singer-close-1969.png"
            alt="Tailor Craftsmanship, 1969"
            className="w-full h-auto object-cover rounded-[1px]"
            draggable={false}
          />
          <div className="pt-1 text-center">
            <span
              className="text-[7px] lg:text-[8px] tracking-wider uppercase text-warm-brown/60 block truncate"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Singer Craft
            </span>
          </div>
        </div>
      </motion.div>

      {/* ========================================================
          TOP-RIGHT CORNER — Responsive Photo Group
         ======================================================== */}

      {/* 📍 Top-Right Primary: Workshop with Tailors on Singer Machines */}
      <motion.div
        className="absolute z-10
          top-[clamp(0.5rem,2vw,1rem)] right-[clamp(0.5rem,2vw,1rem)]
          w-[clamp(90px,18vw,240px)]
          max-w-[240px]"
        initial={{ opacity: 0, x: 40, y: -20, rotate: 12, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 5, scale: 1 }}
        transition={{ delay: 1.6, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 md:p-2 bg-[#FAF7F2] shadow-[0_8px_24px_rgba(58,47,40,0.18)] md:shadow-[0_12px_32px_rgba(58,47,40,0.22)] border border-[#D4C8B8]/60 rounded-[2px] transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-30 hover:shadow-[0_20px_40px_rgba(58,47,40,0.3)]">
          {/* Tape corner - hidden on mobile */}
          <div className="hidden md:block absolute -top-2 right-4 lg:right-6 w-6 lg:w-8 h-3 lg:h-4 bg-[#EDE5D8]/80 backdrop-blur-xs rotate-6 shadow-xs border-t border-b border-[#D4C8B8]/40" />
          <img
            src="/heritage/workshop-singers-1969.jpg"
            alt="Tailoring Workshop, Coimbatore 1969"
            className="w-full h-auto object-cover rounded-[1px] sepia-[0.1] contrast-[1.05]"
            draggable={false}
          />
          <div className="pt-1 md:pt-1.5 px-0.5 text-center">
            <span
              className="text-[7px] md:text-[9px] lg:text-[10px] tracking-wider uppercase text-warm-brown/70 font-medium block truncate"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Workshop · 1969
            </span>
          </div>
        </div>
      </motion.div>

      {/* 📍 Top-Right Secondary: Women workshop — hidden on smaller screens */}
      <motion.div
        className="absolute z-[5] hidden lg:block
          top-[clamp(140px,28vh,200px)] right-[clamp(0.25rem,1.5vw,2rem)]
          w-[clamp(80px,12vw,140px)]
          max-w-[140px]"
        initial={{ opacity: 0, x: 25, scale: 0.8, rotate: -14 }}
        animate={{ opacity: 0.88, x: 0, scale: 1, rotate: -8 }}
        transition={{ delay: 2.0, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 bg-[#F0EBE3] shadow-[0_8px_22px_rgba(58,47,40,0.18)] border border-[#D4C8B8]/50 rounded-[2px] transition-all duration-300 hover:opacity-100 hover:scale-110 hover:rotate-0 hover:z-30 hover:shadow-[0_16px_36px_rgba(58,47,40,0.28)]">
          <img
            src="/heritage/women-workshop-1969.png"
            alt="Women tailors in Tanish workshop, 1969"
            className="w-full h-auto object-cover rounded-[1px]"
            draggable={false}
          />
          <div className="pt-1 text-center">
            <span className="text-[7px] lg:text-[8px] tracking-wider uppercase text-warm-brown/60 block truncate" style={{ fontFamily: "var(--font-inter)" }}>
              Women's Unit
            </span>
          </div>
        </div>
      </motion.div>

      {/* ========================================================
          BOTTOM-LEFT CORNER — Responsive Photo Group
         ======================================================== */}

      {/* 📍 Bottom-Left Primary: Master Tailor Cutting Fabric */}
      <motion.div
        className="absolute z-10
          bottom-[clamp(3rem,12vh,5rem)] left-[clamp(0.5rem,2vw,1rem)]
          w-[clamp(90px,18vw,270px)]
          max-w-[270px]"
        initial={{ opacity: 0, x: -40, y: 40, rotate: -12, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -3, scale: 1 }}
        transition={{ delay: 2.8, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 md:p-2 bg-[#FAF7F2] shadow-[0_8px_24px_rgba(58,47,40,0.18)] md:shadow-[0_14px_34px_rgba(58,47,40,0.24)] border border-[#D4C8B8]/60 rounded-[2px] transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-30 hover:shadow-[0_20px_40px_rgba(58,47,40,0.32)]">
          <img
            src="/heritage/master-cutting-1969.jpg"
            alt="Master Tailor Cutting Fabric on Table, Coimbatore 1969"
            className="w-full h-auto object-cover rounded-[1px] sepia-[0.1] contrast-[1.05]"
            draggable={false}
          />
          <div className="pt-1 md:pt-1.5 px-0.5 text-center">
            <span
              className="text-[7px] md:text-[9px] lg:text-[10px] tracking-wider uppercase text-warm-brown/70 font-medium block truncate"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Master Cutting
            </span>
          </div>
        </div>
      </motion.div>

      {/* 📍 Mid-Left: Hands Marking Fabric — hidden on smaller screens */}
      <motion.div
        className="absolute z-[6] hidden xl:block
          top-1/2 -translate-y-1/2 left-[clamp(0.5rem,2vw,2.5rem)]
          w-[clamp(90px,12vw,130px)]
          max-w-[130px]"
        initial={{ opacity: 0, x: -25, rotate: 12, scale: 0.85 }}
        animate={{ opacity: 0.9, x: 0, rotate: 5, scale: 1 }}
        transition={{ delay: 3.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 bg-[#FAF7F2] shadow-[0_8px_22px_rgba(58,47,40,0.2)] border border-[#D4C8B8]/55 rounded-[2px] transition-all duration-300 hover:opacity-100 hover:scale-110 hover:rotate-0 hover:z-30 hover:shadow-[0_16px_36px_rgba(58,47,40,0.3)]">
          <img
            src="/heritage/hands-marking-fabric.png"
            alt="Tailor hands marking fabric with chalk and shears"
            className="w-full h-auto object-cover rounded-[1px]"
            draggable={false}
          />
          <div className="pt-1 text-center">
            <span className="text-[7px] tracking-wider uppercase text-warm-brown/60 block truncate" style={{ fontFamily: "var(--font-inter)" }}>
              Hand Craft
            </span>
          </div>
        </div>
      </motion.div>

      {/* ========================================================
          BOTTOM-RIGHT CORNER — Responsive Photo Group
         ======================================================== */}

      {/* 📍 Bottom-Right Primary: Vintage Measurement Sketch & Shears */}
      <motion.div
        className="absolute z-10
          bottom-[clamp(3rem,12vh,5rem)] right-[clamp(0.5rem,2vw,1rem)]
          w-[clamp(90px,18vw,215px)]
          max-w-[215px]"
        initial={{ opacity: 0, x: 40, y: 40, rotate: 12, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 4, scale: 1 }}
        transition={{ delay: 4.0, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 md:p-2 bg-[#FAF7F2] shadow-[0_8px_24px_rgba(58,47,40,0.18)] md:shadow-[0_12px_32px_rgba(58,47,40,0.22)] border border-[#D4C8B8]/60 rounded-[2px] transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-30 hover:shadow-[0_20px_40px_rgba(58,47,40,0.3)]">
          <img
            src="/heritage/measurement-sketch-1969.jpg"
            alt="Handwritten tailoring measurement register and brass shears"
            className="w-full h-auto object-cover rounded-[1px] sepia-[0.1] contrast-[1.05]"
            draggable={false}
          />
          <div className="pt-1 md:pt-1.5 px-0.5 text-center">
            <span
              className="text-[7px] md:text-[9px] lg:text-[10px] tracking-wider uppercase text-warm-brown/70 font-medium block truncate"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Measurements · 1969
            </span>
          </div>
        </div>
      </motion.div>

      {/* 📍 Mid-Right: Uniforms on Rack — hidden on smaller screens */}
      <motion.div
        className="absolute z-[6] hidden xl:block
          top-1/2 -translate-y-1/2 right-[clamp(0.5rem,2vw,2.5rem)]
          w-[clamp(90px,12vw,135px)]
          max-w-[135px]"
        initial={{ opacity: 0, x: 25, rotate: -12, scale: 0.85 }}
        animate={{ opacity: 0.9, x: 0, rotate: -5, scale: 1 }}
        transition={{ delay: 4.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="group relative cursor-pointer p-1.5 bg-[#FAF7F2] shadow-[0_8px_22px_rgba(58,47,40,0.2)] border border-[#D4C8B8]/55 rounded-[2px] transition-all duration-300 hover:opacity-100 hover:scale-110 hover:rotate-0 hover:z-30 hover:shadow-[0_16px_36px_rgba(58,47,40,0.3)]">
          <img
            src="/heritage/uniforms-on-rack.png"
            alt="Completed Tanish uniforms on rack, ready for delivery"
            className="w-full h-auto object-cover rounded-[1px]"
            draggable={false}
          />
          <div className="pt-1 text-center">
            <span className="text-[7px] tracking-wider uppercase text-warm-brown/60 block truncate" style={{ fontFamily: "var(--font-inter)" }}>
              Ready · Deliver
            </span>
          </div>
        </div>
      </motion.div>

      {/* ─── Scroll Indicator ─── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <ScrollIndicator />
      </motion.div>

    </section>
  );
}
