import Link from "next/link";
import {
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Clock,
  Globe2,
  MapPin,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";
import FaqContact from "@/components/sections/FaqContact";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import GlowCard from "@/components/ui/GlowCard";
import { contactSocials } from "@/data/contact";
import { BOOKING_URL } from "@/lib/integrations";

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
          areaServed: ["PK", "US", "Worldwide"],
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

        {/* 1. Contact Hero + Glow Availability Snapshot */}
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
                  messages, slow follow-ups, or repetitive tasks. Send a quick
                  message below, book a free 30-minute call, or chat directly on
                  WhatsApp.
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

              {/* Hero Availability Card with Mouse-Tracking Glow */}
              <GlowCard className="p-lg">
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
                        Within 24 business hours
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
              </GlowCard>
            </div>
          </div>
        </section>

        {/* 2. Contact Form + Sticky Direct Info (Zero Duplication) */}
        <section
          id="contact-form"
          aria-labelledby="contact-form-heading"
          className="relative py-2xl bg-[#09090B] border-b border-zinc-800/80"
        >
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="mb-xl max-w-2xl">
              <span className="block text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-xs">
                Send a Message
              </span>
              <h2
                id="contact-form-heading"
                className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white leading-[1.1] mb-sm"
              >
                Tell Us About Your{" "}
                <span className="text-gradient-lime">Workflow</span>
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Share the repetitive tasks slowing your team down. We&apos;ll
                review your message and reply with practical automation ideas
                within 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-xl items-start">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>

        {/* 3. Modular Contact FAQ (with FAQPage Schema) */}
        <FaqContact />

        {/* 4. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}