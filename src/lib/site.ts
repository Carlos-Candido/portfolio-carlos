const defaultSiteUrl = "http://localhost:3000";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl
).replace(/\/$/, "");

export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
  .replace(/^\/?/, "/")
  .replace(/\/$/, "")
  .replace(/^\/$/, "");

export const withBasePath = (path: string): string => {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  return `${basePath}${path}`;
};

export const absoluteUrl = (path = ""): string => {
  const normalizedPath = path.length === 0 ? "" : `/${path.replace(/^\/+/, "")}`;
  return `${siteUrl}${normalizedPath}`;
};
