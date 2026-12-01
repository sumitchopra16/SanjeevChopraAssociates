import type { MetadataRoute } from 'next';
import { absoluteUrl, noIndex } from '../lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  return noIndex ? [] : [{ url: absoluteUrl('/') }];
}
