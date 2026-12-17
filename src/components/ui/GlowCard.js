"use client";

import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

export default function GlowCard({ children, className = "" }) {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className={`cyber-card-3d group relative overflow-hidden rounded-2xl ${className}`}
    >
      <CardGlowLayers />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}