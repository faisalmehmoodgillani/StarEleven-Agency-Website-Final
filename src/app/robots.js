// Update SITE_URL once the real production domain is confirmed.
const SITE_URL = "https://starelevenai.com";

// Required so Next.js generates this as a static file at build time,
// which `output: "export"` (needed for Hostinger) requires explicitly.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
