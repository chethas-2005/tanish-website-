"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PillNav from "@/components/PillNav";

export function SiteHeader() {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState("/");
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  const HIDE_MENU_ROUTES = ["/sectors", "/process", "/detailed-sectors", "/detailed-process"];

  useEffect(() => {
    const updateActiveFromHashOrPath = () => {
      const hash = window.location.hash;
      if (pathname === "/" && hash) {
        setActiveHref(hash);
      } else {
        setActiveHref(pathname || "/");
      }
    };

    updateActiveFromHashOrPath();
    window.addEventListener("hashchange", updateActiveFromHashOrPath);
    return () => window.removeEventListener("hashchange", updateActiveFromHashOrPath);
  }, [pathname]);

  // Check for Page 5 (#sectors-detailed) and Page 6 (#process-detailed)
  useEffect(() => {
    const checkOverlays = () => {
      const page5 = document.getElementById("sectors-detailed");
      const page6 = document.getElementById("process-detailed");
      const isOpen = Boolean(page5 || page6);
      setIsOverlayOpen(isOpen);
    };

    checkOverlays();

    // Observe DOM mutations to immediately detect when Page 5 or Page 6 overlays mount/unmount
    const observer = new MutationObserver(checkOverlays);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  // Return null if current pathname matches any hidden route
  if (HIDE_MENU_ROUTES.includes(pathname)) {
    return null;
  }

  const isHidden = isOverlayOpen;

  const navItems = [
    { label: "Home", href: "/#home" },
    { label: "Sector", href: "/#streams" },
    { label: "Process", href: "/#our-process" },
    { label: "Contact", href: "/#contact" }
  ];

  const handleItemClick = (item: any) => {
    setActiveHref(item.href);
    if (item.href.startsWith("/#") && pathname === "/") {
      const targetId = item.href.replace("/#", "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-4 right-4 md:top-6 md:right-6 z-[1000] pointer-events-none transition-all duration-250 ease-out ${
        isHidden
          ? "opacity-0 scale-90 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
      aria-hidden={isHidden ? "true" : undefined}
    >
      <div className={isHidden ? "pointer-events-none" : "pointer-events-auto"}>
        {!isHidden && (
          <PillNav
            logo="/brand-logo.png"
            logoAlt="Tanish Menu"
            items={navItems}
            activeHref={activeHref}
            size="lg"
            collapse="always"
            layout="split"
            itemStyle="pill"
            hoverEffect="fill"
            indicator="dot"
            theme="dark"
            linkComponent={Link}
            onItemClick={handleItemClick}
            style={{
              ['--pn-h' as any]: 'clamp(56px, 6vw, 64px)',
              ['--pn-mark' as any]: 'clamp(46px, 5.2vw, 54px)',
            }}
          />
        )}
      </div>
    </header>
  );
}

export default SiteHeader;
