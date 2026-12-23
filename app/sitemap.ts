import type { MetadataRoute } from 'next';
import c from '@/site.config';

export const dynamic = 'force-static';
// Privacy and terms stay out while they are drafts
const pages = ['', 'features', 'compatibility', 'trial', 'privacy-promise', 'kids', 'support', 'contact'];
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `${c.siteUrl}/${p}` }));
}
