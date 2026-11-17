"use client";

import React, { useRef, useMemo } from "react";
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

  const repeatedMarqueeItems = useMemo(
    () =>
      Array.from({ length: 4 }).map((_, idx) => (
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

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion) return;
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerWrapRef.current) return;

    const rect = itemRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);

    gsap.killTweensOf([marqueeRef.current, marqueeInnerWrapRef.current]);
    gsap
      .timeline({ defaults: { duration: 0.55, ease: "expo.out" } })
      .set(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
      .set(marqueeInnerWrapRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0)
      .to([marqueeRef.current, marqueeInnerWrapRef.current], { y: "0%" }, 0);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion) return;
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerWrapRef.current) return;

    const rect = itemRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);

    gsap.killTweensOf([marqueeRef.current, marqueeInnerWrapRef.current]);
    gsap
      .timeline({ defaults: { duration: 0.55, ease: "expo.out" } })
      .to(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
      .to(marqueeInnerWrapRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (item.onClick) {
      e.preventDefault();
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
