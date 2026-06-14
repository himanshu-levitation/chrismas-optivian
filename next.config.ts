import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output → lean Docker image (server.js + minimal node_modules).
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: true,
  experimental: {
    optimizePackageImports: [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/.well-known/security.txt",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
};

export default nextConfig;
