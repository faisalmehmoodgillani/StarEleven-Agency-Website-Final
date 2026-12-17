import Link from "next/link";
import { ChevronRight, BookOpen, ArrowRight, Clock, Calendar } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import { blogPosts } from "@/data/blog";

export const metadata = {
  title: "Blog & Practical AI Guides | StarEleven",
  description:
    "Plain-English guides on AI automation, WhatsApp chatbots for Pakistan, US B2B lead workflows, and running private AI workspaces for growing teams.",
  alternates: {
    canonical: "https://starelevenai.com/blog",
  },
  openGraph: {
    title: "Blog & Practical AI Guides | StarEleven",
    description:
      "Simple, actionable guides to help business owners save time with AI assistants and automated workflows.",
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
    name: "StarEleven Blog",
    url: canonicalUrl,
    description:
      "Plain-English guides on AI automation, WhatsApp chatbots, and private AI workspaces.",
    publisher: {
      "@type": "Organization",
      name: "StarEleven",
      url: "https://starelevenai.com",
      logo: "https://starelevenai.com/images/icon.png",
    },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      url: `${canonicalUrl}/${post.slug}`,
      author: {
        "@type": "Organization",
        name: post.author,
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

        {/* Hero */}
        <section className="relative overflow-hidden py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_30%_30%,#000_45%,transparent_100%)]"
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
                <BookOpen className="w-3.5 h-3.5 text-[#84CC16]" />
                <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
                  Guides &amp; Insights
                </span>
              </div>

              <h1 className="font-heading font-extrabold uppercase text-3xl sm:text-5xl text-white mb-md leading-[1.08]">
                Simple Guides To{" "}
                <span className="text-gradient-lime">Practical AI</span>
              </h1>

              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
                No confusing jargon—just clear, real-world playbooks on saving
                time, responding to leads faster, and using private AI
                assistants across your business.
              </p>
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-2xl bg-[#0C0C0F] border-b border-zinc-800/80">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="cyber-card-3d rounded-2xl p-lg flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-sm">
                      <span className="rounded-full border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#A3E635]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                        <Clock className="w-3.5 h-3.5 text-[#84CC16]" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h2 className="font-heading text-xl font-bold text-white mb-xs leading-snug group-hover:text-[#A3E635] transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-zinc-300 text-sm leading-relaxed mb-md">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-sm border-t border-zinc-800/80 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.publishedAt}</span>
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#A3E635] hover:text-white transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}