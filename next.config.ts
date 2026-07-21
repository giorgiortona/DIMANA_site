import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site ships already-compressed local assets. Serving them directly keeps
  // local preview and Cloudflare deployment on the same path and avoids the
  // optional Vinext image binding when it is not available in development.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
