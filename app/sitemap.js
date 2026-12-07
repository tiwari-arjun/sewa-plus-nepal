import { getAllSlugs } from './_seo/data';
import { getSiteUrl } from './_seo/site';

export default function sitemap() {
  const base = getSiteUrl();
  return [
    { url: `${base}/` },
    ...getAllSlugs().map((slug) => ({ url: `${base}/${slug}` })),
  ];
}
