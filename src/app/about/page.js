import Link from "next/link";
import {
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Target,
  Users,
  ArrowRight,
  Globe2,
  MapPin,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FounderAndTeam from "@/components/sections/FounderAndTeam";
import FaqAbout from "@/components/sections/FaqAbout";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import GlowCard from "@/components/ui/GlowCard";
import {
  aboutStats,
  aboutPrinciples,
  aboutApproach,
  founder,
} from "@/data/about";
import { BOOKING_URL } from "@/lib/integrations";

const PRINCIPLE_ICONS = [Target, Sparkles, Users, ShieldCheck];

export const metadata = {
  title: "About StarEleven | Practical AI Automation & Private AI Workspaces",
  description:
    "Learn how StarEleven helps businesses in Pakistan and the USA save hours every week with simple, reliable AI assistants, workflow automation, and private workspaces.",
  alternates: {
    canonical: "https://starelevenai.com/about",
  },
  openGraph: {
    title: "About StarEleven | AI Automation Agency & Platform",
    description:
      "We build practical AI assistants and automated workflows designed for real business owners—simple to use, private by design, and always under your control.",
    url: "https://starelevenai.com/about",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function AboutPage() {
  const canonicalUrl = "https://starelevenai.com/about";

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About StarEleven",
    url: canonicalUrl,
    description:
      "StarEleven is an AI automation agency and software platform serving businesses in Pakistan, the USA, and worldwide.",
    mainEntity: {
      "@type": "Organization",
      name: "StarEleven",
      url: "https://starelevenai.com",
      logo: "https://starelevenai.com/images/icon.png",
      email: "hello@starelevenai.com",
      telephone: "+92-343-4379809",
      sameAs: [
        "https://www.facebook.com/starelevenai",
        "https://www.instagram.com/starelevenai/",
        "https://www.linkedin.com/company/starelevenai/",
      ],
    },
  };

  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    url: canonicalUrl,
    sameAs: founder.linkedin ? [founder.linkedin] : [],
    worksFor: {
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
        name: "About",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* 1. Answer-First About Hero */}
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
              <span className="text-[#A3E635]">About</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
                <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                  About StarEleven
                </span>
              </div>

              <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                Practical AI Built For{" "}
                <span className="text-gradient-lime">Real Businesses</span>
              </h1>

              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-lg">
                <strong className="font-semibold text-white">StarEleven</strong>{" "}
                exists to make AI simple, private, and genuinely useful for
                everyday business teams. We combine hands-on custom automation
                with our own{" "}
                <Link
                  href="/product"
                  className="text-[#A3E635] underline underline-offset-4 hover:text-white"
                >
                  StarEleven AI platform
                </Link>{" "}
                so you can stop losing hours to repetitive busywork and stay in
                full control of your customer relationships.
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
                  Book a Free Call
                </Button>
                <Button href="/services" variant="ghost" size="lg">
                  Explore Our Services
                </Button>
              </div>
            </div>

            {/* 4 Key Stats with Cursor Glow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mt-xl pt-xl border-t border-zinc-800/80">
              {aboutStats.map((stat) => (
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

        {/* 2. Core Principles with Cursor Glow */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                How We Think
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Four Principles Behind{" "}
                <span className="text-gradient-lime">Everything We Build</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {aboutPrinciples.map((item, idx) => {
                const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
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

        {/* 3. How We Work With You with Cursor Glow */}
        <section className="py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Our Process
              </span>
              <h2 className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white mb-sm leading-[1.1]">
                Simple, Transparent{" "}
                <span className="text-gradient-lime">4-Step Delivery</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
              {aboutApproach.map((item) => (
                <GlowCard key={item.step} className="p-lg">
                  <span className="inline-block rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#A3E635] mb-sm">
                    STEP {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-white mb-xs">
                    {item.title}
                  </h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    {item.detail}
                  </p>
                </GlowCard>
              ))}
            </div>

            {/* Regional Hub Links with Cursor Glow */}
            <div className="mt-xl grid grid-cols-1 md:grid-cols-2 gap-md">
              <Link href="/ai-automation-agency-pakistan" className="block group">
                <GlowCard className="p-lg flex items-center justify-between gap-md">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#84CC16]" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#A3E635] transition-colors">
                        StarEleven Pakistan
                      </h3>
                      <p className="text-xs text-zinc-400">
                        Lahore, Karachi, Islamabad, Multan &amp; export agencies
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#84CC16] shrink-0" />
                </GlowCard>
              </Link>

              <Link href="/ai-automation-agency-usa" className="block group">
                <GlowCard className="p-lg flex items-center justify-between gap-md">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center shrink-0">
                      <Globe2 className="w-5 h-5 text-[#84CC16]" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#A3E635] transition-colors">
                        StarEleven USA
                      </h3>
                      <p className="text-xs text-zinc-400">
                        US B2B teams with EST &amp; PST overlap hours
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#84CC16] shrink-0" />
                </GlowCard>
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Founder & Team Section */}
        <FounderAndTeam />

        {/* 5. Modular About FAQ */}
        <FaqAbout />

        {/* 6. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}