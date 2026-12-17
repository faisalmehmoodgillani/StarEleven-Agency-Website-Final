// next.config.mjs — Redirect www -> non-www to match Google's live canonical
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    inlineCss: true,
  },
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.starelevenai.com" }],
        destination: "https://starelevenai.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;