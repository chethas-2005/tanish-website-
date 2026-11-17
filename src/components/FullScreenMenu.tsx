"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlowingMenu, FlowingMenuItem } from "./FlowingMenu";
import { usePreferReducedMotion } from "@/lib/use-reduced-motion";

interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FullScreenMenu({ isOpen, onClose }: FullScreenMenuProps) {
  const prefersReduced = usePreferReducedMotion();

  // Handle Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleNavClick = (href: string) => {
    onClose();
    // Smooth scroll to section
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const flowingMenuItems: FlowingMenuItem[] = [
    {
      link: "#home",
      text: "HOME",
      image: "/heritage/old-shop-facade-1969.png",
      onClick: () => handleNavClick("#home"),
    },
    {
      link: "#streams",
      text: "SECTORS",
      image: "/sectors/schools.jpg",
      onClick: () => handleNavClick("#streams"),
    },
    {
      link: "#our-process",
      text: "PROCESS",
      image: "/heritage/master-cutting-1969.jpg",
      onClick: () => handleNavClick("#our-process"),
    },
    {
      link: "#contact",
      text: "CONTACT",
      image: "/heritage/postcard-tanish-1979.jpg",
      onClick: () => handleNavClick("#contact"),
    },
  ];

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Background overlay with heritage colors */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, #190909 0%, #1C0A0E 50%, #3A2F28 100%)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.98 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* Fabric texture overlay */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(212,180,74,0.06) 0px, rgba(212,180,74,0.06) 2px, transparent 2px, transparent 4px), " +
                "repeating-linear-gradient(90deg, rgba(212,180,74,0.06) 0px, rgba(212,180,74,0.06) 2px, transparent 2px, transparent 4px)",
            }}
          />

          {/* Close button - embroidered X */}
          <motion.button
            onClick={onClose}
            className="absolute top-6 right-6 md:top-8 md:right-8 z-50 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B44A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190909] rounded-full p-2"
            aria-label="Close menu"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-lg"
            >
              {/* Circular stitched border */}
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="#9B1C27"
                strokeWidth="2"
                fill="none"
                strokeDasharray="2.5,2"
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              />
              {/* X mark - embroidered style */}
              <line
                x1="16"
                y1="16"
                x2="32"
                y2="32"
                stroke="#9B1C27"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="group-hover:stroke-[#C52A3A] transition-colors"
              />
              <line
                x1="32"
                y1="16"
                x2="16"
                y2="32"
                stroke="#9B1C27"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="group-hover:stroke-[#C52A3A] transition-colors"
              />
              {/* Decorative stitch marks */}
              <circle cx="24" cy="4" r="1" fill="#9B1C27" className="opacity-70" />
              <circle cx="44" cy="24" r="1" fill="#9B1C27" className="opacity-70" />
              <circle cx="24" cy="44" r="1" fill="#9B1C27" className="opacity-70" />
              <circle cx="4" cy="24" r="1" fill="#9B1C27" className="opacity-70" />
            </svg>
          </motion.button>

          {/* Menu content - Centered Composition */}
          <motion.div
            className="relative z-10 w-full flex flex-col items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Decorative top accent */}
            <motion.div
              className="flex items-center justify-center gap-4 mb-8 md:mb-12"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <span className="block w-12 md:w-16 h-px bg-[#D4B44A]/60" />
              <span
                className="text-xs md:text-sm tracking-[0.3em] uppercase text-[#D4B44A]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Navigation
              </span>
              <span className="block w-12 md:w-16 h-px bg-[#D4B44A]/60" />
            </motion.div>

            {/* FlowingMenu Navigation Items */}
            <div className="w-full max-w-4xl px-4 my-2 md:my-4">
              <FlowingMenu
                items={flowingMenuItems}
                prefersReducedMotion={prefersReduced}
              />
            </div>

            {/* Decorative bottom accent */}
            <motion.div
              className="flex items-center justify-center gap-2 mt-6 md:mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <span
                  key={idx}
                  className="block h-px rounded-full bg-[#D4B44A]"
                  style={{
                    width: idx === 2 ? 16 : 6,
                    opacity: idx === 2 ? 0.8 : 0.4,
                  }}
                />
              ))}
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="text-center mt-4 md:mt-6 text-sm md:text-base text-[#E5C365]/70 tracking-wide px-4"
              style={{ fontFamily: "var(--font-inter)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Uniforms, Tailored for Every Individual — Est. 1969
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
