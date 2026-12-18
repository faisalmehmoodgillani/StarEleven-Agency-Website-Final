import Link from "next/link";
import { notFound } from "next/navigation";
import {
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
  Layers,
  Building2,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServiceVisual from "@/components/sections/ServiceVisual";
import ProductBridgeCard from "@/components/sections/ProductBridgeCard";
import FaqSlugService from "@/components/sections/FaqSlugService";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import GlowCard from "@/components/ui/GlowCard";
import { services } from "@/data/services";
import { BOOKING_URL } from "@/lib/integrations";

const ICON_MAP = { Bot, Workflow, MessageSquare, Database };

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    return {
      title: "Service Not Found | StarEleven",
    };
  }

  const title = `${service.title} Development & Automation | StarEleven`;
  const description = `${service.answerFirstSummary.slice(0, 156)}...`;
  const url = `https://starelevenai.com/services/${service.slug}`;

  return {
    title,
    description,
    keywords: [
      service.title,
      `${service.title} Agency`,
      `Custom ${service.title}`,
      ...(service.stack || []),
      "StarEleven AI Automation",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description: service.description,
      url,
      siteName: "StarEleven",
      type: "website",
    },
  };
}

export default async function ServiceSlugPage({ params }) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const Icon = ICON_MAP[service.icon] ?? Bot;
  const relatedServices = services.filter((s) => s.slug !== service.slug);
  const canonicalUrl = `https://starelevenai.com/services/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.badge || service.title,
    description: service.answerFirstSummary,
    url: canonicalUrl,
    areaServed: ["United States", "Pakistan", "Worldwide"],
    provider: {
      "@type": "Organization",
      name: "StarEleven",
      url: "https://starelevenai.com",
    },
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
        name: "Services",
        item: "https://starelevenai.com/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-zinc-100 pt-16 md:pt-20 overflow-x-clip selection:bg-[#84CC16]/30 selection:text-[#A3E635]">
        {/* Structured Data for Search Engines & AI Answer Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        {/* 1. Answer-First Hero + At-a-Glance Entity Specs Card */}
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
            {/* Visible Breadcrumb Trail */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-zinc-400 mb-md"
            >
              <Link href="/" className="hover:text-[#A3E635] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
              <Link
                href="/services"
                className="hover:text-[#A3E635] transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
              <span className="text-[#A3E635]">{service.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-xl items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                  <Icon className="w-3.5 h-3.5 text-[#84CC16]" />
                  <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                    {service.badge}
                  </span>
                </div>

                <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                  Custom{" "}
                  <span className="text-gradient-lime">{service.title}</span>{" "}
                  Built For Production
                </h1>

                {/* Direct Answer-First Lead Paragraph for AEO / GEO */}
                <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-lg">
                  {service.answerFirstSummary}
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
                    {service.ctaText}
                  </Button>
                  <a
                    href="#service-faq"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#121215] px-5 py-3 text-sm font-semibold text-zinc-200 hover:border-[#84CC16]/50 hover:text-[#A3E635] transition-colors"
                  >
                    <span>Read Technical FAQs</span>
                  </a>
                </div>
              </div>

              {/* Structured Quick-Facts Entity Card with Cursor Glow */}
              <GlowCard as="aside" className="cyber-card-3d p-lg">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#A3E635] mb-sm">
                  Service Snapshot
                </span>

                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-3">
                    <Clock className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Typical Launch Timeline
                      </dt>
                      <dd className="font-semibold text-white">
                        {service.deploymentTime}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-3">
                    <Building2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Best-Fit Teams
                      </dt>
                      <dd className="font-semibold text-white">
                        {service.bestFor}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-3">
                    <ShieldCheck className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Governance &amp; Ownership
                      </dt>
                      <dd className="font-semibold text-white">
                        Isolated Workspace + HITL Guardrails + 100% Ownership
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Layers className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400 mb-1.5">
                        Core Engineering Stack
                      </dt>
                      <dd className="flex flex-wrap gap-1.5">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#84CC16]/35 bg-[#84CC16]/10 px-2 py-0.5 font-mono text-[11px] text-[#A3E635]"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>
              </GlowCard>
            </div>
          </div>
        </section>

        {/* 2. How It Works Architecture + Live Interactive Console */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                System Architecture
              </span>
              <h2 className="font-heading font-extrabold uppercase text-2xl sm:text-4xl text-white mb-sm leading-[1.1]">
                How Our <span className="text-gradient-lime">{service.title}</span>{" "}
                Pipeline Works
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Every system follows a deterministic four-stage lifecycle from
                real-time trigger ingestion to verified execution.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-xl items-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                {service.architectureSteps.map((item) => (
                  <GlowCard
                    key={item.step}
                    as="article"
                    className="cyber-card-3d p-md sm:p-lg"
                  >
                    <span className="inline-block rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#A3E635] mb-sm">
                      STEP {item.step}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#A3E635] mb-xs">
                      {item.title}
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {item.detail}
                    </p>
                  </GlowCard>
                ))}
              </div>

              <div>
                <ServiceVisual serviceId={service.id} />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Use Cases & Comparison Table (AEO / GEO Decision Matrix) */}
        <section className="py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Operational Impact
              </span>
              <h2 className="font-heading font-extrabold uppercase text-2xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Manual Operations vs.{" "}
                <span className="text-gradient-lime">StarEleven {service.title}</span>
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Key operational benchmarks comparing manual team workflows
                against custom-engineered StarEleven automation.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#121215]/90">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#16161B]">
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Capability
                    </th>
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Manual Process
                    </th>
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-[#A3E635]">
                      StarEleven Custom Build
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {service.comparisonRows.map((row) => (
                    <tr key={row.criteria} className="hover:bg-zinc-900/40">
                      <td className="p-md font-semibold text-white">
                        {row.criteria}
                      </td>
                      <td className="p-md text-zinc-400">
                        <span className="inline-flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-zinc-600 shrink-0" />
                          <span>{row.manual}</span>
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

        {/* 4. Plug-and-Play SaaS Product Attachment Slot */}
        <ProductBridgeCard
          saasModule={service.saasModule}
          serviceTitle={service.title}
        />

        {/* 5. Slug-Specific Modular FAQ Accordion */}
        <FaqSlugService serviceTitle={service.title} faqs={service.faqs} />

        {/* 6. Related Services Internal Topic Cluster */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
              <div>
                <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                  Connected Capabilities
                </span>
                <h2 className="font-heading font-extrabold uppercase text-2xl sm:text-3xl text-white">
                  Explore Related{" "}
                  <span className="text-gradient-lime">AI Services</span>
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3E635] hover:text-white transition-colors"
              >
                <span>View All 4 Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              {relatedServices.map((rel) => {
                const RelIcon = ICON_MAP[rel.icon] ?? Bot;
                return (
                  <GlowCard
                    key={rel.id}
                    as="article"
                    className="cyber-card-3d p-lg flex flex-col justify-between"
                  >
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="w-10 h-10 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center mb-md">
                          <RelIcon className="w-5 h-5 text-[#84CC16]" />
                        </div>
                        <h3 className="font-heading text-lg font-bold text-[#A3E635] mb-xs">
                          {rel.title}
                        </h3>
                        <p className="text-zinc-300 text-sm leading-relaxed mb-md">
                          {rel.description}
                        </p>
                      </div>
                      <Link
                        href={`/services/${rel.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3E635] hover:text-white transition-colors"
                      >
                        <span>Explore {rel.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </GlowCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}