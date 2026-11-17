"use client";

import React, { useRef, useMemo, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import "./FlowingMenu.css";

export interface FlowingMenuItem {
  link: string;
  text: string;
  image?: string | null;
  onClick?: () => void;
}

interface FlowingMenuProps {
  items: FlowingMenuItem[];
  prefersReducedMotion?: boolean;
}

const findDistanceSq = (x1: number, y1: number, x2: number, y2: number) => {
  const dx = x1 - x2;
  const dy = y1 - y2;
  return dx * dx + dy * dy;
};

const findClosestEdge = (x: number, y: number, w: number, h: number): "top" | "bottom" => {
  const dTop = findDistanceSq(x, y, w / 2, 0);
  const dBottom = findDistanceSq(x, y, w / 2, h);
  return dTop < dBottom ? "top" : "bottom";
};

function FlowingMenuItemComponent({
  item,
  prefersReducedMotion = false,
}: {
  item: FlowingMenuItem;
  prefersReducedMotion?: boolean;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerWrapRef = useRef<HTMLDivElement>(null);

  // Touch device detection (SSR-safe)
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    setIsTouch(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const repeatedMarqueeItems = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, idx) => (
        <React.Fragment key={idx}>
          <span className="flowing-menu__marquee-text">{item.text}</span>
          {item.image ? (
            <div
              className="flowing-menu__marquee-img"
              style={{ backgroundImage: `url(${item.image})` }}
              aria-hidden="true"
            />
          ) : (
            <div className="flowing-menu__marquee-spacer" aria-hidden="true" />
          )}
        </React.Fragment>
      )),
    [item.text, item.image]
  );

  // ── Shared: show / hide marquee via GSAP ────────────────────────────────
  const showMarquee = useCallback(
    (edge: "top" | "bottom") => {
      if (prefersReducedMotion) return;
      if (!marqueeRef.current || !marqueeInnerWrapRef.current) return;
      gsap.killTweensOf([marqueeRef.current, marqueeInnerWrapRef.current]);
      gsap
        .timeline({ defaults: { duration: 0.55, ease: "expo.out" } })
        .set(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
        .set(marqueeInnerWrapRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0)
        .to([marqueeRef.current, marqueeInnerWrapRef.current], { y: "0%" }, 0);
    },
    [prefersReducedMotion]
  );

  const hideMarquee = useCallback(
    (edge: "top" | "bottom") => {
      if (prefersReducedMotion) return;
      if (!marqueeRef.current || !marqueeInnerWrapRef.current) return;
      gsap.killTweensOf([marqueeRef.current, marqueeInnerWrapRef.current]);
      gsap
        .timeline({ defaults: { duration: 0.55, ease: "expo.out" } })
        .to(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
        .to(marqueeInnerWrapRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0);
    },
    [prefersReducedMotion]
  );

  // ── Desktop: mouse enter / leave ────────────────────────────────────────
  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouch) return;
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    showMarquee(findClosestEdge(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height));
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouch) return;
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    hideMarquee(findClosestEdge(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height));
  };

  // ── Touch: pointerdown → show strip → navigate after delay ──────────────
  const touchNavTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartPos = useRef<{ x: number; y: number } | null>(null);
  const touchActivated = useRef(false);

  useEffect(() => {
    // Cleanup timer on unmount only
    return () => {
      if (touchNavTimerRef.current !== null) {
        clearTimeout(touchNavTimerRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (!isTouch) return;
    // Do NOT call e.preventDefault() here — it causes iOS Safari to fire
    // pointercancel immediately, killing the entire pointer sequence.
    touchStartPos.current = { x: e.clientX, y: e.clientY };
    touchActivated.current = true;
    showMarquee("bottom");

    if (touchNavTimerRef.current !== null) clearTimeout(touchNavTimerRef.current);
    touchNavTimerRef.current = setTimeout(() => {
      if (touchActivated.current && item.onClick) {
        touchActivated.current = false;
        item.onClick();
      }
    }, 500);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (!isTouch || !touchStartPos.current) return;
    const dx = e.clientX - touchStartPos.current.x;
    const dy = e.clientY - touchStartPos.current.y;
    // Cancel if the user is scrolling (dragged > 8px)
    if (Math.sqrt(dx * dx + dy * dy) > 8) {
      touchActivated.current = false;
      if (touchNavTimerRef.current !== null) {
        clearTimeout(touchNavTimerRef.current);
        touchNavTimerRef.current = null;
      }
      hideMarquee("bottom");
      touchStartPos.current = null;
    }
  };

  const handlePointerCancel = () => {
    if (!isTouch) return;
    touchActivated.current = false;
    if (touchNavTimerRef.current !== null) {
      clearTimeout(touchNavTimerRef.current);
      touchNavTimerRef.current = null;
    }
    hideMarquee("bottom");
    touchStartPos.current = null;
  };

  // ── Keyboard / click (desktop fallback) ─────────────────────────────────
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Always prevent the <a> href from firing — navigation is handled by
    // onClick (desktop) or the pointerdown timer (touch).
    e.preventDefault();
    if (!isTouch && item.onClick) {
      item.onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key === "Enter" && item.onClick) {
      e.preventDefault();
      item.onClick();
    }
  };

  return (
    <div className="flowing-menu__item" ref={itemRef}>
      <a
        href={item.link}
        className="flowing-menu__item-link"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerCancel={handlePointerCancel}
        // onPointerUp intentionally omitted — lifting the finger must NOT
        // cancel the navigation timer. Only a scroll gesture (pointercancel)
        // or a drag (pointermove > 8px) should cancel it.
      >
        <span className="flowing-menu__item-title">{item.text}</span>
      </a>

      <div className="flowing-menu__marquee" ref={marqueeRef} aria-hidden="true">
        <div className="flowing-menu__marquee-inner-wrap" ref={marqueeInnerWrapRef}>
          <div className="flowing-menu__marquee-inner">
            {repeatedMarqueeItems}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlowingMenu({ items = [], prefersReducedMotion = false }: FlowingMenuProps) {
  return (
    <div className="flowing-menu-wrap">
      <nav className="flowing-menu" aria-label="Menu navigation">
        {items.map((item, index) => (
          <FlowingMenuItemComponent
            key={`${item.text}-${index}`}
            item={item}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </nav>
    </div>
  );
}

export default FlowingMenu;
