import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { blogPosts } from "@/data/blogPosts";

export const metadata = {
  title: "Blog | StarEleven — AI Automation Agency",
  description:
    "Practical guides on AI agents, workflow automation, AI chatbots, and RAG knowledge bases — from the team building them at StarEleven.",
};

export default function BlogPage() {
  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20">
        <section className="relative overflow-hidden py-2xl bg-bg-primary">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.1),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-lime text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Blog
            </span>
            <h1 className="font-heading font-extrabold uppercase text-5xl text-text-primary max-w-3xl mb-md leading-[1.1]">
              Practical Guides On{" "}
              <span className="text-lime">AI Automation</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              Real, no-hype writing on AI agents, workflow automation, AI
              chatbots, and RAG knowledge bases — from the team building them.
            </p>
          </div>
        </section>

        <section className="bg-bg-primary py-2xl">
          <div className="max-w-container mx-auto px-sm md:px-md">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {blogPosts.map((post, i) => (
                <BlogPostCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}