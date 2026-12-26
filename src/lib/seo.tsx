import type { Metadata } from 'next';

export const SEO = {
  name: 'Zindex Technologies',
  brand: 'Zindex',
  category: 'Software Development',
  email: 'zindextechnologies@gmail.com',
  description: 'Zindex Technologies provides custom software development, college ERP solutions, mobile applications and modern websites for businesses and educational institutions in Kerala, India.',
  logo: '/assets/aistudio/zindexlogo_transparent.png',
  image: '/og-image.png',
  socialProfiles: [] as string[],
};

// The repository contains an unverified hardcoded hostname. Only a configured
// production URL is used for absolute canonicals, schema and sitemap entries.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL || 'https://www.zindextechnologies.bond';
function validatedUrl(value: string | undefined): URL | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !url.hostname || url.username || url.password) return null;
    return new URL(url.origin);
  } catch {
    return null;
  }
}
export const siteUrl = validatedUrl(configuredUrl);
export const indexable = Boolean(siteUrl) && process.env.VERCEL_ENV !== 'preview';
export const absoluteUrl = (path: string) => siteUrl ? new URL(path, siteUrl).toString() : path;

export function pageMetadata(path: string, title: string, description: string, includeInSearch = true): Metadata {
  const canIndex = indexable && includeInSearch;
  return {
    title: { absolute: title },
    description,
    alternates: siteUrl && canIndex ? { canonical: absoluteUrl(path) } : undefined,
    robots: { index: canIndex, follow: canIndex },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: SEO.name,
      url: siteUrl ? absoluteUrl(path) : undefined,
      images: siteUrl ? [{ url: absoluteUrl(SEO.image), width: 1200, height: 630, alt: SEO.name }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: siteUrl ? [absoluteUrl(SEO.image)] : undefined,
    },
  };
}

export function pageSchema(path: string, title: string, description: string, extra?: Record<string, unknown>) {
  if (!siteUrl || !indexable) return null;
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { '@id': `${siteUrl.origin}/#website` },
    about: { '@id': `${siteUrl.origin}/#organization` },
    ...extra,
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> | null }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
