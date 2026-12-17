import Link from "next/link";

const sizeClasses = {
  sm: "px-sm py-xs text-sm",
  md: "px-md py-sm text-base",
  lg: "px-lg py-md text-lg",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  onClick,
  type = "button",
  className = "",
  icon = null,
  disabled = false,
  target,
  rel,
}) {
  const base =
    "relative inline-flex items-center justify-center gap-xs font-heading font-bold uppercase tracking-wide rounded-md overflow-hidden isolate transition-colors duration-300 ease-brand whitespace-nowrap group/btn";

  const variantClasses =
    variant === "primary"
      ? "bg-lime text-bg-primary"
      : "bg-transparent text-lime border-2 border-lime hover:text-bg-primary";

  const disabledClasses = disabled ? "opacity-60 pointer-events-none" : "";

  return (
    <Component
      as={href ? Link : "button"}
      href={href}
      type={href ? undefined : type}
      onClick={onClick}
      disabled={href ? undefined : disabled}
      aria-disabled={disabled}
      target={target}
      rel={rel}
      className={`${base} ${variantClasses} ${sizeClasses[size]} ${disabledClasses} ${className}`}
    >
      {/* Fill-slide overlay: sirf button hover par chalega */}
      <span
        className={
          variant === "primary"
            ? "absolute inset-0 -z-10 -translate-x-full bg-lime-hover transition-transform duration-300 ease-brand group-hover/btn:translate-x-0"
            : "absolute inset-0 -z-10 -translate-x-full bg-lime transition-transform duration-300 ease-brand group-hover/btn:translate-x-0"
        }
      />
      <span className="relative z-10 flex items-center gap-xs">
        {children}
        {icon && (
          <span className="transition-transform duration-300 ease-brand group-hover/btn:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </Component>
  );
}

function Component({ as: As, ...props }) {
  return <As {...props} />;
}