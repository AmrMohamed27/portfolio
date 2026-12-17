import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  env: { BUILD_TIME: new Date().toISOString() },
  // English is served without a prefix; Arabic lives under /ar.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        { source: "/work/:slug", destination: "/en/work/:slug" },
        { source: "/quick-reference", destination: "/en/quick-reference" },
      ],
    };
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      { source: "/resume.pdf", destination: "/cv.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
