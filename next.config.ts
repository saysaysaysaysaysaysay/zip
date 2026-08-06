import type { NextConfig } from "next";

const listingsApiUrl =
  process.env.LISTINGS_API_URL?.replace(/\/$/, "") ?? "http://localhost:3003";

const nextConfig: NextConfig = {
  cacheComponents: true,
  output: "standalone",
  async rewrites() {
    return [
      {
        source: "/api/uploads/:path*",
        destination: `${listingsApiUrl}/api/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
