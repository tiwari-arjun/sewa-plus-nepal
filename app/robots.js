import { getSiteUrl } from './_seo/site';

export default function robots() {
  const base = getSiteUrl();
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${base}/sitemap.xml`,
  };
}
