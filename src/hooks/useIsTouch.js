"use client";

import { useState, useEffect } from "react";

/**
 * Returns true when the device is a touch / pointer-coarse device
 * (phones, tablets). Defaults to false during SSR and before hydration.
 * Updates live if the device type changes (e.g. tablet rotated into
 * pointer mode via keyboard).
 */
export function useIsTouch() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    setIsTouch(mq.matches);

    const handler = (e) => setIsTouch(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isTouch;
}

/**
 * Returns true when WebGL2 is NOT available on this device.
 * Checked once after mount; defaults to false (assume supported).
 */
export function useNoWebGL2() {
  const [noWebGL2, setNoWebGL2] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      if (canvas.getContext("webgl2") === null) {
        setNoWebGL2(true);
      }
    } catch {
      setNoWebGL2(true);
    }
  }, []);

  return noWebGL2;
}
