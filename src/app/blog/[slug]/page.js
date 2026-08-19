import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PostContent from "@/components/blog/PostContent";
import { blogPosts } from "@/data/blogPosts";
import { BOOKING_URL } from "@/lib/integrations";

// Required for static export (`output: "export"`) — pre-renders every
// post slug at build time. Add a post to blogPosts.js and it's
// automatically included here, no other change needed.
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
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        <article className="bg-bg-primary py-2xl">
          <div className="max-w-3xl mx-auto px-sm md:px-md">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-text-muted text-sm mb-lg hover:text-lime transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              {post.category}
            </span>
            <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-text-primary mb-sm leading-[1.15]">
              {post.title}
            </h1>
            <p className="text-text-muted text-sm mb-xl">{post.readTime}</p>

            <PostContent blocks={post.content} />

            <div className="mt-2xl pt-lg border-t border-border-subtle">
              <p className="text-text-primary font-heading font-bold text-lg mb-sm">
                Want this for your business?
              </p>
              <p className="text-text-secondary text-base mb-md">
                StarEleven builds custom AI chatbots, workflow automation, and
                AI agents for growing businesses — no generic templates.
              </p>
              <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary" size="md">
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