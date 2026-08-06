"use client";

import { useRef, useCallback } from "react";

/**
 * Tracks the pointer position relative to the element and writes it to
 * --mouse-x / --mouse-y CSS custom properties on that element. Any card
 * using <CardGlowLayers /> reads these vars to position its cursor-glow,
 * grid-pattern, and glass-spotlight effects.
 *
 * Usage:
 *   const { ref, onMouseMove } = useCursorGlow();
 *   <div ref={ref} onMouseMove={onMouseMove} style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}>
 */
export function useCursorGlow() {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  return { ref, onMouseMove };
}