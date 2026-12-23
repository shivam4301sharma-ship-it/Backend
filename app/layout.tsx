import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import c from '@/site.config';
import './globals.css';

const figtree = localFont({ src: './fonts/figtree.woff2', weight: '400 800', display: 'swap', variable: '--figtree' });

export const metadata: Metadata = { metadataBase: new URL(c.siteUrl), icons: '/favicon.svg' };
export const viewport: Viewport = { themeColor: '#e4f3ee' };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className={figtree.variable} data-scroll-behavior="smooth"><body>{children}</body></html>;
}
