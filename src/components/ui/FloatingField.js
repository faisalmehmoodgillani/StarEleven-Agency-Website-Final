/**
 * Floating-label input/textarea. Uses the CSS-only "peer" + placeholder
 * trick (placeholder=" " single space + peer-placeholder-shown) so the
 * label animation itself needs zero JS — only visible/hidden state
 * (focus, has-value) drives it, which is exactly what CSS pseudo-classes
 * already track natively.
 *
 * Optional `icon` renders a lucide icon inside the field on the left; it
 * shifts to lime on focus along with the label.
 */
export default function FloatingField({
  id,
  label,
  type = "text",
  as = "input",
  required = false,
  rows = 4,
  name,
  icon: Icon,
}) {
  const leftPad = Icon ? "pl-[2.6rem]" : "px-sm";
  const sharedClasses = `peer w-full bg-white/5 border border-border-subtle rounded-md ${leftPad} pr-sm pt-md pb-xs
    text-text-primary placeholder-transparent transition-all duration-[250ms] ease-brand
    focus:outline-none focus:border-lime focus:shadow-[0_0_0_3px_rgba(132,204,22,0.15)]`;

  const labelClasses = `absolute ${Icon ? "left-[2.6rem]" : "left-sm"} top-1.5 text-xs text-text-secondary transition-all duration-[250ms] ease-brand pointer-events-none
    peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-text-muted
    peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-lime`;

  return (
    <div className="relative">
      {as === "textarea" ? (
        <textarea
          id={id}
          name={name ?? id}
          placeholder=" "
          required={required}
          rows={rows}
          className={`${sharedClasses} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={name ?? id}
          type={type}
          placeholder=" "
          required={required}
          className={sharedClasses}
        />
      )}
      {Icon && (
        <Icon
          className={`pointer-events-none absolute left-sm ${
            as === "textarea" ? "top-md" : "top-1/2 -translate-y-1/2"
          } w-4 h-4 text-text-muted transition-colors duration-[250ms] ease-brand peer-focus:text-lime`}
        />
      )}
      <label htmlFor={id} className={labelClasses}>
        {label}
        {required && <span className="text-lime"> *</span>}
      </label>
    </div>
  );
}
