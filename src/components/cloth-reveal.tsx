"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { usePreferReducedMotion } from "@/lib/use-reduced-motion";

interface ClothRevealProps {
  clothContent: React.ReactNode;
  hiddenContent: React.ReactNode;
  id: string;
  hiddenBgClass?: string;
  showSeam?: boolean;
}

const PEEL_FRAMES = [
  "/cloth-peel/frame-1.png",
  "/cloth-peel/frame-2.png",
  "/cloth-peel/frame-3.png",
  "/cloth-peel/frame-4.png",
  "/cloth-peel/frame-5.png",
  "/cloth-peel/frame-6.png",
];

const THREAD_FRAMES: string[] = Array.from(
  { length: 25 },
  (_, i) => "/threads/thread-" + i + ".png"
);
const THREAD_TOTAL = THREAD_FRAMES.length;

function preloadImages(urls: string[]) {
  if (typeof window === "undefined") return;
  urls.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

/* ────────────────────────────────────────────────────────────────────────────
   StitchRipple — cinematic thread activation and stitch loosening at click point
   ──────────────────────────────────────────────────────────────────────────── */
interface StitchRippleProps {
  x: number;
  y: number;
  onComplete: () => void;
  reduced: boolean;
}

function StitchRipple({ x, y, onComplete, reduced }: StitchRippleProps) {
  useEffect(() => {
    if (reduced) {
      const t = setTimeout(onComplete, 120);
      return () => clearTimeout(t);
    }
    const t = setTimeout(onComplete, 650);
    return () => clearTimeout(t);
  }, [onComplete, reduced]);

  if (reduced) {
    return (
      <div
        className="absolute pointer-events-none z-50"
        style={{ left: x - 8, top: y - 8, width: 16, height: 16 }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: "rgba(155, 28, 39, 0.5)" }}
        />
      </div>
    );
  }

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{ left: x, top: y }}
    >
      {/* Central maroon stitch knot */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 8,
          height: 8,
          left: -4,
          top: -4,
          background: "#9B1C27",
          boxShadow: "0 0 10px rgba(155,28,39,0.8)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.8, 1], opacity: [0, 1, 0.9] }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />

      {/* Inner stitch loosening ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 48,
          height: 48,
          left: -24,
          top: -24,
          border: "2px dashed #9B1C27",
          boxShadow: "0 0 14px rgba(155,28,39,0.25)",
        }}
        initial={{ scale: 0, opacity: 0, rotate: 0 }}
        animate={{
          scale: [0, 0.7, 1.3],
          opacity: [0, 0.85, 0],
          rotate: [0, 45, 90],
        }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {/* Outer fabric deformation ripple */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 96,
          height: 96,
          left: -48,
          top: -48,
          border: "1px solid rgba(155,28,39,0.35)",
          boxShadow: "0 0 24px rgba(155,28,39,0.15), inset 0 0 12px rgba(155,28,39,0.06)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 0.5, 1.6],
          opacity: [0, 0.6, 0],
        }}
        transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.05 }}
      />

      {/* Radial thread stitches loosening outward */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = i * 45 * (Math.PI / 180);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: 0,
              top: 0,
              width: 2.5,
              height: i % 2 === 0 ? 24 : 16,
              background: "linear-gradient(to bottom, #9B1C27, rgba(155,28,39,0))",
              borderRadius: 1.5,
              transformOrigin: "center top",
              transform: `rotate(${i * 45}deg) translateX(-1px)`,
            }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{
              scaleY: [0, 1.2, 0.4],
              opacity: [0, 0.75, 0],
              x: dx * 8,
              y: dy * 8,
            }}
            transition={{
              duration: 0.55,
              delay: 0.08 + i * 0.02,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          />
        );
      })}

      {/* Subtle gold tailoring gleam */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 14,
          height: 14,
          left: -7,
          top: -7,
          background: "radial-gradient(circle, rgba(212,180,74,0.6) 0%, rgba(212,180,74,0) 70%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 2.2, 0], opacity: [0, 0.7, 0] }}
        transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
      />
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   ClothReveal Component
   ──────────────────────────────────────────────────────────────────────────── */
export function ClothReveal({
  clothContent,
  hiddenContent,
  id,
  showSeam: enableSeam = false,
}: ClothRevealProps) {
  const [phase, setPhase] = useState<"closed" | "animating" | "open" | "folding">("closed");
  const [peelFrame, setPeelFrame] = useState(0);
  const [threadFrame, setThreadFrame] = useState(0);
  const [isThreadHovered, setIsThreadHovered] = useState(false);

  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);
  const isBusy = phase === "animating" || phase === "folding";
  const prefersReduced = usePreferReducedMotion();

  const frontCoverRef = useRef<HTMLDivElement | null>(null);
  const hiddenContainerRef = useRef<HTMLDivElement | null>(null);

  const hoverIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const threadIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const peelIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const preloaded = useRef(false);

  useEffect(() => {
    if (!preloaded.current) {
      preloaded.current = true;
      preloadImages([
        ...PEEL_FRAMES,
        ...THREAD_FRAMES,
        "/cloth-peel/bg-chapter.jpg",
        "/new-fabric.jpg",
      ]);
    }
  }, []);

  const stopHover = useCallback(() => {
    if (hoverIntervalRef.current) {
      clearInterval(hoverIntervalRef.current);
      hoverIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isThreadHovered && phase === "closed") {
      hoverIntervalRef.current = setInterval(() => {
        setThreadFrame((f) => (f + 1) % THREAD_TOTAL);
      }, 80);
    } else {
      stopHover();
    }
    return stopHover;
  }, [isThreadHovered, phase, stopHover]);

  const runPeelFrames = useCallback(() => {
    setPeelFrame(0);
    let step = 0;
    peelIntervalRef.current = setInterval(() => {
      step += 1;
      if (step < PEEL_FRAMES.length) {
        setPeelFrame(step);
      } else {
        clearInterval(peelIntervalRef.current!);
        peelIntervalRef.current = null;
      }
    }, 70);
  }, []);

  // ── TRIGGER FALL: Page 2 peels and drops away to reveal Page 5 underneath ──
  const triggerFall = useCallback(() => {
    if (isBusy || phase !== "closed") return;
    stopHover();
    setPhase("animating");

    // 1. Thread frame animation
    let threadStep = 0;
    threadIntervalRef.current = setInterval(() => {
      threadStep += 1;
      if (threadStep < THREAD_TOTAL) {
        setThreadFrame(threadStep);
      } else {
        clearInterval(threadIntervalRef.current!);
        threadIntervalRef.current = null;

        // 2. Make revealed content visible underneath
        if (hiddenContainerRef.current) {
          hiddenContainerRef.current.style.display = "block";
        }

        // 3. Start peel frames
        runPeelFrames();

        // 4. Animate front cover cloth pulling/falling downward
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (frontCoverRef.current) {
              frontCoverRef.current.style.transition =
                "transform 1.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 1.35s cubic-bezier(0.4, 0, 0.2, 1)";
              frontCoverRef.current.style.transform = "translate3d(0, 105%, 0)";
              frontCoverRef.current.style.opacity = "0.2";
            }
          });
        });

        // 5. Complete transition
        setTimeout(() => {
          if (frontCoverRef.current) {
            frontCoverRef.current.style.display = "none";
          }
          setRipple(null);
          setPhase("open");
        }, 1400);
      }
    }, 45);
  }, [isBusy, phase, stopHover, runPeelFrames]);

  // ── FOLD BACK: smoothly restore front cover Page 2 ──
  const handleFoldBack = useCallback(() => {
    if (isBusy) return;
    setPhase("folding");
    setPeelFrame(0);

    if (frontCoverRef.current) {
      frontCoverRef.current.style.display = "block";
      frontCoverRef.current.style.transition = "none";
      frontCoverRef.current.style.transform = "translate3d(0, 105%, 0)";
      frontCoverRef.current.style.opacity = "0.2";
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (frontCoverRef.current) {
          frontCoverRef.current.style.transition =
            "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)";
          frontCoverRef.current.style.transform = "translate3d(0, 0%, 0)";
          frontCoverRef.current.style.opacity = "1";
        }
      });
    });

    setTimeout(() => {
      if (hiddenContainerRef.current) {
        hiddenContainerRef.current.style.display = "none";
      }
      setPhase("closed");
      setThreadFrame(0);
    }, 1300);
  }, [isBusy]);

  // ── CLICK ON PAGE 2: ripple at point, then trigger fall ──
  const handleClothClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (phase !== "closed" || isBusy) return;

      const target = e.target as HTMLElement;
      // Exclude menu, navigation, links, or specific no-reveal controls
      if (target.closest("button, a, nav, [role='button'], [data-no-reveal]")) {
        return;
      }

      const rect = frontCoverRef.current?.getBoundingClientRect();
      if (!rect) return;

      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      setRipple({ x: clickX, y: clickY });
    },
    [phase, isBusy]
  );

  const handleRippleComplete = useCallback(() => {
    triggerFall();
  }, [triggerFall]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (hoverIntervalRef.current) clearInterval(hoverIntervalRef.current);
      if (threadIntervalRef.current) clearInterval(threadIntervalRef.current);
      if (peelIntervalRef.current) clearInterval(peelIntervalRef.current);
    };
  }, []);

  const isOpen = phase === "open";

  return (
    <div id={id} className="relative w-full overflow-hidden">
      {/* ── BACK / REVEALED LAYER: Existing Page 5 detailed sectors ── */}
      <div
        ref={hiddenContainerRef}
        id={`${id}-revealed`}
        className="w-full"
        style={{
          display: isOpen || phase === "animating" || phase === "folding" ? "block" : "none",
          backgroundColor: "#1C0A0E",
          backgroundImage:
            "radial-gradient(ellipse at 15% 25%, rgba(139,24,34,0.20) 0%, transparent 55%)," +
            "radial-gradient(ellipse at 85% 75%, rgba(195,158,58,0.09) 0%, transparent 55%)," +
            "url('/cloth-peel/bg-chapter.jpg')",
          backgroundRepeat: "no-repeat,no-repeat,repeat",
          backgroundSize: "100% 100%,100% 100%,580px auto",
          backgroundPosition: "center,center,center top",
          boxShadow:
            "inset 0 32px 56px -12px rgba(0,0,0,0.92),inset 0 -32px 56px -12px rgba(0,0,0,0.72)",
        }}
      >
        {/* Top fade */}
        <div
          className="w-full h-16 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0) 100%)",
          }}
        />

        {/* Heritage label */}
        <div className="pt-2 sm:pt-4 pb-2 flex items-center justify-center gap-3 select-none pointer-events-none">
          <span className="block w-10 sm:w-16 h-px" style={{ background: "rgba(212,180,74,0.38)" }} />
          <span
            className="label-exclusive-heritage"
            style={{
              fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
              fontWeight: 600,
              fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: "rgba(212,180,74,0.75)",
            }}
          >
            Exclusive Heritage
          </span>
          <span className="block w-10 sm:w-16 h-px" style={{ background: "rgba(212,180,74,0.38)" }} />
        </div>

        {/* Existing Page 5 Content */}
        <div className="relative z-10">{hiddenContent}</div>

        {/* Fold back button */}
        <div className="w-full flex items-center justify-center pb-14 pt-4 relative z-20">
          <button
            type="button"
            onClick={handleFoldBack}
            disabled={isBusy}
            className="group flex items-center justify-center gap-3 px-8 py-3 rounded-full border transition-all duration-300 hover:scale-105 disabled:opacity-50 cursor-pointer"
            style={{
              borderColor: "rgba(212,180,74,0.42)",
              background: "rgba(18,6,8,0.78)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 6px 22px rgba(0,0,0,0.45)",
            }}
          >
            <span
              className="text-xs sm:text-sm tracking-[0.26em] uppercase font-medium transition-colors"
              style={{ fontFamily: "var(--font-inter)", color: "rgba(212,180,74,0.85)" }}
            >
              Fold Cloth Back
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(212,180,74,0.85)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── FRONT / COVER LAYER: Page 2 sitting directly in front ── */}
      <div
        ref={frontCoverRef}
        id={`${id}-front-cover`}
        className={isOpen ? "absolute inset-0 w-full pointer-events-none" : "relative w-full"}
        style={{
          cursor: phase === "closed" ? "pointer" : "default",
          transform: "translate3d(0, 0%, 0)",
          willChange: "transform, opacity",
          backfaceVisibility: "hidden",
        }}
        onClick={handleClothClick}
      >
        {/* Page 2 Visual Content (Unchanged) */}
        <div className="relative w-full z-10">{clothContent}</div>

        {/* Stitch ripple animation at click point */}
        <AnimatePresence>
          {ripple && (
            <StitchRipple
              key={`${ripple.x}-${ripple.y}`}
              x={ripple.x}
              y={ripple.y}
              onComplete={handleRippleComplete}
              reduced={prefersReduced}
            />
          )}
        </AnimatePresence>


      </div>
    </div>
  );
}
