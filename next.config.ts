import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "95e8p7n8lo-3000.agent37.app",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
