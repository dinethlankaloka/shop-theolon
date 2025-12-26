import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'shop.theolon.lk',
        pathname: '/media/**',
      },
    ],
  },
};

export default nextConfig;
