import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Clock,
  Calendar,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | StarEleven Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `https://starelevenai.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://starelevenai.com/blog/${post.slug}`,
      siteName: "StarEleven",
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const canonicalUrl = `https://starelevenai.com/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    url: canonicalUrl,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "StarEleven",
      url: "https://starelevenai.com",
      logo: "https://starelevenai.com/images/icon.png",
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

        <article className="py-2xl border-b border-zinc-800/80">
          <div className="max-w-3xl mx-auto px-sm md:px-md">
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
              <span className="text-[#A3E635] truncate max-w-[220px]">
                {post.category}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-md text-xs text-zinc-400">
              <span className="rounded-full border border-[#84CC16]/40 bg-[#84CC16]/12 px-2.5 py-0.5 font-mono font-bold uppercase tracking-wider text-[#A3E635]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#84CC16]" />
                <span>{post.publishedAt}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#84CC16]" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mb-md leading-[1.15]">
              {post.title}
            </h1>

            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed mb-xl">
              {post.excerpt}
            </p>

            {/* Key Takeaways Card */}
            <aside className="cyber-card-3d rounded-2xl p-lg mb-xl">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#A3E635] mb-sm">
                Key Takeaways
              </h2>
              <ul className="space-y-2.5">
                {post.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-zinc-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Article Sections */}
            <div className="space-y-lg">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-heading text-2xl font-bold text-white mb-xs">
                    {section.heading}
                  </h2>
                  <p className="text-zinc-300 text-base leading-relaxed">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-xl pt-lg border-t border-zinc-800/80">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#A3E635] hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Guides</span>
              </Link>
            </div>
          </div>
        </article>

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}