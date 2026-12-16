import Link from "next/link";
import {
  MapPin,
  Bot,
  Workflow,
  MessageSquare,
  Database,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronRight,
  Globe2,
  Building2,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqPakistan from "@/components/sections/FaqPakistan";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";
import {
  pakistanStats,
  pakistanIndustries,
  pakistanCities,
  pakistanComparisonRows,
} from "@/data/pakistanAgency";
import { BOOKING_URL } from "@/lib/integrations";

const ICON_MAP = { Bot, Workflow, MessageSquare, Database };

export const metadata = {
  title:
    "AI Automation Agency in Pakistan | WhatsApp Chatbots, AI Agents & n8n — StarEleven",
  description:
    "StarEleven is a leading AI automation agency in Pakistan building 24/7 WhatsApp Business chatbots (Urdu & English), autonomous AI agents, n8n CRM workflows, and private RAG systems in Lahore, Karachi, Islamabad & Multan.",
  keywords: [
    "AI Automation Agency Pakistan",
    "AI Agency Lahore",
    "AI Agency Karachi",
    "AI Agency Islamabad",
    "WhatsApp AI Chatbot Pakistan",
    "n8n Automation Pakistan",
    "Custom AI Agents Pakistan",
    "StarEleven Pakistan",
  ],
  alternates: {
    canonical: "https://starelevenai.com/ai-automation-agency-pakistan",
  },
  openGraph: {
    title: "AI Automation Agency in Pakistan | StarEleven",
    description:
      "Custom AI agents, official WhatsApp Business chatbots in Urdu & English, n8n CRM automation, and private RAG knowledge bases for Pakistani businesses and export agencies.",
    url: "https://starelevenai.com/ai-automation-agency-pakistan",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function PakistanAgencyPage() {
  const canonicalUrl =
    "https://starelevenai.com/ai-automation-agency-pakistan";

  const localAgencySchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "StarEleven — AI Automation Agency Pakistan",
    url: canonicalUrl,
    logo: "https://starelevenai.com/images/icon.png",
    email: "hello@starelevenai.com",
    telephone: "+92-343-4379809",
    priceRange: "$$",
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "City", name: "Lahore" },
      { "@type": "City", name: "Karachi" },
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Multan" },
    ],
    description:
      "StarEleven builds custom autonomous AI agents, official WhatsApp Business chatbots, n8n workflow automations, and private RAG knowledge bases for companies in Pakistan.",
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
        name: "AI Automation Agency Pakistan",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-zinc-100 pt-16 md:pt-20 overflow-x-clip selection:bg-[#84CC16]/30 selection:text-[#A3E635]">
        {/* Structured Data for Local & Global Search + AI Answer Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localAgencySchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* 1. Answer-First Regional Hero */}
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
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-zinc-400 mb-md"
            >
              <Link href="/" className="hover:text-[#A3E635] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
              <span className="text-[#A3E635]">
                AI Automation Agency Pakistan
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-xl items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                  <MapPin className="w-3.5 h-3.5 text-[#84CC16]" />
                  <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                    Pakistan Hub • Lahore • Karachi • Islamabad • Multan
                  </span>
                </div>

                <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                  AI Automation Agency In{" "}
                  <span className="text-gradient-lime">Pakistan</span>
                </h1>

                {/* Direct Answer-First Lead Paragraph for AEO / GEO */}
                <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-lg">
                  <strong className="font-semibold text-white">
                    StarEleven is an AI automation agency in Pakistan
                  </strong>{" "}
                  that builds 24/7 official WhatsApp Business chatbots (fluent in
                  English, Urdu, and Roman Urdu), autonomous B2B lead-research
                  agents, n8n CRM workflows, and private RAG knowledge bases for
                  Pakistani enterprises and international export agencies.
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
                    Book a Free Strategy Call
                  </Button>
                  <Button
                    href="https://wa.me/923434379809"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="lg"
                  >
                    WhatsApp Our Team
                  </Button>
                </div>
              </div>

              {/* Regional Coverage & Engineering Snapshot Card */}
              <aside className="cyber-card-3d rounded-2xl p-lg">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#A3E635] mb-sm">
                  Pakistan Coverage &amp; Hubs
                </span>

                <div className="space-y-3 mb-md">
                  {pakistanCities.map((item) => (
                    <div
                      key={item.city}
                      className="rounded-xl border border-zinc-800/90 bg-[#0B0B0E]/90 p-3"
                    >
                      <div className="flex items-center gap-2 text-sm font-bold text-white mb-0.5">
                        <Building2 className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                        <span>{item.city}</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {item.focus}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-sm border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#84CC16]" />
                    <span>Meta Cloud API &amp; ISO-Ready Isolation</span>
                  </span>
                  <Link
                    href="/ai-automation-agency-usa"
                    className="inline-flex items-center gap-1 font-mono text-[#A3E635] hover:underline"
                  >
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>USA Hub</span>
                  </Link>
                </div>
              </aside>
            </div>

            {/* 4 Key Benchmark Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mt-xl pt-xl border-t border-zinc-800/80">
              {pakistanStats.map((stat) => (
                <div
                  key={stat.id}
                  className="cyber-card-3d rounded-2xl p-md sm:p-lg"
                >
                  <p className="font-heading font-extrabold text-2xl sm:text-3xl text-gradient-lime mb-1">
                    {stat.value}
                  </p>
                  <h2 className="font-heading text-sm font-bold text-white mb-1">
                    {stat.label}
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. High-Impact Use Cases for Pakistani Businesses (Dual-Layer Copy: Business Benefit + Tech Spec) */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Industry Solutions
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Built For{" "}
                <span className="text-gradient-lime">Pakistani Industries</span>{" "}
                &amp; Global Exporters
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Practical AI systems engineered to stop WhatsApp lead leakage,
                automate COD confirmations, and scale international B2B sales.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {pakistanIndustries.map((ind, idx) => (
                <article
                  key={ind.id}
                  className="cyber-card-3d rounded-2xl p-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-sm">
                      <span className="rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#A3E635]">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        {ind.techSpec}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-white mb-xs">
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
                      7–14 Day Deployment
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
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Core Services Available in Pakistan */}
        <section className="py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
              <div className="max-w-2xl">
                <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                  Core Capabilities
                </span>
                <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white">
                  AI Automation Services{" "}
                  <span className="text-gradient-lime">We Deploy</span>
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
                  <article
                    key={svc.id}
                    className="cyber-card-3d rounded-2xl p-lg flex flex-col justify-between"
                  >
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
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Comparison Table (AEO / GEO Decision Matrix) */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Engineering Standard
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Basic Bot Scripts vs.{" "}
                <span className="text-gradient-lime">StarEleven Pakistan</span>
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Why fast-growing Pakistani companies choose production AI
                engineering over fragile DIY templates.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#121215]/90">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#16161B]">
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Evaluation Factor
                    </th>
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Generic Freelance Bots
                    </th>
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-[#A3E635]">
                      StarEleven Production Systems
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {pakistanComparisonRows.map((row) => (
                    <tr key={row.criteria} className="hover:bg-zinc-900/40">
                      <td className="p-md font-semibold text-white">
                        {row.criteria}
                      </td>
                      <td className="p-md text-zinc-400">
                        <span className="inline-flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-zinc-600 shrink-0" />
                          <span>{row.freelancer}</span>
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
          </div>
        </section>

        {/* 5. Modular Pakistan FAQ Accordion Section */}
        <FaqPakistan />

        {/* 6. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}