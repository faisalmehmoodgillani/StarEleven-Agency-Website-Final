import { blogPosts } from "@/data/blogPosts";

// Update SITE_URL once the real production domain is confirmed.
const SITE_URL = "https://starelevenai.com";

// Required so Next.js generates this as a static file at build time,
// which `output: "export"` (needed for Hostinger) requires explicitly.
export const dynamic = "force-static";

export default function sitemap() {
  const staticRoutes = [
    { url: `${SITE_URL}/`, priority: 1.0 },
    { url: `${SITE_URL}/services`, priority: 0.9 },
    { url: `${SITE_URL}/about`, priority: 0.7 },
    { url: `${SITE_URL}/product`, priority: 0.6 },
    { url: `${SITE_URL}/blog`, priority: 0.7 },
    { url: `${SITE_URL}/contact`, priority: 0.8 },
    { url: `${SITE_URL}/privacy`, priority: 0.3 },
    { url: `${SITE_URL}/terms`, priority: 0.3 },
  ].map((route) => ({
    ...route,
    lastModified: new Date(),
    changeFrequency: route.priority >= 0.8 ? "weekly" : "monthly",
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedDate),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}