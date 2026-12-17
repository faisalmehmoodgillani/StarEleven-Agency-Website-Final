import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  ChevronRight,
  ShieldCheck,
  Users,
  Sparkles,
  CalendarCheck,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqProduct from "@/components/sections/FaqProduct";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import {
  productHighlights,
  productFeatures,
  productComparisonRows,
  productPlans,
} from "@/data/product";
import { BOOKING_URL } from "@/lib/integrations";

const FEATURE_ICONS = [
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal,
  CalendarCheck,
  Users,
];

export const metadata = {
  title: "StarEleven AI Platform | Your Private AI Workforce Made Simple",
  description:
    "Give your business its own private AI workspace. Handle customer questions, qualify leads, connect Gmail and Calendar, and approve actions in one click—no technical skills needed.",
  alternates: {
    canonical: "https://starelevenai.com/product",
  },
  openGraph: {
    title: "StarEleven AI Platform | Your Private AI Workforce",
    description:
      "Simple, private AI assistants for growing businesses and agencies. Start free ($0/mo) or pick a ready-to-use managed plan.",
    url: "https://starelevenai.com/product",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function ProductPage() {
  const canonicalUrl = "https://starelevenai.com/product";

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StarEleven AI Platform",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: canonicalUrl,
    description:
      "A private AI workspace that helps businesses automate customer replies, qualify leads, connect Gmail and Calendar, and keep human approval over every important action.",
    offers: productPlans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.price.replace("$", ""),
      priceCurrency: "USD",
    })),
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
        name: "Product",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-zinc-100 pt-16 md:pt-20 overflow-x-clip selection:bg-[#84CC16]/30 selection:text-[#A3E635]">
        {/* Structured Data for Search & AI Answer Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* 1. Simple Answer-First Hero */}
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
              <span className="text-[#A3E635]">StarEleven AI Platform</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                <Layers className="w-3.5 h-3.5 text-[#84CC16]" />
                <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                  StarEleven AI Platform
                </span>
              </div>

              <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                Your Private{" "}
                <span className="text-gradient-lime">AI Workforce</span> Made
                Simple
              </h1>

              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-lg">
                Stop jumping between messy chat tabs.{" "}
                <strong className="font-semibold text-white">
                  StarEleven AI
                </strong>{" "}
                gives your business one private workspace where smart assistants
                answer questions, qualify leads, book meetings, and wait for
                your one-click approval before sending anything important.
              </p>

              <div className="flex flex-wrap items-center gap-sm">
                <Button
                  href="#pricing"
                  variant="primary"
                  size="lg"
                  className="shadow-[0_0_28px_rgba(132,204,22,0.3)]"
                >
                  See Plans (Start at $0)
                </Button>
                <Button
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="lg"
                >
                  Book a Free Demo
                </Button>
              </div>
            </div>

            {/* 4 Simple Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mt-xl pt-xl border-t border-zinc-800/80">
              {productHighlights.map((item) => (
                <div
                  key={item.id}
                  className="cyber-card-3d rounded-2xl p-md sm:p-lg"
                >
                  <p className="font-heading font-extrabold text-2xl sm:text-3xl text-gradient-lime mb-1">
                    {item.value}
                  </p>
                  <h2 className="font-heading text-sm font-bold text-white mb-1">
                    {item.label}
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. 6 Plain-English Feature Cards */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                What You Get
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Built For{" "}
                <span className="text-gradient-lime">Busy Teams</span>, Not Tech
                Experts
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Everything you need to run safe, helpful AI assistants across
                your daily business work.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {productFeatures.map((feat, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <article
                    key={feat.id}
                    className="cyber-card-3d rounded-2xl p-lg"
                  >
                    <div className="w-11 h-11 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center mb-md">
                      <Icon className="w-5 h-5 text-[#84CC16]" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white mb-xs">
                      {feat.title}
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {feat.summary}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Simple Comparison Table */}
        <section className="py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Why Switch
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Basic Chat Tools vs.{" "}
                <span className="text-gradient-lime">StarEleven AI</span>
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#121215]/90">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#16161B]">
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                      What Matters
                    </th>
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Regular Chat Tools
                    </th>
                    <th className="p-md font-mono text-xs uppercase tracking-wider text-[#A3E635]">
                      StarEleven AI Platform
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {productComparisonRows.map((row) => (
                    <tr key={row.criteria} className="hover:bg-zinc-900/40">
                      <td className="p-md font-semibold text-white">
                        {row.criteria}
                      </td>
                      <td className="p-md text-zinc-400">
                        <span className="inline-flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-zinc-600 shrink-0" />
                          <span>{row.oldWay}</span>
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

        {/* 4. Simple Pricing Section */}
        <section
          id="pricing"
          className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80"
        >
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Simple Pricing
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Choose The Plan That{" "}
                <span className="text-gradient-lime">Fits Your Team</span>
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Start free with your own AI key, or pick a managed plan where
                everything is included in one simple monthly bill.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
              {productPlans.map((plan) => (
                <article
                  key={plan.id}
                  className={`relative rounded-2xl p-lg flex flex-col justify-between border ${
                    plan.highlighted
                      ? "border-[#84CC16]/60 bg-gradient-to-b from-[#161C12] to-[#0C0C0F] shadow-[0_20px_48px_rgba(0,0,0,0.75),0_0_28px_rgba(132,204,22,0.14)]"
                      : "cyber-card-3d"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-sm">
                      <h3 className="font-heading text-lg font-bold text-white">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                            plan.highlighted
                              ? "bg-[#84CC16] text-[#09090B]"
                              : "border border-[#84CC16]/40 bg-[#84CC16]/12 text-[#A3E635]"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1 mb-sm">
                      <span className="font-heading font-extrabold text-3xl text-white">
                        {plan.price}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {plan.period}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed mb-md">
                      {plan.description}
                    </p>

                    <ul className="space-y-2 mb-lg">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-zinc-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant={plan.highlighted ? "primary" : "ghost"}
                    size="md"
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Modular Product FAQ Accordion */}
        <FaqProduct />

        {/* 6. Bottom CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}