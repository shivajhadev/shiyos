import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    // Old domain shiyos.in (and www.shiyos.in) -> new domain www.shiyos.com
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(www\\.)?shiyos\\.in" }],
        destination: "https://www.shiyos.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
