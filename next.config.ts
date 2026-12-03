import type { NextConfig } from "next";

const [owner, repository] =
  process.env.GITHUB_REPOSITORY?.split("/") ?? [];
const basePath =
  owner && repository && repository !== `${owner}.github.io`
    ? `/${repository}`
    : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
