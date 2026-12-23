/**
 * Base path configured in next.config.mjs via NEXT_PUBLIC_BASE_PATH.
 * Empty string when deployed at domain root, or "/subfolder" when deployed under a subfolder.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a root-relative asset/route path with the configured basePath. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!basePath || path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}
