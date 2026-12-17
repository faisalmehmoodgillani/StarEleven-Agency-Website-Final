import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Workflow,
  Bot,
  Database,
  BookOpen,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import Button from "@/components/ui/Button";
import GlowCard from "@/components/ui/GlowCard";
import { blogPosts } from "@/data/blog";
import { BOOKING_URL } from "@/lib/integrations";

const ICON_MAP = {
  workflow: Workflow,
  bot: Bot,
  database: Database,
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found | StarEleven Blog",
    };
  }

  const canonicalUrl = `https://starelevenai.com/blog/${post.slug}`;

  return {
    title: `${post.title} | StarEleven`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonicalUrl,
      siteName: "StarEleven",
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      ...(post.image && { images: [{ url: post.image }] }),
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `https://starelevenai.com/blog/${post.slug}`;
  const FallbackIcon = ICON_MAP[post.icon] || BookOpen;
  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    url: canonicalUrl,
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: post.author,
      url: "https://starelevenai.com",
    },
    publisher: {
      "@type": "Organization",
      name: "StarEleven",
      url: "https://starelevenai.com",
      logo: {
        "@type": "ImageObject",
        url: "https://starelevenai.com/images/icon.png",
      },
    },
    ...(post.image && { image: `https://starelevenai.com${post.image}` }),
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
        item: "https://starelevenai.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* 1. Article Hero */}
        <section className="relative overflow-hidden py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_30%_30%,#000_45%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="animate-hero-glow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.14),transparent_60%)]"
          />

          <div className="relative z-10 max-w-4xl mx-auto px-sm md:px-md">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-zinc-400 mb-md"
            >
              <Link href="/" className="hover:text-[#A3E635] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
              <Link
                href="/blog"
                className="hover:text-[#A3E635] transition-colors"
              >
                Blog
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
              <span className="text-[#A3E635] truncate max-w-[220px] sm:max-w-none">
                {post.category}
              </span>
            </nav>

            {/* Category & Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-md">
              <span className="rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/12 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#A3E635]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <Calendar className="w-3.5 h-3.5 text-[#84CC16]" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <Clock className="w-3.5 h-3.5 text-[#84CC16]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-gradient-lime leading-[1.12] mb-md">
              {post.title}
            </h1>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-xl">
              {post.excerpt}
            </p>

            {/* Featured Image OR Default Icon Banner */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-[#0C0C0F]">
              {post.image ? (
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(132,204,22,0.18),transparent_65%)]">
                  <div className="w-20 h-20 rounded-2xl border border-[#84CC16]/45 bg-[#84CC16]/12 flex items-center justify-center mb-3 shadow-[0_0_40px_rgba(132,204,22,0.2)]">
                    <FallbackIcon
                      className="w-10 h-10 text-[#84CC16]"
                      strokeWidth={1.6}
                    />
                  </div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                    {post.category} Guide
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. Article Body */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-3xl mx-auto px-sm md:px-md">
            <article className="space-y-xl">
              {post.content.map((section, idx) => (
                <div key={idx}>
                 <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#A3E635] mb-sm leading-snug">
                    {section.heading}
                  </h2>
                  <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </article>

            {/* Keywords Tags */}
            <div className="mt-2xl pt-lg border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
              {post.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-lg border border-zinc-800 bg-[#09090B] px-3 py-1 text-xs font-mono text-zinc-400"
                >
                  #{kw}
                </span>
              ))}
            </div>

            {/* Inline Action Card with Cursor Glow */}
            <GlowCard className="mt-xl p-lg sm:p-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md">
              <div>
                <h3 className="font-heading text-xl font-bold text-white mb-1">
                  Want to implement this in your business?
                </h3>
                <p className="text-sm text-zinc-400">
                  Book a free 30-minute call and we&apos;ll map out the exact
                  automation workflow for your team.
                </p>
              </div>
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                className="shrink-0"
              >
                Book a Free Call
              </Button>
            </GlowCard>

            {/* Back to Blog Link */}
            <div className="mt-xl">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-[#A3E635] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to All Articles
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Related Guides */}
        {relatedPosts.length > 0 && (
          <section className="py-2xl bg-[#09090B] border-b border-zinc-800/80">
            <div className="max-w-4xl mx-auto px-sm md:px-md">
              <h2 className="font-heading text-2xl font-extrabold uppercase text-white mb-lg">
                More <span className="text-gradient-lime">AI Guides</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="block group h-full"
                  >
                    <GlowCard className="h-full p-lg flex flex-col">
                      <span className="inline-block w-fit rounded-lg border border-[#84CC16]/35 bg-[#84CC16]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A3E635] mb-sm">
                        {related.category}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#A3E635] transition-colors leading-snug mb-xs">
                        {related.title}
                      </h3>
                      <p className="text-zinc-400 text-sm leading-relaxed mb-md flex-1">
                        {related.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A3E635]">
                        Read Article
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </GlowCard>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}