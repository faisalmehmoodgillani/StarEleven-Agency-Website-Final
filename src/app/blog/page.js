import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { blogPosts } from "@/data/blogPosts";

export const metadata = {
  title: "Blog | StarEleven — AI Automation Agency",
  description:
    "Practical guides on AI agents, workflow automation, AI chatbots, and RAG knowledge bases — from the team building them at StarEleven.",
  alternates: {
    canonical: "https://starelevenai.com/blog",
  },
  openGraph: {
    title: "Blog | StarEleven — AI Automation Agency",
    description:
      "Practical guides on AI agents, workflow automation, AI chatbots, and RAG knowledge systems.",
    url: "https://starelevenai.com/blog",
    siteName: "StarEleven",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      <Header />

      <main className="bg-[#09090B] text-white pt-16 md:pt-20">
        <section className="relative overflow-hidden py-2xl bg-[#09090B] border-b border-zinc-800/80">
          <div className="absolute inset-0 bg-dot-grid" />
          <div className="animate-hero-glow absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(132,204,22,0.12),transparent_60%)]" />

          <div className="relative z-10 max-w-container mx-auto px-sm md:px-md">
            <span className="block text-[#A3E635] text-xs font-heading font-bold uppercase tracking-widest mb-xs">
              Blog
            </span>
            <h1 className="font-heading font-extrabold uppercase text-4xl sm:text-5xl text-white max-w-3xl mb-md leading-[1.1]">
              Practical Guides On{" "}
              <span className="text-[#84CC16]">AI Automation</span>
            </h1>
            <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Clear, actionable guides on AI agents, workflow automation,
              chatbots, and RAG knowledge bases for growing businesses.
            </p>
          </div>
        </section>

        <section className="bg-[#09090B] py-2xl">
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