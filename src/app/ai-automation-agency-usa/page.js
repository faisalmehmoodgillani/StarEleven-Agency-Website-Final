import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AeoFaqSection from "@/components/seo/AeoFaqSection";

export const metadata = {
  title: "AI Automation Agency for US Businesses — Custom Agents & SaaS | StarEleven",
  description:
    "StarEleven AI helps US startups, agencies, and SMBs cut manual ops with custom AI agents, LangGraph workflows, RAG knowledge bases, and isolated multi-tenant AI SaaS.",
  alternates: {
    canonical: "https://starelevenai.com/ai-automation-agency-usa",
  },
  openGraph: {
    title: "AI Automation Agency for US Businesses — StarEleven",
    description:
      "Deploy custom AI agents, workflow automations, and private RAG systems for US businesses across time zones.",
    url: "https://starelevenai.com/ai-automation-agency-usa",
    siteName: "StarEleven",
    type: "website",
  },
};

const USA_FAQS = [
  {
    question: "How does StarEleven AI work with US-based companies across time zones?",
    answer:
      "StarEleven AI maintains overlap hours for discovery calls, sprint reviews, and support so US SMBs, agencies, and SaaS teams can collaborate smoothly without bottlenecks.",
  },
  {
    question: "How can a US B2B company benefit from custom AI workflow automation?",
    answer:
      "Service businesses and e-commerce teams save hours of repetitive work by automating inbound lead qualification, CRM updates, scheduling, and support triage with custom agents and workflows.",
  },
  {
    question: "How is client data protected in your RAG and AI agent workflows?",
    answer:
      "We structure workflows around isolated workspaces, scoped knowledge bases, encrypted credentials, and human-in-the-loop checkpoints before external actions are taken.",
  },
];

export default function UsaAgencyPage() {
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
        item: "https://starelevenai.com/ai-automation-agency-usa",
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#09090B] text-white pt-16 md:pt-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        <section className="border-b border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl text-center">
            <span className="inline-block rounded-full border border-[#84CC16]/40 bg-[#84CC16]/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#A3E635]">
              UNITED STATES • B2B AI ENGINEERING PARTNER
            </span>
            <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              Custom AI Automation Agency for{" "}
              <span className="text-[#84CC16]">US Growing Businesses</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              <strong>StarEleven AI</strong> builds custom LangGraph AI agents,
              n8n workflow automations, private RAG knowledge bases, and
              multi-tenant AI software for US agencies, real estate firms,
              clinics, and e-commerce brands—focused on practical workflows
              and measurable efficiency.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="https://calendar.app.google/c5e85fsVZz2Erq1e7"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#84CC16] px-7 py-3.5 text-sm font-bold text-[#09090B] hover:bg-[#A3E635] transition-colors"
              >
                Book a US Strategy Call
              </a>
              <Link
                href="/product"
                className="rounded-xl border border-zinc-700 bg-[#121215] px-7 py-3.5 text-sm font-semibold text-white hover:border-[#84CC16] transition-colors"
              >
                Explore StarEleven AI SaaS
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-6 hover:border-[#84CC16]/50 transition-all">
              <h2 className="font-heading text-xl font-bold text-white">
                24/7 Speed-to-Lead Agents
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Respond to inbound web, chat, and messaging leads promptly,
                qualify intent, and route or schedule follow-ups cleanly.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-6 hover:border-[#84CC16]/50 transition-all">
              <h2 className="font-heading text-xl font-bold text-white">
                Private RAG Knowledge Systems
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Turn SOPs, documentation, and internal resources into
                searchable AI assistants grounded in your business context.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-6 hover:border-[#84CC16]/50 transition-all">
              <h2 className="font-heading text-xl font-bold text-white">
                Reliable Time-Zone Collaboration
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Clear milestones, direct engineering communication, and
                modular systems built for long-term scale.
              </p>
            </div>
          </div>
        </section>

        <AeoFaqSection
          badge="US MARKET FAQ"
          title="Working With StarEleven AI From the United States"
          faqs={USA_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}