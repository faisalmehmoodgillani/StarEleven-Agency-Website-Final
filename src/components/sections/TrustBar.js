"use client";

import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const TOOLS = [
  {
    name: "LangChain",
    role: "Chains & AI agents",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <circle cx="13" cy="13" r="7.5" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="27" cy="27" r="7.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M18 18l4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "LangGraph",
    role: "Multi-agent orchestration",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <circle cx="9" cy="10" r="3.4" fill="currentColor" />
        <circle cx="31" cy="10" r="3.4" fill="currentColor" />
        <circle cx="20" cy="21" r="3.4" fill="currentColor" />
        <circle cx="20" cy="33" r="3.4" fill="currentColor" />
        <path
          d="M11.8 12.4L17.6 18.8M28.2 12.4L22.4 18.8M20 24.4V29.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "n8n",
    role: "Workflow automation",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <circle cx="8" cy="20" r="4" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="32" cy="9" r="4" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="32" cy="31" r="4" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M11.6 18.2L28.4 10.6M11.6 21.8L28.4 29.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function ToolCard({ tool }) {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative flex items-center gap-sm flex-1 min-w-[220px] overflow-hidden
        bg-gradient-to-b from-bg-surface to-[#141414] border border-white/5
        rounded-lg px-md py-sm transition-all duration-300 ease-brand
        hover:-translate-y-1 hover:border-lime/20 hover:shadow-2xl hover:shadow-black/40"
    >
      <CardGlowLayers />

      <span
        className="relative z-10 flex items-center justify-center w-12 h-12 shrink-0 rounded-md bg-white/5
          text-text-muted transition-all duration-300 ease-brand group-hover:text-lime group-hover:bg-lime/10
          shadow-[0_0_0_rgba(132,204,22,0)] group-hover:shadow-[0_0_22px_rgba(132,204,22,0.4)]"
      >
        {tool.icon}
      </span>
      <div className="relative z-10">
        <p className="font-heading font-bold text-text-primary text-base leading-tight">
          {tool.name}
        </p>
        <p className="text-text-muted text-xs mt-0.5">{tool.role}</p>
      </div>
    </div>
  );
}

export default function TrustBar() {
  return (
    <section className="bg-bg-secondary py-xl border-y border-border-subtle/60">
      <div className="max-w-container mx-auto px-sm md:px-md">
        {/* Eyebrow label with flanking lines, matches the brand's section-label pattern */}
        <div className="flex items-center justify-center gap-sm mb-lg">
          <span className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-lime/40" />
          <span className="text-xs font-heading font-bold uppercase tracking-[0.15em] text-lime">
            Powering Automation With
          </span>
          <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-lime/40" />
        </div>

        <div className="flex flex-col sm:flex-row gap-sm max-w-3xl mx-auto">
          {TOOLS.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}