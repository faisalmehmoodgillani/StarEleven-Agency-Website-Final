import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Sparkles,
  ArrowRight,
  Clock,
  Workflow,
  Bot,
  Database,
  BookOpen,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import GlowCard from "@/components/ui/GlowCard";
import { blogPosts } from "@/data/blog";

const ICON_MAP = {
  workflow: Workflow,
  bot: Bot,
  database: Database,
};

export const metadata = {
  title: "Blog | AI Automation, AI Agents & RAG Guides — StarEleven",
  description:
    "Practical guides on AI automation, n8n workflows, custom AI agents, and private RAG systems for businesses in Pakistan, the USA, and worldwide.",
  alternates: {
    canonical: "https://starelevenai.com/blog",
  },
  openGraph: {
    title: "StarEleven Blog | Practical AI Automation Insights",
    description:
      "Actionable playbooks for automating leads, workflows, and internal knowledge with private AI.",
    url: "https://starelevenai.com/blog",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function BlogPage() {
  const canonicalUrl = "https://starelevenai.com/blog";

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "StarEleven AI Automation Blog",
    url: canonicalUrl,
    description:
      "Practical guides on AI agents, workflow automation, and private RAG knowledge bases.",
    publisher: {
      "@type": "Organization",
      name: "StarEleven",
      url: "https://starelevenai.com",
    },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      url: `${canonicalUrl}/${post.slug}`,
      author: {
        "@type": "Organization",
        name: "StarEleven",
      },
    })),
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
        name: "Blog",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* 1. Clean Blog Hero */}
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
              <span className="text-[#A3E635]">Blog</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-md">
                <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
                <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                  Insights &amp; Playbooks
                </span>
              </div>

              <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                Practical AI{" "}
                <span className="text-gradient-lime">Guides &amp; Strategies</span>
              </h1>

              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                Real-world playbooks on AI agents, workflow automation, WhatsApp
                chatbots, and private RAG systems built for businesses in
                Pakistan, the USA, and worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Blog Posts Grid with GlowCard & Default Icon Fallback */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
              {blogPosts.map((post) => {
                const FallbackIcon = ICON_MAP[post.icon] || BookOpen;

                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block group h-full"
                  >
                    <GlowCard className="h-full flex flex-col overflow-hidden">
                      {/* Image OR Default Icon Fallback */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-800/80 bg-[#09090B]">
                        {post.image ? (
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(132,204,22,0.16),transparent_65%)]">
                            <div className="w-16 h-16 rounded-2xl border border-[#84CC16]/40 bg-[#84CC16]/12 flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110">
                              <FallbackIcon
                                className="w-8 h-8 text-[#84CC16]"
                                strokeWidth={1.7}
                              />
                            </div>
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                              {post.category}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="p-lg flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-2 mb-sm">
                          <span className="rounded-lg border border-[#84CC16]/35 bg-[#84CC16]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A3E635]">
                            {post.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400">
                            <Clock className="w-3.5 h-3.5 text-[#84CC16]" />
                            {post.readTime}
                          </span>
                        </div>

                        <h2 className="font-heading text-xl font-bold text-[#A3E635] group-hover:text-white transition-colors leading-snug mb-sm">
                          {post.title}
                        </h2>

                        <p className="text-zinc-400 text-sm leading-relaxed mb-md flex-1">
                          {post.excerpt}
                        </p>

                        <div className="pt-sm border-t border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-[#A3E635]">
                          <span>Read Full Guide</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </GlowCard>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Bottom Conversion CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}