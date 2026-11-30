import type { NextConfig } from "next";

/**
 * Static export: the site is fully prerendered for every locale and can be
 * hosted on any static host / CDN. If a server-side inquiry API is added later,
 * remove `output: "export"` and deploy to a Node-capable host.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // This project lives inside another repository that has its own lockfile.
  turbopack: { root: __dirname },
};

export default nextConfig;
