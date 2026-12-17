"use client";

import Link from "next/link";
import { Mail, MessageCircle, Clock, ArrowUpRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";
import { BOOKING_URL } from "@/lib/integrations";

export default function FooterGetInTouch() {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-lg transition-all duration-300 ease-brand hover:border-[#84CC16]/50 hover:shadow-xl hover:shadow-black/40"
    >
      <CardGlowLayers />
      <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#84CC16]/80 to-transparent z-20" />

      <div className="relative z-10 flex flex-col gap-md">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#84CC16]/35 bg-[#84CC16]/10 px-3 py-0.5 mb-sm">
            <Sparkles className="w-3 h-3 text-[#84CC16]" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#A3E635]">
              Get in Touch
            </span>
          </div>
          <h3 className="font-heading text-lg font-bold text-white leading-snug">
            Ready to automate your daily work?
          </h3>
          <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
            <span>Typically replies within 24 hours</span>
          </p>
        </div>

        {/* Direct Contact Links */}
        <div className="flex flex-col gap-2.5 border-y border-zinc-800/80 py-sm">
          <a
            href="mailto:hello@starelevenai.com"
            className="flex items-center justify-between gap-2 text-sm text-zinc-300 hover:text-[#A3E635] transition-colors"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 shrink-0 rounded-lg bg-[#84CC16]/10 border border-[#84CC16]/30 flex items-center justify-center">
                <Mail className="w-3.5 h-3.5 text-[#84CC16]" />
              </span>
              <span className="truncate">hello@starelevenai.com</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
          </a>

          <a
            href="https://wa.me/923434379809"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 text-sm text-zinc-300 hover:text-[#A3E635] transition-colors"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 shrink-0 rounded-lg bg-[#84CC16]/10 border border-[#84CC16]/30 flex items-center justify-center">
                <MessageCircle className="w-3.5 h-3.5 text-[#84CC16]" />
              </span>
              <span className="truncate">+92 343 4379809</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
          </a>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="w-full justify-center"
          >
            Book a Free Call
          </Button>
          <Button
            href="/contact"
            variant="ghost"
            size="sm"
            className="w-full justify-center"
          >
            Contact Page
          </Button>
        </div>
      </div>
    </div>
  );
}