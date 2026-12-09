import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs as a Node container on website-vm (the chat assistant API runs in-process).
  output: "standalone",
  images: { unoptimized: true },
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
