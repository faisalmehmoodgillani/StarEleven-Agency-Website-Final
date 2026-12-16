import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-xl md:py-3xl">
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="grid lg:grid-cols-2 gap-2xl items-center">
          {/* Left column: Answer-First SEO/AEO/GEO copy */}
          <div className="text-left">
            <div className="animate-fade-up-1 inline-flex items-center gap-xs border border-[#84CC16]/60 bg-[#84CC16]/10 rounded-full px-sm py-xs mb-md">
              <span className="w-2 h-2 rounded-full bg-[#84CC16] animate-pulse-dot" />
              <span className="text-xs sm:text-sm font-body font-semibold text-[#A3E635] uppercase tracking-wide">
                AI Automation Agency &amp; Agentic Workflows
              </span>
            </div>

            <h1 className="animate-fade-up-1 font-heading font-extrabold uppercase tracking-tight text-4xl sm:text-5xl leading-[1.1] text-white mb-md">
              Custom AI <span className="text-[#84CC16]">Automation</span> That
              Runs Workflows 24/7
            </h1>

            <p className="animate-fade-up-2 text-zinc-300 text-base sm:text-lg max-w-xl mb-lg leading-relaxed">
              StarEleven builds custom AI agents, n8n and LangGraph workflow
              automations, chatbots, and knowledge systems that qualify leads,
              update CRMs, and cut manual operational work without adding
              headcount.
            </p>

            <div className="animate-fade-up-3 flex flex-wrap items-center gap-sm mb-md">
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Book a Free Call
              </Button>
              <Button href="/services" variant="ghost" size="lg">
                See Our Services
              </Button>
            </div>

            <p className="animate-fade-up-3 text-zinc-400 text-sm">
              Trusted by growing businesses automating sales, support, and
              operations
            </p>
          </div>

          {/* Right column: 3D Cyber-Obsidian workflow preview */}
          <div className="hidden lg:flex relative h-[440px] items-center justify-center">
            <div className="absolute inset-0 bg-dot-grid rounded-xl" />
            <div className="animate-hero-glow absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(132,204,22,0.12),transparent_62%)]" />

            <div className="relative z-10 w-full max-w-[440px] aspect-video rounded-xl overflow-hidden border border-zinc-800 shadow-[0_24px_60px_rgba(0,0,0,0.75)] bg-gradient-to-b from-[#121215] to-[#09090B]">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#84CC16] to-electric-yellow z-10" />

              <div className="flex items-center gap-xs px-sm py-xs border-b border-zinc-800 bg-[#0C0C0F]/90">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16]" />
                <span className="ml-xs text-zinc-400 text-xs font-body">
                  StarEleven Automation — Live
                </span>
              </div>

              <div className="relative h-[calc(100%-2.25rem)]">
                <svg
                  viewBox="0 0 400 160"
                  className="w-full h-full"
                  role="img"
                  aria-label="Automated workflow from New Lead to AI Agent, CRM Updated, and Follow-up Sent"
                >
                  <path
                    d="M40,90 L150,55"
                    stroke="#27272A"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M150,55 L260,95"
                    stroke="#27272A"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M260,95 L360,60"
                    stroke="#27272A"
                    strokeWidth="2"
                    fill="none"
                  />

                  <circle cx="40" cy="90" className="node-cycle node-cycle-1" />
                  <text
                    x="40"
                    y="118"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#A1A1AA"
                  >
                    New Lead
                  </text>

                  <circle cx="150" cy="55" className="node-cycle node-cycle-2" />
                  <text
                    x="150"
                    y="35"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#A1A1AA"
                  >
                    AI Agent
                  </text>

                  <circle cx="260" cy="95" className="node-cycle node-cycle-3" />
                  <text
                    x="260"
                    y="123"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#A1A1AA"
                  >
                    CRM Updated
                  </text>

                  <circle cx="360" cy="60" className="node-cycle node-cycle-4" />
                  <text
                    x="360"
                    y="40"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#A1A1AA"
                  >
                    Follow-up Sent
                  </text>
                </svg>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-transparent" />
            </div>

            <div className="animate-float-card absolute left-4 bottom-4 z-20 bg-gradient-to-b from-[#121215]/95 to-[#09090B]/95 backdrop-blur-sm border border-zinc-800 rounded-xl px-md py-sm shadow-2xl shadow-black/60">
              <p className="text-zinc-400 text-xs uppercase tracking-wide mb-xs">
                Tasks Automated
              </p>
              <p className="font-heading font-extrabold text-3xl text-[#84CC16]">
                180+
              </p>
              <div className="flex items-center gap-xs mt-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                <span className="text-zinc-300 text-xs">
                  Automated this month, growing every week
                </span>
              </div>
            </div>

            <svg
              className="absolute -top-4 -right-4 w-24 h-24 opacity-40"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="49"
                stroke="#84CC16"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}