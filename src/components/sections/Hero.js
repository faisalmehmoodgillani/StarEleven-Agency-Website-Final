import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";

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
              <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">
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

            {/* Automation workflow motion graphic — a self-contained
                animated "dashboard" panel standing in for a demo video.
                A pulse travels node-to-node (SMIL animateMotion, chained
                via begin="prev.end" so timing never drifts), and each
                node's glow ring lights up exactly when the pulse arrives. */}
            <div className="relative z-10 w-full max-w-[440px] aspect-video rounded-xl overflow-hidden border border-white/5 shadow-2xl shadow-black/50 bg-gradient-to-b from-bg-surface to-[#141414]">
              {/* top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-lime to-electric-yellow z-10" />

              {/* window chrome header */}
              <div className="flex items-center gap-xs px-sm py-xs border-b border-border-subtle bg-bg-secondary/70">
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-lime/70" />
                <span className="ml-xs text-text-muted text-xs font-body">
                  StarEleven Automation — Live
                </span>
              </div>

              {/* workflow canvas */}
              <div className="relative h-[calc(100%-2.25rem)]">
                <svg viewBox="0 0 400 160" className="w-full h-full">
                  {/* connector lines */}
                  <path d="M40,90 L150,55" stroke="#27272A" strokeWidth="2" fill="none" />
                  <path d="M150,55 L260,95" stroke="#27272A" strokeWidth="2" fill="none" />
                  <path d="M260,95 L360,60" stroke="#27272A" strokeWidth="2" fill="none" />

                  {/* Each node cycles through the same 6s loop, but its
                      "active" (lime + glow) window sits at a different
                      slice of that loop — so only one node is lit at a
                      time, and it moves forward through the chain on
                      its own, forever. */}
                  <circle cx="40" cy="90" className="node-cycle node-cycle-1" />
                  <text x="40" y="118" textAnchor="middle" fontSize="10" fill="#7F7F76">New Lead</text>

                  <circle cx="150" cy="55" className="node-cycle node-cycle-2" />
                  <text x="150" y="35" textAnchor="middle" fontSize="10" fill="#7F7F76">AI Agent</text>

                  <circle cx="260" cy="95" className="node-cycle node-cycle-3" />
                  <text x="260" y="123" textAnchor="middle" fontSize="10" fill="#7F7F76">CRM Updated</text>

                  <circle cx="360" cy="60" className="node-cycle node-cycle-4" />
                  <text x="360" y="40" textAnchor="middle" fontSize="10" fill="#7F7F76">Follow-up Sent</text>
                </svg>
              </div>

              {/* subtle top gradient so the overlaid stat badge stays readable */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-transparent" />
            </div>

            {/* Floating stat badge, overlaid on the video's bottom-left corner */}
            <div className="animate-float-card absolute left-4 bottom-4 z-20 bg-gradient-to-b from-bg-surface/95 to-[#141414]/95 backdrop-blur-sm border border-white/5 rounded-lg px-md py-sm shadow-2xl shadow-black/40">
              <p className="text-text-muted text-xs uppercase tracking-wide mb-xs">
                Tasks Automated
              </p>
              <p className="font-heading font-extrabold text-3xl text-lime">
                180+
              </p>
              <div className="flex items-center gap-xs mt-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                <span className="text-text-secondary text-xs">
                  Automated this month, growing every week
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