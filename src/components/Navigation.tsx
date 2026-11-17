"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FullScreenMenu } from "./FullScreenMenu";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Fixed navigation button - top right corner */}
      <motion.div
        className="fixed top-6 right-6 md:top-8 md:right-8 z-40"
        initial={{ opacity: 0, scale: 0.8, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <motion.button
          onClick={() => setIsMenuOpen(true)}
          className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B44A] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-full p-2"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          {/* Embroidered menu icon */}
          <div className="relative w-12 h-12 md:w-14 md:h-14">
            <Image
              src="/embroidered-menu-icon.svg"
              alt=""
              width={56}
              height={56}
              className="w-full h-full drop-shadow-lg transition-all duration-300 group-hover:drop-shadow-xl"
              priority
            />
          </div>

          {/* Hover glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-[#9B1C27]/20 blur-xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1.2 }}
            transition={{ duration: 0.3 }}
          />

          {/* Subtle pulse animation on initial load */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[#D4B44A]/40"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.6, 0, 0.6],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        </motion.button>

        {/* Decorative label (appears on hover) */}
        <motion.div
          className="absolute top-1/2 right-full -translate-y-1/2 mr-4 pointer-events-none"
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-[#1C0A0E]/95 backdrop-blur-sm px-4 py-2 rounded-md border border-[#D4B44A]/30">
            <span
              className="text-xs tracking-[0.2em] uppercase text-[#E5C365] whitespace-nowrap"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Menu
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Full-screen menu overlay */}
      <FullScreenMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
