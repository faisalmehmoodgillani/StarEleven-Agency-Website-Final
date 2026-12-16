/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "starelevenai.com" }],
        destination: "https://www.starelevenai.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;