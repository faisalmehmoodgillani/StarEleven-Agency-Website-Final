"use client";

import { ArrowRight } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

export default function IndustryGlowCard({ ind, idx, bookingUrl }) {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <article
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="cyber-card-3d group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-[#121215] to-[#09090B] p-lg flex flex-col justify-between transition-all duration-300 ease-brand hover:border-[#84CC16]/50 hover:shadow-[0_18px_42px_rgba(0,0,0,0.7),0_0_24px_rgba(132,204,22,0.12)]"
    >
      <CardGlowLayers />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-sm">
          <span className="rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#A3E635]">
            0{idx + 1}
          </span>
          <span className="font-mono text-[11px] text-zinc-400">
            {ind.techSpec}
          </span>
        </div>

        <h3 className="font-heading text-xl font-bold text-[#A3E635] mb-xs">
          {ind.title}
        </h3>

        <p className="text-xs font-mono text-zinc-400 mb-sm">
          Bottleneck: {ind.problem}
        </p>

        <p className="text-zinc-200 text-sm leading-relaxed">
          {ind.solution}
        </p>
      </div>

      <div className="relative z-10 mt-md pt-sm border-t border-zinc-800/80 flex items-center justify-between">
        <span className="text-xs font-semibold text-[#A3E635]">
          7–14 Day Deployment
        </span>
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#A3E635] transition-colors"
        >
          <span>Scope This Workflow</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}