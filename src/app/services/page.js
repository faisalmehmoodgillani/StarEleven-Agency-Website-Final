import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServiceDetailSection from "@/components/sections/ServiceDetailSection";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import { services, serviceFaqs } from "@/data/services";
import { BOOKING_URL } from "@/lib/integrations";
import { HelpCircle, Sparkles } from "lucide-react";

export const metadata = {
  title:
    "AI Automation Services | Custom AI Agents, n8n Workflows, Chatbots & RAG — StarEleven",
  description:
    "Explore StarEleven's custom AI automation services: autonomous AI agents, n8n and LangGraph workflow automation, 24/7 WhatsApp and web chatbots, and private RAG knowledge bases for businesses worldwide.",
  keywords: [
    "AI Automation Services",
    "Custom AI Agent Development",
    "n8n Workflow Automation Agency",
    "WhatsApp AI Chatbot Development",
    "RAG Knowledge Base Development",
    "LangGraph AI Solutions",
    "StarEleven Services",
  ],
  alternates: {
    canonical: "https://starelevenai.com/services",
  },
  openGraph: {
    title: "AI Automation Services | StarEleven",
    description:
      "Custom AI agents, n8n workflow automation, 24/7 WhatsApp & web chatbots, and private RAG knowledge bases engineered around how your business runs.",
    url: "https://starelevenai.com/services",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function ServicesPage() {
  const serviceCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "StarEleven AI Automation Services",
    itemListElement: services.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `https://starelevenai.com/services/${service.slug}`,
        provider: {
          "@type": "Organization",
          name: "StarEleven",
          url: "https://starelevenai.com",
        },
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: serviceFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-zinc-100 pt-16 md:pt-20 overflow-x-clip selection:bg-[#84CC16]/30 selection:text-[#A3E635]">
        {/* Structured Data for Search Engines & AI Answer Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceCatalogSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        {/* Hero Banner */}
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
              <span className="h-2 w-2 rounded-full bg-[#84CC16] animate-pulse-dot" />
              <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                Production AI Engineering
              </span>
            </div>

            <h1 className="font-heading font-extrabold uppercase text-4xl sm:text-5xl text-white max-w-3xl mb-md leading-[1.08]">
              Everything You Need To{" "}
              <span className="text-gradient-lime">Automate &amp; Scale</span>
            </h1>

            <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-lg">
              StarEleven builds custom{" "}
              <strong className="font-semibold text-white">
                AI agents, n8n workflow automations, 24/7 WhatsApp &amp; web
                chatbots, and private RAG knowledge bases
              </strong>{" "}
              engineered around your existing CRM, APIs, and team approval
              rules.
            </p>

            {/* Quick-Jump Service & FAQ Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {services.map((svc, idx) => (
                <a
                  key={svc.id}
                  href={`#${svc.id}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#121215]/90 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-[#84CC16]/50 hover:text-[#A3E635] transition-colors"
                >
                  <span className="font-mono text-[#84CC16]">
                    0{idx + 1}
                  </span>
                  <span>{svc.title}</span>
                </a>
              ))}
              <a
                href="#services-faq"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/10 px-3.5 py-2 text-xs font-semibold text-[#A3E635] hover:bg-[#84CC16]/20 transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Services FAQ</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4 Detailed Service Sections */}
        {services.map((service, i) => (
          <ServiceDetailSection key={service.id} service={service} index={i} />
        ))}

        {/* Services-Specific AEO/GEO FAQ Section */}
        <section
          id="services-faq"
          aria-labelledby="services-faq-heading"
          className="relative py-2xl overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 15% 100%, rgba(132,204,22,0.08) 0%, transparent 60%), #09090B",
          }}
        >
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.65fr] gap-lg items-start">
              {/* Left Sticky Architectural Summary Card */}
              <div className="cyber-card-3d lg:sticky lg:top-28 rounded-2xl p-lg overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#65A30D] via-[#A3E635] to-[#84CC16]"
                />

                <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                  Services FAQ
                </span>
                <h2
                  id="services-faq-heading"
                  className="font-heading font-extrabold uppercase text-2xl sm:text-3xl text-white mb-sm leading-[1.12]"
                >
                  Implementation, Security &amp;{" "}
                  <span className="text-gradient-lime">Ownership</span>
                </h2>
                <p className="text-zinc-300 text-sm leading-relaxed mb-lg">
                  Direct answers on deployment timelines, CRM &amp; WhatsApp
                  integrations, data isolation, and system ownership across our
                  AI automation services.
                </p>

                <div className="flex flex-col gap-xs">
                  <Button
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    className="w-full justify-center shadow-[0_0_24px_rgba(132,204,22,0.25)]"
                  >
                    Book a Free Scope Call
                  </Button>
                  <Button
                    href="/contact"
                    variant="ghost"
                    size="md"
                    className="w-full justify-center"
                  >
                    Ask a Technical Question
                  </Button>
                </div>

                <div className="mt-md pt-sm border-t border-zinc-800/80 flex items-center gap-2 text-xs text-zinc-400">
                  <Sparkles className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                  <span>100% custom-engineered to your existing tools</span>
                </div>
              </div>

              {/* Right AEO/GEO Direct-Answer Cards */}
              <div className="space-y-sm">
                {serviceFaqs.map((faq, idx) => (
                  <article
                    key={faq.id}
                    className="cyber-card-3d rounded-2xl p-md sm:p-lg"
                  >
                    <div className="flex items-start gap-3">
                      <span className="shrink-0 rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-2 py-0.5 font-mono text-xs font-bold text-[#A3E635]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-base sm:text-lg font-bold text-white mb-xs leading-snug">
                          {faq.question}
                        </h3>
                        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}