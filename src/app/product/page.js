import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AeoFaqSection from "@/components/seo/AeoFaqSection";

export const metadata = {
  title: "StarEleven AI Workforce OS — Multi-Tenant AI Agent SaaS",
  description:
    "Deploy isolated 24/7 AI agents across OpenAI, Gemini, Claude & Groq. Bring Your Own Key ($0/mo) or choose Fully Managed plans with MCP tools & HITL safety.",
  alternates: {
    canonical: "https://starelevenai.com/product",
  },
  openGraph: {
    title: "StarEleven AI Workforce OS — Multi-Tenant AI Agent SaaS",
    description:
      "Isolated workspaces, AES-256 BYOK key vault, multi-LLM routing, Google Workspace OAuth, and Human-in-the-Loop approvals.",
    url: "https://starelevenai.com/product",
    siteName: "StarEleven",
    type: "website",
    images: [{ url: "/images/cover-photo.png", width: 960, height: 384 }],
  },
};

const PRODUCT_FAQS = [
  {
    question: "What is StarEleven AI Workforce OS and who is it built for?",
    answer:
      "StarEleven AI Workforce OS is a multi-tenant B2B AI agent platform built for agencies, real estate firms, e-commerce brands, clinics, and service companies in the USA and Pakistan. It lets businesses deploy 24/7 AI agents for lead qualification, live web research, CRM updates, and Gmail/Calendar workflows inside strictly isolated client workspaces.",
  },
  {
    question: "How does the BYOK Free ($0/mo) plan compare to Fully Managed plans?",
    answer:
      "On BYOK Free ($0/mo platform fee), you store your own OpenAI, Google Gemini, Anthropic Claude, Groq, or OpenRouter API keys in our AES-256 encrypted vault and pay AI providers directly with zero markup. On Fully Managed plans ($49 to $399/mo), StarEleven provides pre-configured multi-LLM token pools (2M to 35M tokens/month) so non-technical teams never manage external API billing.",
  },
  {
    question: "How does StarEleven keep each client's data and API keys isolated?",
    answer:
      "Every workspace is isolated at the database level using workspace_id scoping and PostgreSQL Row-Level Security (RLS). Conversation memory checkpoints, RAG knowledge bases, and Fernet AES-256 encrypted API keys never mix between workspaces, and invited team Operators can run agents without ever viewing raw API secrets.",
  },
  {
    question: "Which AI models and business integrations are supported?",
    answer:
      "StarEleven supports hot-swapping across Google Gemini (2.5 Flash & Pro), OpenAI (GPT-4o & o3), Anthropic Claude, Groq (Llama 3.3 70B), and OpenRouter. It includes built-in web search, webpage scraping, 1-click Google Workspace OAuth (Gmail & Calendar), Model Context Protocol (MCP) connectors, and Human-in-the-Loop (HITL) approval cards.",
  },
  {
    question: "Can StarEleven build custom workflows on top of the SaaS platform?",
    answer:
      "Yes. Businesses that want turnkey implementation can combine the StarEleven AI platform with our Done-For-You AI Automation Agency services—including custom LangGraph multi-agent orchestration, n8n workflow automation, WhatsApp chatbots, and private RAG knowledge bases.",
  },
];

const PRICING_TIERS = [
  {
    name: "BYOK Free",
    price: "$0",
    period: "/month",
    badge: "ZERO MARKUP",
    audience: "For founders & technical teams using their own API keys.",
    features: [
      "1 Isolated Client Workspace",
      "AES-256 Encrypted BYOK Key Vault",
      "Supports OpenAI, Gemini, Claude, Groq & OpenRouter",
      "Free Native Web Search & Webpage Scraper",
      "1-Click Google Gmail & Calendar OAuth",
      "Human-in-the-Loop (HITL) Action Approvals",
    ],
    ctaLabel: "Start Free With BYOK",
    ctaHref: "https://calendar.app.google/c5e85fsVZz2Erq1e7",
    featured: false,
  },
  {
    name: "Managed Starter",
    price: "$49",
    period: "/month",
    badge: "NO API KEYS NEEDED",
    audience: "For small businesses deploying their first 24/7 AI workforce.",
    features: [
      "2M Managed Multi-LLM Tokens / month",
      "Pre-configured Gemini, Groq & OpenAI routing",
      "1-Click Industry AI Brain (6 Verticals)",
      "Owner + Operator Team Role Permissions",
      "Custom MCP Server & Webhook Connectors",
      "Email & WhatsApp Onboarding Support",
    ],
    ctaLabel: "Book Starter Demo",
    ctaHref: "https://calendar.app.google/c5e85fsVZz2Erq1e7",
    featured: false,
  },
  {
    name: "Managed Growth",
    price: "$149",
    period: "/month",
    badge: "MOST POPULAR",
    audience: "For scaling B2B companies automating sales, research & ops.",
    features: [
      "10M Managed Multi-LLM Tokens / month",
      "Multi-Agent LangGraph Auto-Router",
      "Private RAG Knowledge Base & SOP Search",
      "Unlimited Team Operators & Shared Threads",
      "Priority Model Fallback & Speed Routing",
      "Bi-weekly Automation Strategy Check-ins",
    ],
    ctaLabel: "Book Growth Demo",
    ctaHref: "https://calendar.app.google/c5e85fsVZz2Erq1e7",
    featured: true,
  },
  {
    name: "Managed Agency",
    price: "$399",
    period: "/month",
    badge: "MULTI-CLIENT SCALE",
    audience: "For agencies managing multiple client workspaces under one roof.",
    features: [
      "35M Managed Multi-LLM Tokens / month",
      "Multi-Client Workspace Switcher & RLS Isolation",
      "Reusable Industry Skill Templates",
      "Dedicated Custom MCP & CRM Integrations",
      "White-Glove Workflow Architecture Support",
      "Priority Slack / WhatsApp Engineering Channel",
    ],
    ctaLabel: "Book Agency Call",
    ctaHref: "https://calendar.app.google/c5e85fsVZz2Erq1e7",
    featured: false,
  },
];

