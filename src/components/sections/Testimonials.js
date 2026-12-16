"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const CARD_WIDTH = 360;
const GAP = 24;
const ITEM_WIDTH = CARD_WIDTH + GAP;
const SPEED = 40;

function TestimonialCard({ item, index }) {
  const rotateClass = index % 2 === 0 ? "-rotate-1" : "rotate-1";
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%", width: CARD_WIDTH }}
      className={`group relative shrink-0 overflow-hidden bg-gradient-to-b from-[#121215] to-[#09090B]
        border border-zinc-800 rounded-xl p-lg transition-all duration-300 ease-brand
        hover:rotate-0 hover:-translate-y-1 hover:border-[#84CC16]/50 hover:shadow-[0_20px_45px_rgba(0,0,0,0.65)]
        ${rotateClass}`}
    >
      <CardGlowLayers />

      <div className="relative z-10">
        <div className="flex items-center gap-0.5 mb-md">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < item.rating
                  ? "fill-electric-yellow text-electric-yellow"
                  : "fill-transparent text-zinc-700"
              }`}
            />
          ))}
        </div>

        <p className="text-zinc-300 text-base italic leading-relaxed mb-md">
          &ldquo;{item.quote}&rdquo;
        </p>

        <div className="flex items-center gap-sm">
          <span className="w-11 h-11 shrink-0 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/35 text-[#A3E635] font-bold text-sm flex items-center justify-center">
            {item.avatarInitials}
          </span>
          <div>
            <p className="text-white font-semibold text-sm">{item.name}</p>
            <p className="text-zinc-400 text-xs">
              {item.role}, {item.company}
            </p>
          </div>
        </div>
      </div>
    </div>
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
      className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 85% 0%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Client Feedback
          </span>
          <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm">
            What <span className="text-[#84CC16]">Early Clients</span> Are Saying
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Feedback from businesses deploying custom AI agents, lead capture,
            and workflow automation with StarEleven.
          </p>
        </div>
      </div>

      <div
        onMouseEnter={pause}
        onMouseLeave={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
        className="relative w-full [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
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

      <div className="flex items-center justify-center gap-xs mt-lg">
        {testimonials.map((item, i) => (
          <span
            key={item.id}
            className={`w-2 h-2 rounded-full transition-all duration-300 ease-brand ${
              i === activeIndex ? "bg-[#84CC16] scale-125" : "bg-zinc-700"
            }`}
          />
        ))}
      </div>
    </section>
  );
}