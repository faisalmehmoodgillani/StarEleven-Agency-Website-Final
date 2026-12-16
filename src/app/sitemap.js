export default function sitemap() {
  const baseUrl = "https://www.starelevenai.com";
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