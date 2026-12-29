import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Pin the workspace root to this project. Without it Next.js warns about an unrelated package-lock.json in a
  // parent directory (outside this repository) when inferring the root.
  turbopack: { root: __dirname },
};
export default nextConfig;
