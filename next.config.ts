import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/roofing',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
