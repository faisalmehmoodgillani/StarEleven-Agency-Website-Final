/**
 * Shared section wrapper for legal pages (Privacy Policy, Terms of
 * Service). Keeps heading style, spacing, and divider treatment
 * consistent between both pages without duplicating markup.
 */
export default function LegalSection({ title, children }) {
  return (
    <div className="border-b border-border-subtle/60 pb-lg mb-lg last:border-b-0 last:pb-0 last:mb-0">
      <h3 className="font-heading font-bold text-lime text-xl mb-sm">{title}</h3>
      <div className="text-text-secondary text-base leading-relaxed space-y-sm">
        {children}
      </div>
    </div>
  );
}
