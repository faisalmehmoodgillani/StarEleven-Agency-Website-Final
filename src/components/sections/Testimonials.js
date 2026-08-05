// PLACEHOLDER CONTENT — replace with real client testimonials once available.
"use client";

import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

function TestimonialCard({ item, index }) {
  const rotateClass = index % 2 === 0 ? "-rotate-1" : "rotate-1";

  return (
    <div
      className={`group relative shrink-0 w-[360px] bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-xl p-lg transition-all duration-300 ease-brand
        hover:rotate-0 hover:-translate-y-1 hover:border-lime/30 hover:shadow-xl hover:shadow-black/30
        ${rotateClass}`}
    >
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
  );
}

export default function Testimonials() {
  // Duplicate the list so the marquee track can loop seamlessly at -50%.
  const track = [...testimonials, ...testimonials];

  return (
    <section className="bg-bg-secondary py-2xl overflow-hidden">
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
            Client Feedback
          </span>
          <h2 className="font-heading font-extrabold uppercase text-4xl text-text-primary mb-sm">
            What Early Clients Are Saying
          </h2>
          <p className="text-text-secondary">
            We&apos;re a growing agency — here&apos;s honest feedback from the
            businesses we&apos;ve worked with so far.
          </p>
        </div>
      </div>

      {/* Marquee — full-bleed, edges fade via mask so cards don't hard-cut */}
      <div
        className="relative w-full [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex gap-md w-max animate-marquee hover:[animation-play-state:paused]">
          {track.map((item, i) => (
            <TestimonialCard key={`${item.id}-${i}`} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}