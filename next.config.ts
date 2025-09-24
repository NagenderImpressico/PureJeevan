import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true,  // ✅ required for static hosting
  },
  output: 'export',  // ✅ tells Next.js to generate static files
  // trailingSlash: true, // ✅ helps on static hosting
};

export default nextConfig;
