import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '@/lib/seo';

const publicRoutes = ['/', '/services', '/products', '/contact', '/book-demo'];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return publicRoutes.map((path) => ({ url: absoluteUrl(path) }));
}
