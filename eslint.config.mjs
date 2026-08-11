/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export — required for Hostinger shared hosting (no Node.js
  // server there). `next build` now produces a plain `out/` folder that
  // gets uploaded directly to public_html.
  output: "export",

  // Next's built-in Image Optimization API needs a live server, which
  // isn't available on static hosting. `unoptimized: true` serves images
  // as-is instead (still uses next/image's layout/lazy-load behavior,
  // just skips the on-the-fly resizing step).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
