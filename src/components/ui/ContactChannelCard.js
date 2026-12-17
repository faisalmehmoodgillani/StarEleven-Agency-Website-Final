"use client";

import { Mail, MessageCircle, Calendar, ArrowUpRight } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const CHANNEL_ICONS = {
  email: Mail,
  whatsapp: MessageCircle,
  booking: Calendar,
};

export default function ContactChannelCard({ channel }) {
  const { ref, onMouseMove } = useCursorGlow();
  const Icon = CHANNEL_ICONS[channel.id] || Mail;

  return (
    <a
      ref={ref}
      onMouseMove={onMouseMove}
      href={channel.href}
      target={channel.external ? "_blank" : undefined}
      rel={channel.external ? "noopener noreferrer" : undefined}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="cyber-card-3d group relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-lg flex flex-col justify-between transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-[#84CC16]/50 hover:shadow-xl hover:shadow-black/40"
    >
      <CardGlowLayers />
      <div className="relative z-10">
        <div className="w-11 h-11 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center mb-md">
          <Icon className="w-5 h-5 text-[#84CC16]" />
        </div>
        <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
          {channel.label}
        </p>
        <h2 className="font-heading text-lg font-bold text-white group-hover:text-[#A3E635] transition-colors mb-1">
          {channel.value}
        </h2>
        <p className="text-xs text-zinc-400 leading-relaxed">{channel.note}</p>
      </div>

      <div className="relative z-10 mt-md pt-sm border-t border-zinc-800/80 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A3E635]">
        <span>Open {channel.label}</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </div>
    </a>
  );
}