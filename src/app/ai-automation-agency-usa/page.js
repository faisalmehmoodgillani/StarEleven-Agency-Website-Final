import Link from "next/link";
import {
  Globe2,
  Bot,
  Workflow,
  MessageSquare,
  Database,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronRight,
  Clock,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductBridgeCard from "@/components/sections/ProductBridgeCard";
import FaqUsa from "@/components/sections/FaqUsa";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import GlowCard from "@/components/ui/GlowCard";
import { services } from "@/data/services";
import {
  usaStats,
  usaIndustries,
  usaComparisonRows,
  usaSaasBridge,
} from "@/data/usaAgency";
import { BOOKING_URL } from "@/lib/integrations";

const ICON_MAP = { Bot, Workflow, MessageSquare, Database };

export const metadata = {
  title:
    "AI Automation Agency for US Businesses | Custom AI Agents, n8n & RAG — StarEleven",
  description:
    "StarEleven is an AI automation agency serving US businesses with custom LangGraph AI agents, n8n workflow automation, 24/7 AI lead & support chatbots, HubSpot/GoHighLevel sync, and private RAG knowledge bases with EST/PST overlap.",
  keywords: [
    "AI Automation Agency USA",
    "AI Automation Agency for Small Businesses USA",
    "Custom AI Agent Development Agency USA",
    "LangGraph AI Agents USA",
    "n8n Workflow Automation Consultant USA",
    "GoHighLevel AI Automation Agency",
    "HubSpot AI Lead Qualification Automation",
    "Private RAG Knowledge Base Enterprise",
    "B2B AI Automation Services United States",
    "StarEleven USA",
  ],
  alternates: {
    canonical: "https://starelevenai.com/ai-automation-agency-usa",
  },
  openGraph: {
    title: "AI Automation Agency for US Businesses | StarEleven",
    description:
      "Custom AI agents, n8n workflow automation, 24/7 lead & support chatbots, and private RAG knowledge bases built for US agencies, SMBs, and growing teams.",
    url: "https://starelevenai.com/ai-automation-agency-usa",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function UsaAgencyPage() {
  const canonicalUrl = "https://starelevenai.com/ai-automation-agency-usa";

  const usaAgencySchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "StarEleven — AI Automation Agency USA",
    url: canonicalUrl,
    logo: "https://starelevenai.com/images/icon.png",
    email: "hello@starelevenai.com",
    telephone: "+92-343-4379809",
    priceRange: "$$",
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    description:
      "StarEleven builds custom autonomous AI agents, n8n workflow automations, 24/7 chatbots, and private RAG knowledge bases for US companies.",
    sameAs: [
      "https://www.facebook.com/starelevenai",
      "https://www.instagram.com/starelevenai/",
      "https://www.linkedin.com/company/starelevenai/",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://starelevenai.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "AI Automation Agency USA",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-zinc-100 pt-16 md:pt-20 overflow-x-clip selection:bg-[#84CC16]/30 selection:text-[#A3E635]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(usaAgencySchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* 1. Answer-First USA Hero + Delivery Snapshot */}
        <section className="relative overflow-hidden py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_30%_30%,#000_45%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="animate-hero-glow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.14),transparent_60%)]"
          />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-zinc-400 mb-md"
            >
              <Link href="/" className="hover:text-[#A3E635] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
              <span className="text-[#A3E635]">
                AI Automation Agency USA
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-xl items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                  <Globe2 className="w-3.5 h-3.5 text-[#84CC16]" />
                  <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                    United States • B2B AI Engineering • EST / PST Overlap
                  </span>
                </div>

                <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                  AI Automation Agency For{" "}
                  <span className="text-gradient-lime">US Businesses</span>
                </h1>

                <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-lg">
                  <strong className="font-semibold text-white">
                    StarEleven is an AI automation agency serving US businesses
                  </strong>{" "}
                  with custom LangGraph AI agents, n8n workflow automations,
                  24/7 lead &amp; support chatbots, and private RAG knowledge
                  bases—helping US agencies, SMBs, and growing teams cut manual
                  busywork with EST/PST overlap and full workflow ownership.
                </p>

                <div className="flex flex-wrap items-center gap-sm">
                  <Button
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="lg"
                    className="shadow-[0_0_28px_rgba(132,204,22,0.3)]"
                  >
                    Book a US Strategy Call
                  </Button>
                  <Link
                    href="/product"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#121215] px-5 py-3 text-sm font-semibold text-zinc-200 hover:border-[#84CC16]/50 hover:text-[#A3E635] transition-colors"
                  >
                    <span>Explore StarEleven Platform</span>
                  </Link>
                </div>
              </div>

              {/* US Collaboration & Security Snapshot Card with Cursor Glow */}
              <GlowCard className="p-lg">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#A3E635] mb-sm">
                  US Collaboration Snapshot
                </span>

                <dl className="space-y-3.5 text-sm mb-md">
                  <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-3">
                    <Clock className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Time-Zone Alignment
                      </dt>
                      <dd className="font-semibold text-white">
                        Dedicated EST &amp; PST Business Overlap
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-3">
                    <ShieldCheck className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Security &amp; Guardrails
                      </dt>
                      <dd className="font-semibold text-white">
                        Isolated Workspaces + HITL Approvals + Source-Cited RAG
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Stack Compatibility
                      </dt>
                      <dd className="font-semibold text-white">
                        HubSpot, GoHighLevel, Slack, Google Workspace, n8n &amp;
                        REST APIs
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-sm border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-300">
                  <span>Serving clients across all US states</span>
                  <Link
                    href="/ai-automation-agency-pakistan"
                    className="inline-flex items-center gap-1 font-mono text-[#A3E635] hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Pakistan Hub</span>
                  </Link>
                </div>
              </GlowCard>
            </div>

            {/* 4 Key Benchmark Metrics with Cursor Glow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mt-xl pt-xl border-t border-zinc-800/80">
              {usaStats.map((stat) => (
                <GlowCard key={stat.id} className="p-md sm:p-lg">
                  <p className="font-heading font-extrabold text-2xl sm:text-3xl text-gradient-lime mb-1">
                    {stat.value}
                  </p>
                  <h2 className="font-heading text-sm font-bold text-white mb-1">
                    {stat.label}
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {stat.detail}
                  </p>
                </GlowCard>
              ))}
            </div>
          </div>
        </section>

        {/* 2. High-ROI Use Cases for US Businesses with Cursor Glow */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                US Use Cases
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Where US Teams See{" "}
                <span className="text-gradient-lime">Fastest ROI</span>
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Targeted automation across outbound sales, speed-to-lead
                booking, internal knowledge retrieval, and customer operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {usaIndustries.map((ind, idx) => (
                <GlowCard key={ind.id} className="p-lg">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-sm">
                        <span className="rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#A3E635]">
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400">
                          {ind.techSpec}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-bold text-[#A3E635] mb-xs">
                        {ind.title}
                      </h3>

                      <p className="text-xs font-mono text-zinc-400 mb-sm">
                        Bottleneck: {ind.problem}
                      </p>

                      <p className="text-zinc-200 text-sm leading-relaxed">
                        {ind.solution}
                      </p>
                    </div>

                    <div className="mt-md pt-sm border-t border-zinc-800/80 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#A3E635]">
                        Milestone-Based Delivery
                      </span>
                      <a
                        href={BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#A3E635] transition-colors"
                      >
                        <span>Scope This Workflow</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Core Services Available for US Teams with Cursor Glow */}
        <section className="py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
              <div className="max-w-2xl">
                <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                  Core Capabilities
                </span>
                <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white">
                  AI Automation Services{" "}
                  <span className="text-gradient-lime">For US Growth</span>
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3E635] hover:text-white transition-colors"
              >
                <span>Compare All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
              {services.map((svc) => {
                const Icon = ICON_MAP[svc.icon] ?? Bot;
                return (
                  <GlowCard key={svc.id} className="p-lg">
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="w-11 h-11 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center mb-md">
                          <Icon className="w-5 h-5 text-[#84CC16]" />
                        </div>
                        <h3 className="font-heading text-lg font-bold text-white mb-xs">
                          {svc.title}
                        </h3>
                        <p className="text-zinc-300 text-sm leading-relaxed mb-md">
                          {svc.description}
                        </p>
                      </div>

                      <Link
                        href={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3E635] hover:text-white transition-colors"
                      >
                        <span>Explore {svc.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </GlowCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Comparison Table with Cursor Glow */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Operating Model
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                High-Overhead Retainers vs.{" "}
                <span className="text-gradient-lime">StarEleven USA</span>
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Senior AI engineering built for speed, human approval control,
                and full workflow ownership.
              </p>
            </div>

            <GlowCard className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-[#16161B]">
                      <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                        Capability
                      </th>
                      <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                        Traditional Overhead
                      </th>
                      <th className="p-md font-mono text-xs uppercase tracking-wider text-[#A3E635]">
                        StarEleven Custom Build
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80 text-sm">
                    {usaComparisonRows.map((row) => (
                      <tr key={row.criteria} className="hover:bg-zinc-900/40">
                        <td className="p-md font-semibold text-white">
                          {row.criteria}
                        </td>
                        <td className="p-md text-zinc-400">
                          <span className="inline-flex items-center gap-2">
                            <XCircle className="w-4 h-4 text-zinc-600 shrink-0" />
                            <span>{row.traditionalAgency}</span>
                          </span>
                        </td>
                        <td className="p-md text-zinc-100 font-medium">
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0" />
                            <span>{row.stareleven}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlowCard>
          </div>
        </section>

        {/* 5. SaaS Product Bridge */}
        <ProductBridgeCard
          saasModule={usaSaasBridge}
          serviceTitle="AI Automation"
        />

        {/* 6. Modular USA FAQ Accordion Section with Cursor Glow */}
        <FaqUsa />

        {/* 7. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}