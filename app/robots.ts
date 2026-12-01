import type { MetadataRoute } from 'next';
import { absoluteUrl, noIndex } from '../lib/site';
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/'] }, ...(noIndex ? {} : { sitemap: absoluteUrl('/sitemap.xml') }) };
}
