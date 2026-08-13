const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? "/portfolio-carlos" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isGitHubPages ? { output: "export" } : {}),
  assetPrefix: basePath,
  basePath,
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: {
    unoptimized: isGitHubPages,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: isGitHubPages,
};

export default nextConfig;
