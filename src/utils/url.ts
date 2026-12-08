/**
 * Prefix an absolute app path (e.g. "/module/module-01/" or "/images/module-01/cover.jpg")
 * with Astro's configured BASE_URL so links & images work identically at "/" locally
 * and at "/<repo-name>/" on GitHub Pages.
 */
export function withBase(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path) || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}
