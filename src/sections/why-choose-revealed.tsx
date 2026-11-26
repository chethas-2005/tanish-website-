"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";
import { ScrollReveal } from "@/components/scroll-reveal";
import TrueFocus from "@/components/TrueFocus";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isGrabbing, setIsGrabbing] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const AUTO_SPEED = 60; // px/sec
    const FRICTION = 0.95; // momentum friction per frame (at 60fps)

    let x = 0;
    let velocity = 0;
    let isDragging = false;
    let isHovered = false;
    let isVisible = true;
    let isDocumentVisible = !document.hidden;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let setWidth = 0;
    let pointerMovedDistance = 0;
    let activePointerId: number | null = null;
    let animationFrameId: number;
    let lastFrameTime = performance.now();

    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = mediaReduced.matches;

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
    };
    mediaReduced.addEventListener("change", onReducedMotionChange);

    const updateSetWidth = () => {
      // Half the track width equals the exact width of 1 complete set of cards + gaps
      const totalWidth = track.scrollWidth;
      if (totalWidth > 0) {
        setWidth = totalWidth / 2;
      }
    };

    updateSetWidth();
    const resizeObserver = new ResizeObserver(() => {
      updateSetWidth();
    });
    resizeObserver.observe(track);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) {
        lastFrameTime = performance.now();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const wrap = (val: number, max: number) => {
      if (max <= 0) return 0;
      let res = val % max;
      if (res > 0) res -= max;
      return res;
    };

    const animateLoop = (now: number) => {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
      lastFrameTime = now;

      if (isVisible && isDocumentVisible && setWidth > 0) {
        if (!isDragging) {
          if (!prefersReduced) {
            // Apply momentum friction
            velocity *= Math.pow(FRICTION, dt * 60);
            if (Math.abs(velocity) < 0.5) velocity = 0;

            const baseSpeed = isHovered ? 0 : -AUTO_SPEED;
            x += (baseSpeed + velocity) * dt;
          } else {
            // Reduced motion: manual swipe momentum only, no auto speed
            velocity *= Math.pow(FRICTION, dt * 60);
            if (Math.abs(velocity) < 0.5) velocity = 0;
            x += velocity * dt;
          }

          x = wrap(x, setWidth);
          track.style.transform = `translate3d(${x}px, 0, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(animateLoop);
    };

    animationFrameId = requestAnimationFrame(animateLoop);

    // Pointer Events for Drag / Swipe
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      setIsGrabbing(true);
      activePointerId = e.pointerId;
      lastPointerX = e.clientX;
      lastPointerTime = performance.now();
      velocity = 0;
      pointerMovedDistance = 0;
      try {
        container.setPointerCapture(e.pointerId);
      } catch (_) {}
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== activePointerId) return;
      const now = performance.now();
      const dx = e.clientX - lastPointerX;
      pointerMovedDistance += Math.abs(dx);
      const dt = Math.max((now - lastPointerTime) / 1000, 0.001);

      x += dx;
      if (setWidth > 0) {
        x = wrap(x, setWidth);
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      }

      // Smooth velocity estimation
      const instantVelocity = dx / dt;
      velocity = velocity * 0.4 + instantVelocity * 0.6;

      lastPointerX = e.clientX;
      lastPointerTime = now;
    };

    const endDrag = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== activePointerId) return;
      isDragging = false;
      setIsGrabbing(false);
      activePointerId = null;
      try {
        if (container.hasPointerCapture(e.pointerId)) {
          container.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}
    };

    const onPointerEnter = () => {
      isHovered = true;
    };

    const onPointerLeave = () => {
      isHovered = false;
    };

    const onWheel = (e: WheelEvent) => {
      // Support trackpad horizontal scroll or shift-scroll
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (Math.abs(delta) > 2) {
        e.preventDefault();
        velocity -= delta * 5;
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      if (pointerMovedDistance > 5) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", endDrag);
    container.addEventListener("pointercancel", endDrag);
    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("click", onClickCapture, true);

    return () => {
      cancelAnimationFrame(animationFrameId);
      mediaReduced.removeEventListener("change", onReducedMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", endDrag);
      container.removeEventListener("pointercancel", endDrag);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("click", onClickCapture, true);
    };
  }, []);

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

        {/* Sector Horizontal Infinite Carousel Marquee */}
        <div
          ref={containerRef}
          className={`relative w-full overflow-hidden my-4 py-4 select-none ${
            isGrabbing ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            touchAction: "pan-y",
            maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <div
            ref={trackRef}
            className="flex gap-6 w-max items-center"
            style={{
              willChange: "transform",
            }}
          >
            {[...sectors, ...sectors].map((sector, index) => {
              const isDuplicate = index >= sectors.length;
              return (
                <div
                  key={`${sector.id}-${index}`}
                  aria-hidden={isDuplicate ? "true" : undefined}
                  className="w-[250px] sm:w-[280px] md:w-[320px] flex-none"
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
                      {/* Image Area */}
                      <CardItem translateZ="100" className="w-full">
                        <div className="w-full aspect-[4/3] overflow-hidden bg-neutral-100">
                          {sector.image ? (
                            <img
                              src={sector.image}
                              alt={sector.title}
                              draggable={false}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105 pointer-events-none select-none"
                              loading="lazy"
                            />
                          ) : (
                            <div
                              className="relative w-full h-full"
                              style={{
                                background:
                                  "linear-gradient(135deg, rgba(237, 229, 216, 0.9) 0%, rgba(245, 240, 232, 0.85) 100%)",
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
                          className="sector-name text-warm-brown mb-1.5 leading-tight group-hover/card:text-muted-maroon transition-colors duration-300 w-full"
                          style={{
                            fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
                            fontWeight: 500,
                            fontSize: 'clamp(0.85rem, 1.05vw, 1rem)',
                            lineHeight: 1.35,
                          }}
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
                </div>
              );
            })}
          </div>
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
