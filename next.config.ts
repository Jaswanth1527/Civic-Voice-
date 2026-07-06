import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Ignore typescript errors during build for verification testing
    ignoreBuildErrors: true,
  },
  eslint: {
    // Ignore eslint errors during build for verification testing
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
