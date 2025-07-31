import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mcdonalds-images-willow-2025.s3.amazonaws.com',
        port: '',
        pathname: '/mcdonalds-products/**',
      },
    ],
  },
};

export default nextConfig;
