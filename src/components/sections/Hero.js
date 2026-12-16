import Button from "@/components/ui/Button";
import { BOOKING_URL } from "@/lib/integrations";

const HERO_METRICS = [
  { value: "24/7", label: "Autonomous Operations" },
  { value: "< 2 Wks", label: "Typical Deployment" },
  { value: "100%", label: "Custom-Built Workflows" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-xl md:py-3xl border-b border-zinc-800/70">
      {/* Subtle 3D Cyber-Obsidian Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[380px] rounded-full bg-[#84CC16]/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
        <div className="grid lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
          {/* Left Column (7 cols): Answer-First SEO/AEO/GEO Copy */}
          <div className="lg:col-span-7 text-left">
            <div className="animate-fade-up-1 inline-flex items-center gap-xs border border-[#84CC16]/45 bg-[#84CC16]/10 rounded-full px-3.5 py-1.5 mb-md shadow-[0_0_20px_rgba(132,204,22,0.14)]">
              <span className="w-2 h-2 rounded-full bg-[#84CC16] animate-pulse-dot" />
              <span className="text-xs sm:text-[13px] font-body font-semibold text-[#A3E635] uppercase tracking-wider">
                AI Automation Agency &amp; Multi-Agent Systems
              </span>
            </div>

            <h1 className="animate-fade-up-1 font-heading font-extrabold uppercase tracking-tight text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-white mb-md">
              Custom AI <span className="text-gradient-lime">Automation</span>{" "}
              That Runs Your Business 24/7
            </h1>

            <p className="animate-fade-up-2 text-zinc-300 text-base sm:text-lg max-w-2xl mb-lg leading-relaxed">
              StarEleven engineers production-grade{" "}
              <strong className="font-semibold text-white">
                custom AI agents, n8n and LangGraph workflows, 24/7 WhatsApp
                &amp; web chatbots, and RAG knowledge systems
              </strong>{" "}
              that qualify leads, sync CRMs, and eliminate repetitive manual
              work without adding headcount.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-fade-up-3 flex flex-wrap items-center gap-sm mb-xl">
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                className="shadow-[0_0_28px_rgba(132,204,22,0.3)] hover:shadow-[0_0_38px_rgba(132,204,22,0.48)] transition-shadow"
              >
                Book a Free Strategy Call
              </Button>
              <Button href="/services" variant="ghost" size="lg">
                Explore AI Services
              </Button>
            </div>

            {/* Lawnline-Style Instant Proof & Metrics Strip */}
            <div className="animate-fade-up-3 grid grid-cols-3 gap-sm sm:gap-md max-w-xl pt-md border-t border-zinc-800/90">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#A3E635] leading-tight">
                    {item.value}
                  </span>
                  <span className="text-zinc-400 text-xs sm:text-[13px] mt-0.5 leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): 3D Cyber-Obsidian Live Automation Stage */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-sm lg:pt-0">
            <div className="animate-hero-glow absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(132,204,22,0.16),transparent_65%)]" />

            {/* 3D Layered Pipeline Card */}
            <div className="relative z-10 w-full max-w-[460px] rounded-2xl overflow-hidden border border-zinc-800/95 bg-gradient-to-b from-[#16161A] via-[#101013] to-[#09090B] shadow-[0_28px_70px_rgba(0,0,0,0.85),0_0_35px_rgba(132,204,22,0.12),inset_0_1px_0_rgba(255,255,255,0.08)]">
              {/* Top Electric Lime Light Beam */}
              <div className="h-[3px] w-full bg-gradient-to-r from-[#65A30D] via-[#A3E635] to-[#84CC16]" />

              {/* Window Title Bar */}
              <div className="flex items-center justify-between px-md py-2.5 border-b border-zinc-800/90 bg-[#0C0C0F]/95">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16] shadow-[0_0_8px_#84CC16]" />
                  <span className="ml-2 text-zinc-300 text-xs font-mono tracking-wide">
                    StarEleven Agent Engine
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#84CC16]/12 border border-[#84CC16]/35 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#A3E635]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                  Live
                </span>
              </div>

              {/* Animated Multi-Node Workflow SVG */}
              <div className="relative px-sm pt-sm pb-xs bg-[radial-gradient(circle_at_50%_30%,rgba(132,204,22,0.06),transparent_70%)]">
                <svg
                  viewBox="0 0 400 165"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Automated workflow from New Lead to AI Agent, CRM Updated, and Follow-up Sent"
                >
                  {/* Connector Lines */}
                  <path
                    d="M45,92 L150,55"
                    stroke="#27272A"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                    fill="none"
                  />
                  <path
                    d="M150,55 L255,95"
                    stroke="#27272A"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                    fill="none"
                  />
                  <path
                    d="M255,95 L355,58"
                    stroke="#27272A"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                    fill="none"
                  />

                  {/* Node 1 */}
                  <circle cx="45" cy="92" className="node-cycle node-cycle-1" />
                  <text
                    x="45"
                    y="122"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#D4D4D8"
                  >
                    New Lead
                  </text>

                  {/* Node 2 */}
                  <circle cx="150" cy="55" className="node-cycle node-cycle-2" />
                  <text
                    x="150"
                    y="34"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#D4D4D8"
                  >
                    AI Agent
                  </text>

                  {/* Node 3 */}
                  <circle cx="255" cy="95" className="node-cycle node-cycle-3" />
                  <text
                    x="255"
                    y="125"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#D4D4D8"
                  >
                    CRM Synced
                  </text>

                  {/* Node 4 */}
                  <circle cx="355" cy="58" className="node-cycle node-cycle-4" />
                  <text
                    x="355"
                    y="36"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#D4D4D8"
                  >
                    Reply Sent
                  </text>
                </svg>
              </div>

              {/* Bottom Execution Telemetry Strip */}
              <div className="flex items-center justify-between gap-sm px-md py-3 border-t border-zinc-800/90 bg-[#0C0C0F]">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Workflows Executed
                  </p>
                  <p className="font-heading font-extrabold text-xl text-[#84CC16] leading-tight">
                    180+ / mo
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Avg. Lead Response
                  </p>
                  <p className="font-heading font-bold text-sm text-white leading-tight">
                    &lt; 5 Seconds
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Rotating Dashed Orbit Ring */}
            <svg
              className="hidden sm:block pointer-events-none absolute -top-5 -right-3 w-24 h-24 opacity-35"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="48"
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