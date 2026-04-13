import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.full-price.it",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
