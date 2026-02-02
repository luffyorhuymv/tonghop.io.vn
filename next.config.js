/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  distDir: 'dist',
  images: {
    unoptimized: true,
    domains: ["images.unsplash.com", "picsum.photos", "i.pravatar.cc"],
  },
  trailingSlash: true,
};

module.exports = nextConfig;