export default function ProductPage() {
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
        name: "StarEleven AI Workforce OS",
        item: "https://starelevenai.com/product",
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
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-zinc-400">
              <Link href="/" className="hover:text-[#A3E635]">
                Home
              </Link>{" "}
              / <span className="text-zinc-200">Product — StarEleven AI OS</span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/40 bg-[#84CC16]/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#A3E635]">
              MULTI-TENANT AI WORKFORCE SAAS
            </span>

            <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Deploy an Isolated{" "}
              <span className="text-[#84CC16]">24/7 AI Workforce</span> for Every
              Business
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              <strong>StarEleven AI Workforce OS</strong> is a multi-tenant B2B
              AI agent platform that lets businesses and agencies in the USA and
              Pakistan run autonomous lead qualification, live web research, and
              Gmail/Calendar workflows inside strictly isolated workspaces—using
              your own API keys ($0/mo BYOK) or all-inclusive Managed plans.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://calendar.app.google/c5e85fsVZz2Erq1e7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-[#84CC16] px-7 py-3.5 text-sm font-bold text-[#09090B] transition hover:bg-[#A3E635] sm:w-auto"
              >
                Book a Live Product Demo
              </a>
              <Link
                href="/services"
                className="w-full rounded-xl border border-zinc-800 bg-[#121215] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#84CC16]/50 sm:w-auto"
              >
                Explore Done-For-You Agency Services
              </Link>
            </div>
          </div>
        </section>

        <section className="border-b border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                Built for Non-Technical Founders &amp; Enterprise Engineering Teams
              </h2>
              <p className="mt-3 text-sm text-zinc-400 sm:text-base">
                Plain-English business outcomes on the surface, bank-grade AI
                orchestration underneath.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Save Up to 70% on AI Costs (BYOK or Managed)",
                  benefit:
                    "Connect your own Groq, Google Gemini, OpenAI, Claude, or OpenRouter keys with zero markup—or pick a Managed token pool with zero API setup.",
                  tech: "Under the hood: Fernet AES-256 encrypted key vault + Dynamic Multi-LLM Factory",
                },
                {
                  title: "100% Private Workspace Per Client",
                  benefit:
                    "Manage multiple brands or client accounts from one login. Every workspace keeps its own private memory, leads, and usage quotas.",
                  tech: "Under the hood: Strict workspace_id scoping + PostgreSQL Row-Level Security (RLS)",
                },
                {
                  title: "1-Click Google Workspace & MCP Tools",
                  benefit:
                    "Non-technical staff connect Gmail and Google Calendar with one OAuth click—no .env files, terminals, or coding required.",
                  tech: "Under the hood: Auto-refreshing OAuth Vault + Model Context Protocol (MCP) Client",
                },
                {
                  title: "Human-in-the-Loop (HITL) Safety Approvals",
                  benefit:
                    "Your AI never sends an external email or books a calendar slot without showing an Approve/Reject card to your team first.",
                  tech: "Under the hood: LangGraph interrupt() state checkpoints + SSE streaming",
                },
                {
                  title: "Safe Team Access Without Key Exposure",
                  benefit:
                    "Invite staff as Operators so they can run daily AI workflows without ever viewing, copying, or leaking your master API credentials.",
                  tech: "Under the hood: Role-Based Access Control (Owner vs. Operator RBAC)",
                },
                {
                  title: "Pre-Built Industry AI Brains",
                  benefit:
                    "Activate tailored qualification scripts and guardrails for Real Estate, E-Commerce, Healthcare, Education, Agencies, or SaaS in one click.",
                  tech: "Under the hood: Dynamic industry system prompts + reusable skill bundles",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-gradient-to-b from-[#121215] to-[#09090B] p-6"
                >
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {card.benefit}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-zinc-800 pt-3 font-mono text-xs text-[#A3E635]">
                    {card.tech}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center font-heading text-3xl font-bold text-white sm:text-4xl">
              How StarEleven AI Compares to Standard AI Tools
            </h2>
            <p className="mt-3 text-center text-sm text-zinc-400 sm:text-base">
              Why growing agencies and B2B teams move from consumer chat apps to
              an isolated AI Workforce OS.
            </p>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-zinc-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#121215] text-xs uppercase text-zinc-300">
                  <tr>
                    <th className="px-5 py-4">Capability</th>
                    <th className="px-5 py-4 text-[#A3E635]">
                      StarEleven AI OS
                    </th>
                    <th className="px-5 py-4">Consumer AI (ChatGPT/Claude)</th>
                    <th className="px-5 py-4">Rigid Single-Model CRMs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 bg-[#09090B] text-zinc-300">
                  <tr>
                    <td className="px-5 py-4 font-semibold text-white">
                      Multi-Client Workspace Isolation
                    </td>
                    <td className="px-5 py-4 text-[#A3E635]">
                      Yes (PostgreSQL RLS per client)
                    </td>
                    <td className="px-5 py-4">No (Shared personal account)</td>
                    <td className="px-5 py-4">Limited / High per-seat fees</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-white">
                      AI Model Choice
                    </td>
                    <td className="px-5 py-4 text-[#A3E635]">
                      5 Providers (OpenAI, Gemini, Claude, Groq, OpenRouter)
                    </td>
                    <td className="px-5 py-4">Locked to 1 vendor</td>
                    <td className="px-5 py-4">Locked to built-in model</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-white">
                      Bring Your Own Key ($0/mo)
                    </td>
                    <td className="px-5 py-4 text-[#A3E635]">
                      Yes (AES-256 Encrypted Vault)
                    </td>
                    <td className="px-5 py-4">No</td>
                    <td className="px-5 py-4">No (Marked-up AI credits)</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-white">
                      Human-in-the-Loop Approvals
                    </td>
                    <td className="px-5 py-4 text-[#A3E635]">
                      Built-in Approve/Reject Cards
                    </td>
                    <td className="px-5 py-4">No</td>
                    <td className="px-5 py-4">Requires custom webhooks</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-white">
                      Custom Agency Engineering
                    </td>
                    <td className="px-5 py-4 text-[#A3E635]">
                      Available (n8n, RAG, WhatsApp)
                    </td>
                    <td className="px-5 py-4">Self-serve only</td>
                    <td className="px-5 py-4">Third-party consultants</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="border-b border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                Flexible Plans: Bring Your Own Key or Go Fully Managed
              </h2>
              <p className="mt-3 text-sm text-zinc-400 sm:text-base">
                Start free with your own API keys or choose a managed monthly
                token pool for your team.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    tier.featured
                      ? "border-[#84CC16] bg-[#121215] shadow-[0_0_35px_rgba(132,204,22,0.15)]"
                      : "border-zinc-800 bg-[#09090B]"
                  }`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#84CC16]/15 px-3 py-1 font-mono text-[10px] font-bold text-[#A3E635]">
                      {tier.badge}
                    </span>
                    <h3 className="mt-4 font-heading text-xl font-bold text-white">
                      {tier.name}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="font-heading text-4xl font-bold text-white">
                        {tier.price}
                      </span>
                      <span className="text-xs text-zinc-400">{tier.period}</span>
                    </div>
                    <p className="mt-3 text-xs text-zinc-400">{tier.audience}</p>

                    <ul className="mt-6 space-y-2.5 border-t border-zinc-800 pt-5 text-xs text-zinc-300">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="font-bold text-[#84CC16]">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={tier.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 block rounded-xl px-4 py-3 text-center text-xs font-bold transition ${
                      tier.featured
                        ? "bg-[#84CC16] text-[#09090B] hover:bg-[#A3E635]"
                        : "border border-zinc-800 bg-[#121215] text-white hover:border-[#84CC16]"
                    }`}
                  >
                    {tier.ctaLabel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AeoFaqSection
          badge="STAR-ELEVEN AI OS FAQ"
          title="Questions About Our AI Workforce Platform"
          subtitle="Everything you need to know about security, BYOK keys, and multi-tenant workspaces."
          faqs={PRODUCT_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}