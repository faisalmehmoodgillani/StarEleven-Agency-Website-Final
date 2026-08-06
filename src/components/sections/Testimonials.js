// PLACEHOLDER CONTENT — replace with real client testimonials once available.
"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const CARD_WIDTH = 360;
const GAP = 24; // matches gap-md (our spacing token)
const ITEM_WIDTH = CARD_WIDTH + GAP;
const SPEED = 40; // px/second — tune this to speed up/slow down the marquee

function TestimonialCard({ item, index }) {
  const rotateClass = index % 2 === 0 ? "-rotate-1" : "rotate-1";
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%", width: CARD_WIDTH }}
      className={`group relative shrink-0 overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-xl p-lg transition-all duration-300 ease-brand
        hover:rotate-0 hover:-translate-y-1 hover:border-lime/20 hover:shadow-2xl hover:shadow-black/40
        ${rotateClass}`}
    >
      <CardGlowLayers />

      <div className="relative z-10">
        {/* star rating */}
        <div className="flex items-center gap-0.5 mb-md">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < item.rating
                  ? "fill-electric-yellow text-electric-yellow"
                  : "fill-transparent text-border-subtle"
              }`}
            />
          ))}
        </div>

        <p className="text-text-secondary text-base italic leading-relaxed mb-md">
          &ldquo;{item.quote}&rdquo;
        </p>

        <div className="flex items-center gap-sm">
          <span className="w-11 h-11 shrink-0 rounded-full bg-lime/20 text-lime font-bold text-sm flex items-center justify-center">
            {item.avatarInitials}
          </span>
          <div>
            <p className="text-text-primary font-semibold text-sm">{item.name}</p>
            <p className="text-text-muted text-xs">
              {item.role}, {item.company}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  // Duplicate the list so the marquee track can loop seamlessly.
  const track = [...testimonials, ...testimonials];
  const singleSetWidth = ITEM_WIDTH * testimonials.length;

  const [offset, setOffset] = useState(0);
  const pausedRef = useRef(false);
  const rafRef = useRef(null);
  const lastTsRef = useRef(null);

  // JS-driven scroll (instead of a CSS keyframe) so the dot indicator
  // below can reflect the *actual* current scroll position, rather than
  // running on its own independent timer that drifts out of sync with
  // what's visually on screen.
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

  // Derived directly from offset during render — no separate effect/state
  // needed, this is a pure calculation, not a sync with an external system.
  const activeIndex = Math.floor(offset / ITEM_WIDTH) % testimonials.length;

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <section
      className="relative py-2xl overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 85% 0%, rgba(132,204,22,0.06) 0%, transparent 60%), #111111",
      }}
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Client Feedback
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary mb-sm">
            What <span className="text-lime">Early Clients</span> Are Saying
          </h2>
          <p className="text-text-secondary">
            We&apos;re a growing agency — here&apos;s honest feedback from the
            businesses we&apos;ve worked with so far.
          </p>
        </div>
      </div>

      {/* Marquee — full-bleed, edges fade via mask so cards don't hard-cut.
          Pauses on hover/touch by flipping pausedRef, which the rAF loop
          above checks every frame. */}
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

      {/* Position-indicator dots — reflect the *actual* testimonial
          currently at the front of the scroll, computed from the same
          offset driving the marquee above (not an independent timer). */}
      <div className="flex items-center justify-center gap-xs mt-lg">
        {testimonials.map((item, i) => (
          <span
            key={item.id}
            className={`w-2 h-2 rounded-full transition-all duration-300 ease-brand ${
              i === activeIndex ? "bg-lime scale-125" : "bg-text-muted"
            }`}
          />
        ))}
      </div>
    </section>
  );
}