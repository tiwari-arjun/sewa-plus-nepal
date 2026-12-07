import { notFound } from 'next/navigation';
import SeoPageView from '../_seo/SeoPageView';
import { SITE, getAllSlugs, getPage } from '../_seo/data';
import { getSiteUrl } from '../_seo/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  const url = `${getSiteUrl()}/${page.slug}`;
  return {
    metadataBase: new URL(getSiteUrl()),
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      type: 'website',
      siteName: SITE.shortName,
      title: page.title,
      description: page.description,
      url,
      locale: 'en_US',
      images: [{ url: '/logo.jpg', alt: 'Sewa Plus Nepal logo' }],
    },
    twitter: {
      card: 'summary',
      title: page.title,
      description: page.description,
      images: ['/logo.jpg'],
    },
  };
}

function jsonLd(page) {
  const base = getSiteUrl();
  const url = `${base}/${page.slug}`;
  const orgId = `${base}/#organization`;
  const pokhara = page.cityKey === 'pokhara';

  const org = {
    '@context': 'https://schema.org',
    '@type': pokhara ? ['Organization', 'LocalBusiness'] : 'Organization',
    '@id': orgId,
    name: SITE.name,
    url: `${base}/`,
    logo: `${base}/logo.jpg`,
    image: `${base}/logo.jpg`,
    email: SITE.email,
    telephone: SITE.phones.map((p) => p.e164),
    sameAs: SITE.sameAs,
  };
  if (pokhara) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.country,
    };
    org.geo = { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng };
  }

  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: page.serviceName, item: url },
    ],
  };
  // Make the breadcrumb match the visible one (Home > Service in City)
  crumbs.itemListElement[1].name = `${page.serviceName} in ${page.cityName}`;

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const out = [org, crumbs, faq];

  // All seven services are provided (confirmed by the business): Pokhara directly,
  // Kathmandu on request.
  {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${page.serviceName} in ${page.cityName}`,
      serviceType: page.serviceName,
      description: page.description,
      url,
      provider: { '@id': orgId },
      areaServed: { '@type': 'City', name: page.cityName },
    });
  }
  return out;
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  const data = jsonLd(page);
  return (
    <>
      {data.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }}
        />
      ))}
      <SeoPageView page={page} />
    </>
  );
}
