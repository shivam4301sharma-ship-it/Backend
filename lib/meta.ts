import type { Metadata } from 'next';
import c from '@/site.config';

/** Title, description, canonical link and social tags for one page. */
export const meta = (slug: string, title: string, description: string, noindex = false): Metadata => ({
  title: slug ? `${title} | ${c.name}` : `${c.name}: ${title}`,
  description,
  alternates: { canonical: `${c.siteUrl}/${slug}` },
  openGraph: { title, description, type: 'website' },
  ...(noindex && { robots: { index: false } }),
});
