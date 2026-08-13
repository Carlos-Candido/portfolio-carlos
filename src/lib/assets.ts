import { existsSync } from "node:fs";
import path from "node:path";

export const publicAssetExists = (publicPath: string): boolean => {
  const relativePath = publicPath.replace(/^\/+/, "");
  const publicDirectory = path.resolve(process.cwd(), "public");
  const resolvedPath = path.resolve(publicDirectory, relativePath);

  if (!resolvedPath.startsWith(publicDirectory)) {
    return false;
  }

  return existsSync(resolvedPath);
};
