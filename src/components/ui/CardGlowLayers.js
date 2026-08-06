/**
 * The layered hover treatment that makes StarEleven's cards feel "alive"
 * instead of flat — same recipe as the reference site's .service-card
 * pattern, StarEleven's own colors:
 *
 *  1. Top accent bar (lime -> electric-yellow) that scales in on hover
 *  2. A faint grid texture that reveals in a soft circle around the cursor
 *  3. A glass-style white spotlight layered on top of the grid
 *  4. A wider lime glow underneath everything, also cursor-tracked
 *
 * Drop this inside any card that has `className="group relative ..."`
 * and sets --mouse-x / --mouse-y (see useCursorGlow). Every card that
 * uses this — Services, Why Choose Us, Trust Bar, Testimonials — stays
 * visually consistent automatically; tune the recipe once, here, and
 * every card updates together.
 */
export default function CardGlowLayers({ accent = true }) {
  return (
    <>
      {accent && (
        <span
          className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-lime to-electric-yellow
            origin-left scale-x-0 transition-transform duration-300 ease-brand group-hover:scale-x-100 z-10"
        />
      )}

      {/* grid-pattern texture, masked to a soft circle around the cursor */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(132,204,22,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(132,204,22,0.25) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          WebkitMaskImage:
            "radial-gradient(120px circle at var(--mouse-x) var(--mouse-y), black 0%, black 20%, transparent 60%)",
          maskImage:
            "radial-gradient(120px circle at var(--mouse-x) var(--mouse-y), black 0%, black 20%, transparent 60%)",
        }}
      />

      {/* glass spotlight — soft white highlight, same cursor mask */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(100px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.015) 40%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(80px circle at var(--mouse-x) var(--mouse-y), black 0%, transparent 100%)",
          maskImage:
            "radial-gradient(80px circle at var(--mouse-x) var(--mouse-y), black 0%, transparent 100%)",
          backdropFilter: "blur(0.5px) brightness(1.05)",
        }}
      />

      {/* wide lime glow underneath */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-brand group-hover:opacity-100 mix-blend-screen"
        style={{
          background:
            "radial-gradient(250px circle at var(--mouse-x) var(--mouse-y), rgba(132,204,22,0.15) 0%, rgba(132,204,22,0.05) 40%, transparent 70%)",
        }}
      />
    </>
  );
}