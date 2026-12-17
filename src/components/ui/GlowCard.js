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
      className={`group relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-[#84CC16]/50 hover:shadow-xl hover:shadow-black/40 ${className}`}
    >
      <CardGlowLayers />
      <div className="relative z-10">{children}</div>
    </div>
  );
}