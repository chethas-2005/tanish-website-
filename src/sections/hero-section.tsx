"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ScrollIndicator } from "@/components/scroll-indicator";
import { usePreferReducedMotion } from "@/lib/use-reduced-motion";
import { heroWordmark, fadeIn } from "@/lib/animation-variants";

export function HeroSection() {
  const prefersReduced = usePreferReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen min-h-[100svh] flex flex-col items-center justify-center overflow-hidden section-bg py-12 xs:py-16 sm:py-20 px-4 sm:px-6 md:px-8"
      aria-label="Tanish — Home"
    >
      {/* ─── Mobile Scoped Styles (max-width: 480px) ─── */}
      <style jsx>{`
        @media (max-width: 480px) {
          .hero-ornament-wrap {
            width: clamp(75px, 20vw, 95px) !important;
            max-height: 58vh !important;
          }
          .hero-ornament-left {
            transform: translateX(0) !important;
          }
          .hero-ornament-right {
            transform: translateX(0) !important;
          }
          .hero-ornament-img {
            opacity: 1 !important;
          }
          .hero-emblem-wrap {
            margin-bottom: clamp(1rem, 3.5vh, 1.5rem) !important;
          }
          .hero-emblem-img {
            width: clamp(80px, 22vw, 92px) !important;
            height: clamp(80px, 22vw, 92px) !important;
          }
          .hero-wordmark-wrap {
            margin-bottom: clamp(1rem, 3vh, 1.5rem) !important;
            width: 100% !important;
          }
          .hero-wordmark-img {
            width: clamp(230px, 74vw, 290px) !important;
            max-width: 290px !important;
          }
          .hero-tagline-wrap {
            margin-top: clamp(6px, 1.8vh, 8px) !important;
          }
          .hero-tagline-img {
            width: clamp(150px, 62vw, 185px) !important;
            max-width: 185px !important;
          }
          .hero-quote {
            font-size: clamp(1.05rem, 4.4vw, 1.25rem) !important;
            line-height: 1.35 !important;
            margin-bottom: 0.65rem !important;
          }
          .hero-body-wrap {
            max-width: 320px !important;
            gap: 0.35rem !important;
          }
          .hero-body-title {
            font-size: clamp(0.78rem, 3.3vw, 0.875rem) !important;
            line-height: 1.35 !important;
          }
          .hero-body-desc {
            font-size: clamp(0.75rem, 3.1vw, 0.825rem) !important;
            line-height: 1.35 !important;
          }
        }
      `}</style>

      {/* ─── Left & Right Embroidered Floral Ornaments Background Layer ─── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-between"
        aria-hidden="true"
      >
        {/* Left Floral Ornament */}
        <div
          className="hero-ornament-wrap hero-ornament-left relative select-none transition-opacity duration-300"
          style={{
            width: "clamp(62px, 13.5vw, 205px)",
            aspectRatio: "279 / 384",
            maxHeight: "68vh",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-ornament-left.webp"
            alt=""
            className="hero-ornament-img w-full h-full object-contain object-left drop-shadow-[0_8px_18px_rgba(155,28,39,0.18)] opacity-100"
            draggable={false}
          />
        </div>

        {/* Right Floral Ornament */}
        <div
          className="hero-ornament-wrap hero-ornament-right relative select-none transition-opacity duration-300"
          style={{
            width: "clamp(62px, 13.5vw, 205px)",
            aspectRatio: "272 / 384",
            maxHeight: "68vh",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-ornament-right.webp"
            alt=""
            className="hero-ornament-img w-full h-full object-contain object-right drop-shadow-[0_8px_18px_rgba(155,28,39,0.18)] opacity-100"
            draggable={false}
          />
        </div>
      </div>

      {/* ─── Decorative thread lines (top) ─── */}
      <div className="absolute top-0 left-0 right-0 h-1 z-10" aria-hidden="true">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='4' viewBox='0 0 24 4'%3E%3Cpath d='M0 2 L4 0 L8 2 L12 0 L16 2 L20 0 L24 2' stroke='%23B8960C' stroke-width='1.2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")",
            backgroundRepeat: "repeat-x",
            backgroundSize: "24px 4px",
            opacity: 0.5,
          }}
        />
      </div>

      {/* ─── Main hero content (Protected Central Zone) ─── */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 w-full mx-auto max-w-4xl my-auto">
        {/* Circular Embroidered Brand Logo */}
        <motion.div
          className="hero-emblem-wrap mb-6 sm:mb-8 md:mb-10 flex items-center justify-center"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand-logo.png"
            alt="Tanish Brand Emblem"
            className="hero-emblem-img w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-48 lg:h-48 object-contain filter drop-shadow-[0_10px_24px_rgba(155,28,39,0.22)] transition-transform duration-300 hover:scale-105"
            draggable={false}
          />
        </motion.div>

        {/* Wordmark & Script Tagline */}
        <motion.div
          className="hero-wordmark-wrap flex flex-col items-center justify-center w-full mb-6 sm:mb-8"
          variants={prefersReduced ? fadeIn : heroWordmark}
          initial="hidden"
          animate="visible"
        >
          {/* TANISH Embroidered Wordmark (Clean 4.18:1 ratio) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/header-tanish-only.png"
            alt="Tanish"
            width={941}
            height={225}
            className="hero-wordmark-img w-full max-w-[500px] sm:max-w-[580px] md:max-w-[660px] lg:max-w-[740px] h-auto mx-auto block filter drop-shadow-[0_8px_16px_rgba(58,47,40,0.12)]"
            style={{ aspectRatio: "941 / 225" }}
            draggable={false}
          />

          {/* New Embroidered Script Tagline "Tailored for You" */}
          <div className="hero-tagline-wrap mt-2.5 sm:mt-3 md:mt-3.5 flex justify-center w-full">
            <Image
              src="/tailored-for-you.png"
              alt="Tailored for You"
              width={1024}
              height={341}
              priority
              className="hero-tagline-img w-[62vw] max-w-[185px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-[470px] h-auto block filter drop-shadow-[0_4px_12px_rgba(155,28,39,0.15)]"
              style={{
                width: "clamp(150px, 28vw, 470px)",
                aspectRatio: "1024 / 341",
              }}
              draggable={false}
            />
          </div>
        </motion.div>

        {/* Hero headline & Subheading */}
        <motion.h2
          className="hero-quote text-dark-linen leading-relaxed max-w-2xl mb-4"
          style={{
            fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(1.5rem, 2.6vw, 2.4rem)",
            lineHeight: 1.35,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
        >
          &ldquo;Uniforms That Define Your Identity.&rdquo;
        </motion.h2>

        <motion.h1
          className="hero-subtitle text-warm-brown tracking-wide mb-2"
          style={{
            fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
            fontWeight: 500,
            fontSize: "clamp(0.85rem, 1.15vw, 1.05rem)",
            lineHeight: 1.5,
          }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
        >
          Custom Uniform Manufacturer in Coimbatore
        </motion.h1>

        <motion.div
          className="hero-body-wrap text-dark-linen/90 max-w-2xl mx-auto space-y-2 text-center"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease: "easeOut" }}
        >
          <p
            className="hero-subtitle text-warm-brown tracking-wide"
            style={{
              fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
              fontWeight: 500,
              fontSize: "clamp(0.8rem, 1.1vw, 1rem)",
              lineHeight: 1.65,
            }}
          >
            Custom Uniform Manufacturing for Schools, Corporates &amp; Organizations.
          </p>
          <p
            className="hero-description text-dark-linen/95 leading-relaxed"
            style={{
              fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
              fontWeight: 400,
              fontSize: "clamp(0.8rem, 1.05vw, 0.95rem)",
              lineHeight: 1.65,
            }}
          >
            Every organization has an identity. We help you wear it with confidence.
          </p>
        </motion.div>
      </div>

      {/* ─── Scroll Indicator ─── */}
      <motion.div
        className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  );
}
