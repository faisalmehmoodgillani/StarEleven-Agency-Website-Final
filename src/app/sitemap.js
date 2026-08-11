// Update SITE_URL once the real production domain is confirmed — this is
// used as the base for every URL in the generated sitemap.xml.
const SITE_URL = "https://starelevenai.com";

// Required so Next.js generates this as a static file at build time,
// which `output: "export"` (needed for Hostinger) requires explicitly.
export const dynamic = "force-static";

export default function sitemap() {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/product", priority: 0.7, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
