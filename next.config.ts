import type { NextConfig } from "next";

// Default: static export (`out/`) served from Cloudflare Workers static assets;
// security headers ship via public/_headers. The Docker image opts into
// standalone (NEXT_OUTPUT=standalone) so the site can still self-host.
const standalone = process.env.NEXT_OUTPUT === "standalone";

const nextConfig: NextConfig = {
  output: standalone ? "standalone" : "export",
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: true,
  experimental: {
    optimizePackageImports: [],
  },
  // headers() is ignored by static export; public/_headers mirrors it.
  ...(standalone ? { headers } : {}),
};

async function headers() {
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
}

export default nextConfig;
