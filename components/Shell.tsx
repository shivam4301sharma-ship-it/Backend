import Link from 'next/link';
import type { ReactNode } from 'react';
import c from '@/site.config';
import Header from './Header';
import { Mail, Tel } from './Parts';
import Waitlist from './Waitlist';

/** Header, waitlist and footer around a page. `join={false}` leaves the waitlist out. */
export default function Shell({ children, join = true }: { children: ReactNode; join?: boolean }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header joinHref={join ? '#join' : '/#join'} />
      <main id="main">{children}</main>
      {join && <Waitlist />}
      <footer>
        <div className="wrap foot">
          <div><Link className="brand" href="/"><img src="/favicon.svg" alt="" width="32" height="32" />{c.name}</Link>
            <p>Parental controls your child can see and understand. In development for Android and iPhone.</p>
            {c.supportEmail && <p><Mail to={c.supportEmail} /></p>}{c.supportPhone && <p><Tel n={c.supportPhone} /></p>}</div>
          <nav aria-label="Product"><b>Product</b><Link href="/features">Features</Link><Link href="/compatibility">Android and iPhone</Link><Link href="/trial">Free trial</Link></nav>
          <nav aria-label="Trust"><b>Trust</b><Link href="/privacy-promise">Privacy promise</Link><Link href="/kids">For kids and teens</Link><Link href="/support">Support</Link><Link href="/contact">Contact and team</Link></nav>
          <nav aria-label="Legal"><b>Legal</b><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms</Link><Link href="/support#misuse">Report misuse</Link></nav>
        </div>
        <p className="wrap fine">No app can detect every risk or guarantee a child’s safety. If someone is in immediate danger, call your local emergency number.</p>
      </footer>
    </>
  );
}
