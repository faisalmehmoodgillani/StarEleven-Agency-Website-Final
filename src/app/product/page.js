import Link from "next/link";
import {
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Bot,
  CheckCircle2,
  Sliders,
  Mail,
  Users,
  ArrowRight,
  Globe2,
  MapPin,
  XCircle,
  Check,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqProduct from "@/components/sections/FaqProduct";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import GlowCard from "@/components/ui/GlowCard";
import {
  productHighlights,
  productFeatures,
  productComparisonRows,
  productPlans,
} from "@/data/product";
import { BOOKING_URL } from "@/lib/integrations";

const FEATURE_ICONS = {
  "feat-workspace": ShieldCheck,
  "feat-assistants": Bot,
  "feat-approval": CheckCircle2,
  "feat-models": Sliders,
  "feat-google": Mail,
  "feat-team": Users,
};

export const metadata = {
  title: "StarEleven AI Platform | Private AI Workspace & Assistants",
  description:
    "Give your business a private AI workspace with ready-made assistants, Gmail & Calendar integration, and one-click human approval. Start free at $0/month or choose a managed plan.",
  alternates: {
    canonical: "https://starelevenai.com/product",
  },
  openGraph: {
    title: "StarEleven AI Platform | Simple, Private Business AI",
    description:
      "Always-on AI assistants inside your own private workspace—review and approve every important action in one click.",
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
      "A private AI workspace for businesses with industry-ready assistants, Gmail & Calendar connections, and one-click human approval.",
    offers: productPlans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.price.replace("$", ""),
      priceCurrency: "USD",
      description: plan.description,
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

        {/* 1. Answer-First Product Hero */}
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
              <span className="text-[#A3E635]">Product</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
                <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                  StarEleven AI Platform
                </span>
              </div>

              <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                Your Private{" "}
                <span className="text-gradient-lime">Business AI Workspace</span>
              </h1>

              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-lg">
                Keep your team, AI assistants, company files, and customer
                messages under one private roof. Review and approve important
                emails or actions in{" "}
                <strong className="font-semibold text-white">one click</strong>
                —and start free at{" "}
                <strong className="font-semibold text-[#A3E635]">$0/month</strong>.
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
                  Book a Free Demo
                </Button>
                <Button href="#pricing" variant="ghost" size="lg">
                  View Pricing Plans
                </Button>
              </div>
            </div>

            {/* 4 Key Highlights with Cursor Glow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mt-xl pt-xl border-t border-zinc-800/80">
              {productHighlights.map((item) => (
                <GlowCard key={item.id} className="p-md sm:p-lg">
                  <p className="font-heading font-extrabold text-2xl sm:text-3xl text-gradient-lime mb-1">
                    {item.value}
                  </p>
                  <h2 className="font-heading text-sm font-bold text-white mb-1">
                    {item.label}
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </GlowCard>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Platform Features with Cursor Glow */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Platform Features
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Everything Your Team Needs{" "}
                <span className="text-gradient-lime">In One Place</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {productFeatures.map((item) => {
                const Icon = FEATURE_ICONS[item.id] || ShieldCheck;
                return (
                  <GlowCard key={item.id} className="p-lg">
                    <div className="w-11 h-11 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center mb-md">
                      <Icon className="w-5 h-5 text-[#84CC16]" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-xs">
                      {item.title}
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {item.summary}
                    </p>
                  </GlowCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Comparison: Regular Chat Tools vs StarEleven */}
        <section className="py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Why StarEleven
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Regular Chat Tools vs.{" "}
                <span className="text-gradient-lime">StarEleven AI</span>
              </h2>
            </div>

            <GlowCard className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800/90 bg-[#0C0C0F]">
                      <th className="p-md sm:p-lg text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                        What Matters
                      </th>
                      <th className="p-md sm:p-lg text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                        The Old Way
                      </th>
                      <th className="p-md sm:p-lg text-xs font-mono font-semibold uppercase tracking-wider text-[#A3E635]">
                        StarEleven AI
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {productComparisonRows.map((row) => (
                      <tr key={row.criteria} className="text-sm">
                        <td className="p-md sm:p-lg font-semibold text-white">
                          {row.criteria}
                        </td>
                        <td className="p-md sm:p-lg text-zinc-400">
                          <span className="inline-flex items-start gap-2">
                            <XCircle className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                            <span>{row.oldWay}</span>
                          </span>
                        </td>
                        <td className="p-md sm:p-lg text-zinc-100">
                          <span className="inline-flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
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

        {/* 4. Simple Pricing Plans with Cursor Glow */}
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
                Start Free, Scale{" "}
                <span className="text-gradient-lime">When You&apos;re Ready</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
              {productPlans.map((plan) => (
                <GlowCard
                  key={plan.id}
                  className={`p-lg flex flex-col ${
                    plan.highlighted ? "border-[#84CC16]/60" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-sm min-h-[24px]">
                    <h3 className="font-heading text-lg font-bold text-white">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          plan.highlighted
                            ? "border-[#84CC16]/60 bg-[#84CC16]/15 text-[#A3E635]"
                            : "border-zinc-700 bg-zinc-900 text-zinc-300"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mb-sm flex items-baseline gap-1">
                    <span className="font-heading text-4xl font-extrabold text-gradient-lime">
                      {plan.price}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-md">
                    {plan.description}
                  </p>

                  <ul className="space-y-2.5 mb-lg flex-1">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-zinc-200"
                      >
                        <Check className="w-3.5 h-3.5 text-[#84CC16] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant={plan.highlighted ? "primary" : "ghost"}
                    size="sm"
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </Button>
                </GlowCard>
              ))}
            </div>          
          </div>
        </section>

        {/* 5. Product FAQ with Cursor Glow */}
        <FaqProduct />

        {/* 6. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}