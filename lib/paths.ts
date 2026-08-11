const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const basePath = configuredBasePath === "/" ? "" : configuredBasePath.replace(/\/$/, "");

export function assetPath(path: string) {
  if (/^(?:https?:)?\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
