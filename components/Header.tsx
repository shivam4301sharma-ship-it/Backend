'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import c from '@/site.config';

const nav = [['/features', 'Features'], ['/compatibility', 'Android and iPhone'], ['/privacy-promise', 'Privacy'], ['/kids', 'For kids'], ['/trial', 'Free trial'], ['/contact', 'Contact']];

export default function Header({ joinHref }: { joinHref: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/"><img src="/favicon.svg" alt="" width="32" height="32" />{c.name}</Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
        <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
          {nav.map(([href, text]) => <Link key={href} href={href} onClick={close} aria-current={path === href ? 'page' : undefined}>{text}</Link>)}
          <Link className="btn small" href={joinHref} onClick={close}>Get 3 months free</Link>
        </nav>
      </div>
    </header>
  );
}
