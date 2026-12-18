import type { NextConfig } from "next";

const pages = process.env.NODE_ENV === "production" && !process.env.VERCEL_PROJECT_PRODUCTION_URL;

const nextConfig: NextConfig = {
  output: pages ? "export" : undefined,
  basePath: pages ? "/vishal-portfolio" : "",
  images: {
    unoptimized: pages,
  },
};

export default nextConfig;