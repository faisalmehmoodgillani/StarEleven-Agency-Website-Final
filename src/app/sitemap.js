export default function sitemap() {
  const baseUrl = "https://starelevenai.com";
  const lastModified = new Date();

  const routes = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" },
    { url: "/product", priority: 0.95, changeFrequency: "weekly" },
    { url: "/services", priority: 0.9, changeFrequency: "weekly" },
    { url: "/services/ai-agents", priority: 0.85, changeFrequency: "monthly" },
    { url: "/services/workflow-automation", priority: 0.85, changeFrequency: "monthly" },
    { url: "/services/ai-chatbots", priority: 0.85, changeFrequency: "monthly" },
    { url: "/services/rag-systems-knowledge-bases", priority: 0.85, changeFrequency: "monthly" },
    { url: "/ai-automation-agency-usa", priority: 0.9, changeFrequency: "weekly" },
    { url: "/ai-automation-agency-pakistan", priority: 0.9, changeFrequency: "weekly" },
    { url: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { url: "/about", priority: 0.7, changeFrequency: "monthly" },
    { url: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { url: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { url: "/terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}


// Agar aapke blog data file ka naam alag hai (jaise @/data/blogs ya blogPosts),
// to neeche import path aur array name uske mutabiq adjust kar lein.
// import { blogs } from "@/data/blog";

// export default function sitemap() {
//   const baseUrl = "https://starelevenai.com";
//   const lastModified = new Date();

//   const staticRoutes = [
//     { url: "/", priority: 1.0, changeFrequency: "weekly" },
//     { url: "/product", priority: 0.95, changeFrequency: "weekly" },
//     { url: "/services", priority: 0.9, changeFrequency: "weekly" },
//     { url: "/services/ai-agents", priority: 0.85, changeFrequency: "monthly" },
//     { url: "/services/workflow-automation", priority: 0.85, changeFrequency: "monthly" },
//     { url: "/services/ai-chatbots", priority: 0.85, changeFrequency: "monthly" },
//     { url: "/services/rag-systems-knowledge-bases", priority: 0.85, changeFrequency: "monthly" },
//     { url: "/ai-automation-agency-usa", priority: 0.9, changeFrequency: "weekly" },
//     { url: "/ai-automation-agency-pakistan", priority: 0.9, changeFrequency: "weekly" },
//     { url: "/blog", priority: 0.8, changeFrequency: "weekly" },
//     { url: "/about", priority: 0.7, changeFrequency: "monthly" },
//     { url: "/contact", priority: 0.8, changeFrequency: "monthly" },
//     { url: "/privacy", priority: 0.3, changeFrequency: "yearly" },
//     { url: "/terms", priority: 0.3, changeFrequency: "yearly" },
//   ];

//   const mappedStaticRoutes = staticRoutes.map((route) => ({
//     url: `${baseUrl}${route.url}`,
//     lastModified,
//     changeFrequency: route.changeFrequency,
//     priority: route.priority,
//   }));

//   // Sirf published / real blogs add karne ke liye (dummy posts se bachne ke liye)
//   const blogRoutes = (blogs || [])
//     .filter((post) => post.slug && !post.isDummy)
//     .map((post) => ({
//       url: `${baseUrl}/blog/${post.slug}`,
//       lastModified: post.updatedAt ? new Date(post.updatedAt) : lastModified,
//       changeFrequency: "monthly",
//       priority: 0.75,
//     }));

//   return [...mappedStaticRoutes, ...blogRoutes];
// }