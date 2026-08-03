/**
 * StarEleven base Card.
 * A minimal, reusable surface used as the foundation for service cards,
 * testimonial cards, etc. in later build phases. Keeps the dark
 * gradient-surface + subtle border + lift-on-hover pattern from the
 * build guide's component library in one place.
 */
export default function Card({
  children,
  className = "",
  hover = true,
  accentTop = false,
}) {
  return (
    <div
      className={`relative bg-bg-surface border border-border-subtle rounded-lg p-md
        ${accentTop ? "border-t-4 border-t-lime" : ""}
        ${hover ? "transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-lime/40 hover:shadow-2xl" : ""}
        ${className}`}
    >
      {children}
    </div>
  );
}
