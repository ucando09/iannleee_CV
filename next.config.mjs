/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static assets are served from /public. Image Optimization is provided by
  // Vercel on deploy; local dev/build works without any extra config.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
