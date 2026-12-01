// These pages are shared with people outside the site and must not carry the
// personal header or footer.
export const HIDDEN_CHROME_PREFIXES = ['/rpn', '/psw', '/scramble'] as const;

// Every route here is URL-only: no nav, footer, or sitemap link may point at
// it. This list is documentation and a grep target, never rendered.
export const UNLISTED_ROUTES = [
  '/learn',
  '/glassnudge',
  '/rpn',
  '/psw',
  '/scramble',
  '/uses',
  '/colophon',
] as const;

export function hidesChrome(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return HIDDEN_CHROME_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
