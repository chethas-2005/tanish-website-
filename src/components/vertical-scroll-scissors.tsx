"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Vertical Scissors Embroidery Scroll Indicator
 * Tracks the page scroll progress vertically down the screen along a dashed vintage thread line.
 * Features:
 * - Vintage stitch / thread track down the side of the screen
 * - Scissor embroidery icon gliding smoothly downwards as the user scrolls
 * - Snip / cutting micro-animation while moving
 * - Clickable / interactive: smooth scroll down or to top
 */
export function VerticalScrollScissors() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsScrolling(false);
      }, 250);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  // Map progress (0 to 1) to vertical position along 80vh track (leaving 10vh top & bottom margins)
  const topPercent = useTransform(smoothProgress, [0, 1], ["10vh", "88vh"]);

  return (
    <aside
      aria-label="Scroll progress tracker"
      className="fixed right-3 sm:right-6 md:right-8 top-0 bottom-0 w-12 z-50 pointer-events-none flex flex-col items-center justify-center select-none"
    >
      {/* ─── Vintage Vertical Stitch Track ─── */}
      <div className="absolute top-[8vh] bottom-[8vh] left-1/2 -translate-x-1/2 w-[3px] flex flex-col items-center opacity-70">
        <div
          className="w-full h-full shadow-xs"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, #9B1C27 0px, #9B1C27 10px, transparent 10px, transparent 18px)",
          }}
        />
      </div>

      {/* ─── Floating Scissors Embroidery Icon ─── */}
      <motion.div
        style={{
          top: topPercent,
        }}
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group"
        onClick={() => {
          // If near bottom, scroll to top; otherwise smooth scroll down 1 viewport
          const currentY = window.scrollY;
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          if (currentY > maxScroll - 100) {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
          }
        }}
        title="Scroll down with tailor shears"
      >
        <motion.div
          animate={
            isScrolling
              ? {
                  rotate: [-5, 5, -5],
                  scale: [1, 1.12, 1],
                  transition: { repeat: Infinity, duration: 0.28, ease: "easeInOut" },
                }
              : {
                  rotate: [-2, 2, -2],
                  scale: [1, 1.04, 1],
                  transition: { repeat: Infinity, duration: 3.5, ease: "easeInOut" },
                }
          }
          className="relative flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-125"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/scissor-vertical.png"
            alt="Tailor scissors embroidery scroll tracker"
            className="w-8 sm:w-10 md:w-12 h-auto object-contain select-none drop-shadow-[0_4px_10px_rgba(155,28,39,0.45)]"
            draggable={false}
          />

          {/* Micro tooltip on hover */}
          <span className="absolute right-full mr-3.5 px-2.5 py-1 text-[10px] tracking-wider uppercase font-semibold text-[#FAF7F2] bg-[#7A3B3E] rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Tailor Scroll
          </span>
        </motion.div>
      </motion.div>
    </aside>
  );
}
