"use client";

import { useEffect, useRef, useState } from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const CARD_WIDTH = 370;
const GAP = 24;
const ITEM_WIDTH = CARD_WIDTH + GAP;
const SPEED = 38;

function TestimonialCard({ item, index }) {
  const rotateClass = index % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]";
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <article
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%", width: CARD_WIDTH }}
      className={`cyber-card-3d group relative flex shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-lg
        hover:rotate-0 ${rotateClass}`}
    >
      <CardGlowLayers />

      {/* Top Specular Edge Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#84CC16]/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-md">
          <div
            role="img"
            className="flex items-center gap-0.5"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                aria-hidden="true"
                className={`w-4 h-4 ${
                  i < item.rating
                    ? "fill-[#84CC16] text-[#84CC16]"
                    : "fill-transparent text-zinc-700"
                }`}
              />
            ))}
          </div>

          <Quote
            className="w-5 h-5 text-zinc-700 group-hover:text-[#84CC16]/60 transition-colors"
            aria-hidden="true"
          />
        </div>

        <blockquote className="text-zinc-200 text-sm sm:text-[15px] leading-relaxed mb-lg">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-sm pt-sm border-t border-zinc-800/80">
        <div className="flex items-center gap-sm min-w-0">
          <span className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-b from-[#84CC16]/25 to-[#84CC16]/10 border border-[#84CC16]/40 text-[#A3E635] font-heading font-bold text-xs flex items-center justify-center shadow-[0_0_16px_rgba(132,204,22,0.15)]">
            {item.avatarInitials}
          </span>
          <div className="min-w-0">
            <h3 className="font-heading text-white font-bold text-sm truncate">
              {item.name}
            </h3>
            <p className="text-zinc-400 text-xs truncate">
              {item.role}, {item.company}
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 font-mono text-[10px] text-zinc-400 group-hover:border-[#84CC16]/35 group-hover:text-[#A3E635] transition-colors">
          <CheckCircle2 className="w-3 h-3 text-[#84CC16]" aria-hidden="true" />
          Client
        </span>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const track = [...testimonials, ...testimonials];
  const singleSetWidth = ITEM_WIDTH * testimonials.length;

  const [offset, setOffset] = useState(0);
  const pausedRef = useRef(false);
  const rafRef = useRef(null);
  const lastTsRef = useRef(null);

  useEffect(() => {
    function step(ts) {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      if (!pausedRef.current) {
        setOffset((prev) => {
          let next = prev + SPEED * dt;
          if (next >= singleSetWidth) next -= singleSetWidth;
          return next;
        });
      }
      rafRef.current = requestAnimationFrame(step);
    }
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [singleSetWidth]);

  const activeIndex = Math.floor(offset / ITEM_WIDTH) % testimonials.length;

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 85% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
            Client Feedback
          </span>
          <h2
            id="testimonials-heading"
            className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]"
          >
            What <span className="text-gradient-lime">Early Clients</span> Are
            Saying
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Real feedback from teams deploying custom AI agents, 24/7 WhatsApp
            assistants, and automated CRM workflows with StarEleven.
          </p>
        </div>
      </div>

      <div
        onMouseEnter={pause}
        onMouseLeave={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
        className="relative w-full py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
      >
        <div
          className="flex gap-md w-max"
          style={{ transform: `translateX(-${offset}px)` }}
        >
          {track.map((item, i) => (
            <TestimonialCard key={`${item.id}-${i}`} item={item} index={i} />
          ))}
        </div>
      </div>

      {/* ✅ Touch-target friendly pagination dots (visual stays 8px, tap area is >=28px) */}
      <div className="flex items-center justify-center gap-0 mt-lg">
        {testimonials.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`View testimonial from ${item.name}`}
            onClick={() => setOffset(i * ITEM_WIDTH)}
            className="group flex h-8 w-8 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC16]"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ease-brand ${
                i === activeIndex
                  ? "w-6 bg-[#84CC16] shadow-[0_0_10px_#84CC16]"
                  : "w-2 bg-zinc-700 group-hover:bg-zinc-500"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
