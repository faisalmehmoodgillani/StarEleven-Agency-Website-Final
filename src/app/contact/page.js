import Link from "next/link";
import {
  ChevronRight,
  Mail,
  MessageCircle,
  Calendar,
  ArrowUpRight,
  Sparkles,
  Clock,
  Globe2,
  MapPin,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqContact from "@/components/sections/FaqContact";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import { contactChannels, contactSocials } from "@/data/contact";
import { BOOKING_URL } from "@/lib/integrations";

const CHANNEL_ICONS = {
  email: Mail,
  whatsapp: MessageCircle,
  booking: Calendar,
};

export const metadata = {
  title: "Contact StarEleven | Book a Free AI Automation Call",
  description:
    "Reach StarEleven by email, WhatsApp, or book a free 30-minute strategy call. Helping businesses in Pakistan and the USA automate leads, support, and daily work.",
  alternates: {
    canonical: "https://starelevenai.com/contact",
  },
  openGraph: {
    title: "Contact StarEleven | AI Automation Agency",
    description:
      "Book a free strategy call or message our team directly on WhatsApp or email.",
    url: "https://starelevenai.com/contact",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function ContactPage() {
  const canonicalUrl = "https://starelevenai.com/contact";

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact StarEleven",
    url: canonicalUrl,
    mainEntity: {
      "@type": "Organization",
      name: "StarEleven",
      url: "https://starelevenai.com",
      email: "hello@starelevenai.com",
      telephone: "+92-343-4379809",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "hello@starelevenai.com",
          telephone: "+92-343-4379809",
          areaServed: ["PK", "US"],
          availableLanguage: ["English", "Urdu"],
        },
      ],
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
        name: "Contact",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* 1. Contact Hero + Direct Action Cards */}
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
              <span className="text-[#A3E635]">Contact</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-xl items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                  <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
                  <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                    Get In Touch
                  </span>
                </div>

                <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                  Let&apos;s Simplify Your{" "}
                  <span className="text-gradient-lime">Daily Operations</span>
                </h1>

                <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-lg">
                  Tell us what takes up too much of your team&apos;s time—missed
                  messages, slow follow-ups, or repetitive tasks. Book a free
                  30-minute call or message us directly on WhatsApp or email.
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
                    Message on WhatsApp
                  </Button>
                </div>
              </div>

              {/* Availability Snapshot Card */}
              <aside className="cyber-card-3d rounded-2xl p-lg">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#A3E635] mb-sm">
                  Availability &amp; Regions
                </span>

                <dl className="space-y-3.5 text-sm mb-md">
                  <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-3">
                    <Clock className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Typical Reply Time
                      </dt>
                      <dd className="font-semibold text-white">
                        Within a few business hours
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-zinc-800/80 pb-3">
                    <MapPin className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        Pakistan Hub
                      </dt>
                      <dd className="font-semibold text-white">
                        Lahore, Karachi, Islamabad &amp; Multan (PKT)
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-mono uppercase text-zinc-400">
                        USA &amp; International
                      </dt>
                      <dd className="font-semibold text-white">
                        Dedicated EST &amp; PST overlap hours
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-sm border-t border-zinc-800/80 flex flex-wrap gap-2">
                  {contactSocials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#0B0B0E] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-[#84CC16]/50 hover:text-[#A3E635] transition-colors"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </aside>
            </div>

            {/* 3 Direct Contact Channel Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md mt-xl pt-xl border-t border-zinc-800/80">
              {contactChannels.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id] || Mail;
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="cyber-card-3d rounded-2xl p-lg group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl border border-[#84CC16]/35 bg-[#84CC16]/12 flex items-center justify-center mb-md">
                        <Icon className="w-5 h-5 text-[#84CC16]" />
                      </div>
                      <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
                        {channel.label}
                      </p>
                      <h2 className="font-heading text-lg font-bold text-white group-hover:text-[#A3E635] transition-colors mb-1">
                        {channel.value}
                      </h2>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {channel.note}
                      </p>
                    </div>

                    <div className="mt-md pt-sm border-t border-zinc-800/80 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A3E635]">
                      <span>Open {channel.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Modular Contact FAQ */}
        <FaqContact />

        {/* 3. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}