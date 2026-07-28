import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? "/russpet-construction-concept" : undefined,
  assetPrefix: isGithubPages ? "/russpet-construction-concept" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
