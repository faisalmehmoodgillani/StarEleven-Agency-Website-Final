import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PostContent from "@/components/blog/PostContent";
import { blogPosts } from "@/data/blogPosts";
import { BOOKING_URL } from "@/lib/integrations";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | StarEleven Blog`,
    description: post.seoDescription,
    alternates: {
      canonical: `https://starelevenai.com/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | StarEleven Blog`,
      description: post.seoDescription,
      url: `https://starelevenai.com/blog/${post.slug}`,
      siteName: "StarEleven",
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-white pt-16 md:pt-20">
        <article className="bg-[#09090B] py-2xl">
          <div className="max-w-3xl mx-auto px-sm md:px-md">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-zinc-400 text-sm mb-lg hover:text-[#A3E635] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              {post.category}
            </span>
            <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-white mb-sm leading-[1.15]">
              {post.title}
            </h1>
            <p className="text-zinc-400 text-sm mb-xl">{post.readTime}</p>

            <PostContent blocks={post.content} />

            <div className="mt-2xl pt-lg border-t border-zinc-800 rounded-2xl bg-[#121215] p-6">
              <p className="text-white font-heading font-bold text-lg mb-sm">
                Want this for your business?
              </p>
              <p className="text-zinc-300 text-base mb-md leading-relaxed">
                StarEleven builds custom AI chatbots, workflow automation, and
                AI agents for growing businesses — tailored to your workflows.
              </p>
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                Book a Free Call
              </Button>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}