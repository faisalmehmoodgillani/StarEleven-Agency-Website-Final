"use client";

import { useRef } from "react";

/**
 * StarEleven base Card.
 * Reusable surface used as the foundation for feature cards, testimonial
 * cards, etc. in later build phases. Matches the same gradient-surface +
 * top accent bar + hover-glow language established in Hero, TrustBar,
 * and ServicesOverview — so any new section built on top of this stays
 * visually consistent with the rest of the site automatically.
 *
 * Props:
 * - accentTop: reveal the lime→electric-yellow top bar on hover (default true)
 * - glow: enable the cursor-following spotlight glow (default false —
 *   opt in for cards that are large/interactive enough to warrant it,
 *   e.g. feature or pricing cards; skip it for small/dense cards like
 *   testimonials where the effect would be distracting)
 * - hover: enable lift + border-glow on hover (default true)
 */
export default function Card({
  children,
  className = "",
  hover = true,
  accentTop = true,
  glow = false,
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!glow || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={glow ? { "--mouse-x": "50%", "--mouse-y": "50%" } : undefined}
      className={`group relative overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-lg p-md
        ${hover ? "transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-lime/20 hover:shadow-2xl hover:shadow-black/40" : ""}
        ${className}`}
    >
      {accentTop && (
        <span
          className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-lime to-electric-yellow
            origin-left scale-x-0 transition-transform duration-300 ease-brand group-hover:scale-x-100 z-10"
        />
      )}

      {glow && (
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-brand group-hover:opacity-100 mix-blend-screen"
          style={{
            background:
              "radial-gradient(250px circle at var(--mouse-x) var(--mouse-y), rgba(132,204,22,0.15) 0%, rgba(132,204,22,0.05) 40%, transparent 70%)",
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}