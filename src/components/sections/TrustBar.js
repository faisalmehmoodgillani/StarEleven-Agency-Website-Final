"use client";

import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const TOOLS = [
  {
    name: "LangChain",
    tag: "Agents",
    role: "Tool-calling chains & structured AI reasoning",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
        <circle cx="13" cy="13" r="7.5" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="27" cy="27" r="7.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M18 18l4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "LangGraph",
    tag: "Orchestration",
    role: "Stateful multi-agent graphs & HITL guardrails",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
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
    tag: "Workflows",
    role: "Event-driven API, CRM & WhatsApp pipelines",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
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
  {
    name: "RAG & Vector DB",
    tag: "Knowledge",
    role: "Private company SOPs, PDFs & live context retrieval",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
        <ellipse cx="20" cy="11" rx="11" ry="4.5" stroke="currentColor" strokeWidth="2" />
        <path
          d="M9 11v9c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-9"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M9 20v9c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-9"
          stroke="currentColor"
          strokeWidth="2"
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
      className="cyber-card-3d group relative flex items-start gap-3.5 overflow-hidden rounded-2xl p-4"
    >
      <CardGlowLayers />

      <span
        className="relative z-10 flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-zinc-900 border border-zinc-800
          text-[#A3E635] transition-all duration-300 ease-brand group-hover:text-[#09090B] group-hover:bg-[#84CC16] group-hover:border-[#84CC16]
          shadow-[0_0_0_rgba(132,204,22,0)] group-hover:shadow-[0_0_22px_rgba(132,204,22,0.45)]"
      >
        {tool.icon}
      </span>

      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading font-bold text-white text-base leading-tight">
            {tool.name}
          </h3>
          <span className="rounded-md bg-zinc-900/90 border border-zinc-800 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 group-hover:border-[#84CC16]/40 group-hover:text-[#A3E635] transition-colors">
            {tool.tag}
          </span>
        </div>
        <p className="text-zinc-400 text-xs mt-1 leading-relaxed">
          {tool.role}
        </p>
      </div>
    </div>
  );
}

export default function TrustBar() {
  return (
    <section
      aria-labelledby="core-stack-heading"
      className="relative bg-[#09090B] py-xl border-b border-zinc-800/80"
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="flex flex-col items-center text-center mb-lg">
          <div className="flex items-center justify-center gap-sm mb-2">
            <span className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-[#84CC16]/60" />
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A3E635]">
              Core Automation Stack
            </span>
            <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-[#84CC16]/60" />
          </div>

          <h2
            id="core-stack-heading"
            className="font-heading font-bold text-lg sm:text-xl text-zinc-200 tracking-tight"
          >
            Engineered on Production-Grade Agentic &amp; Workflow Infrastructure
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-sm md:gap-md">
          {TOOLS.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}