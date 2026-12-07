// Canonical site URL used for canonical URLs, Open Graph, sitemap, robots and JSON-LD.
// Always the non-www domain below unless NEXT_PUBLIC_SITE_URL overrides it (e.g. a preview deployment).
const CANONICAL_DOMAIN = 'https://sewaplusnepal.com.np';

export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  return (raw && raw.trim() ? raw.trim() : CANONICAL_DOMAIN).replace(/\/+$/, '');
}
