import Link from "next/link";
import { ChevronRight, ShieldCheck, FileText, Mail, ArrowRight } from "lucide-react";
import { legalMeta } from "@/data/legal";

export default function LegalDocument({
  type = "privacy",
  badge,
  title,
  highlight,
  intro,
  sections,
  crossLinkHref,
  crossLinkLabel,
}) {
  const Icon = type === "privacy" ? ShieldCheck : FileText;

  return (
    <main className="bg-[#09090B] text-zinc-100 pt-16 md:pt-20 overflow-x-clip selection:bg-[#84CC16]/30 selection:text-[#A3E635]">
      {/* Hero */}
      <section className="relative overflow-hidden py-2xl bg-[#09090B] border-b border-zinc-800/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_30%_30%,#000_45%,transparent_100%)]"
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
            <span className="text-[#A3E635]">{badge}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
              <Icon className="w-3.5 h-3.5 text-[#84CC16]" />
              <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                Last Updated: {legalMeta.lastUpdated}
              </span>
            </div>

            <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
              {title} <span className="text-gradient-lime">{highlight}</span>
            </h1>

            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              {intro}
            </p>
          </div>
        </div>
      </section>

      {/* Body + Sticky Table of Contents */}
      <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
        <div className="max-w-container mx-auto px-sm md:px-md grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-xl items-start">
          {/* Sticky Quick Navigation */}
          <aside className="cyber-card-3d lg:sticky lg:top-28 rounded-2xl p-lg">
            <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#A3E635] mb-sm">
              On This Page
            </span>
            <ul className="space-y-2 mb-md">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex items-start gap-2 text-xs text-zinc-300 hover:text-[#A3E635] transition-colors leading-relaxed"
                  >
                    <span className="font-mono text-[#84CC16] shrink-0">
                      {section.number}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-sm border-t border-zinc-800/80 space-y-2">
              <a
                href={`mailto:${legalMeta.contactEmail}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-[#A3E635] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#84CC16]" />
                <span>{legalMeta.contactEmail}</span>
              </a>
              <Link
                href={crossLinkHref}
                className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#09090B] px-3 py-2 text-xs font-semibold text-white hover:border-[#84CC16]/50 hover:text-[#A3E635] transition-colors"
              >
                <span>{crossLinkLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Content Sections */}
          <div className="space-y-md">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="cyber-card-3d rounded-2xl p-lg scroll-mt-28"
              >
                <div className="flex items-center gap-3 mb-sm">
                  <span className="rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#A3E635]">
                    {section.number}
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {section.bullets?.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-zinc-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#84CC16] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}