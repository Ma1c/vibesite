import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Hide the Next.js DevTools indicator button (bottom-left corner) in dev.
  devIndicators: false,
};

export default nextConfig;
