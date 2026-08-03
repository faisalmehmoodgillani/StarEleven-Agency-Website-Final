import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-xl md:py-3xl">
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="grid lg:grid-cols-2 gap-2xl items-center">
          {/* Left column: copy */}
          <div className="text-left">
            {/* Pill badge */}
            <div className="animate-fade-up-1 inline-flex items-center gap-xs border border-lime rounded-full px-sm py-xs mb-md">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse-dot" />
              <span className="text-sm font-body font-semibold text-lime uppercase tracking-wide">
                AI Automation Agency
              </span>
            </div>

            {/* Heading */}
            <h1 className="animate-fade-up-1 font-heading font-extrabold uppercase tracking-tight text-5xl leading-[1.1] mb-md">
              We Build AI{" "}
              <span className="text-lime">Automation</span> That Runs Your
              Business While You Sleep
            </h1>

            {/* Subheading */}
            <p className="animate-fade-up-2 text-text-secondary text-lg max-w-xl mb-lg">
              Save hours every week and scale faster with custom AI agents
              and workflow automation built around how your business
              actually runs.
            </p>

            {/* Buttons */}
            <div className="animate-fade-up-3 flex flex-wrap items-center gap-sm mb-md">
              <Button href="/contact" variant="primary" size="lg">
                Book a Free Call
              </Button>
              <Button href="/services" variant="ghost" size="lg">
                See Our Services
              </Button>
            </div>

            {/* Trust line */}
            <p className="animate-fade-up-3 text-text-muted text-sm">
              Trusted by growing businesses using AI to automate their
              operations
            </p>
          </div>

          {/* Right column: animated visual (desktop only) */}
          <div className="hidden lg:flex relative h-[440px] items-center justify-center">
            {/* Dot-grid + glow background */}
            <div className="absolute inset-0 bg-dot-grid rounded-xl" />
            <div className="animate-hero-glow absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(132,204,22,0.08),transparent_60%)]" />

            {/* Floating stat card */}
            <div className="animate-float-card relative z-10 bg-bg-surface border border-border-subtle rounded-lg px-lg py-md shadow-2xl shadow-black/40">
              <p className="text-text-muted text-xs uppercase tracking-wide mb-xs">
                Tasks Automated
              </p>
              <p className="font-heading font-extrabold text-4xl text-lime">
                12,450
              </p>
              <div className="flex items-center gap-xs mt-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                <span className="text-text-secondary text-xs">
                  Running 24/7 across client workflows
                </span>
              </div>
            </div>

            {/* Abstract accent shape */}
            <svg
              className="absolute -top-4 -right-4 w-24 h-24 opacity-40"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="50" cy="50" r="49" stroke="#84CC16" strokeWidth="1.5" strokeDasharray="6 6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
