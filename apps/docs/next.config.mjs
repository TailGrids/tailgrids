import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  basePath: "/docs",
  assetPrefix: "/docs",
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/components/toggle",
        destination: "/components/switch",
        statusCode: 301
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: "/:path*.md",
        destination: "/api/docs/md/:path*"
      }
    ];
  },
    images: {
    unoptimized: true,
  }
};

export default withMDX(config);

initOpenNextCloudflareForDev();
