import Link from 'next/link';
import type { ReactNode } from 'react';

export const PageHead = ({ title, children, extra }: { title: string; children: ReactNode; extra?: ReactNode }) => (
  <section className="pagehead"><div className="wrap"><h1>{title}</h1><p className="lead">{children}</p>{extra}</div></section>
);

export const Phone = ({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) => (
  <div className={`phone ${className}`} role="group" aria-label={label}><div className="screen">{children}</div></div>
);

export const Faq = ({ items }: { items: [string, ReactNode][] }) => (
  <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
);

export const Tel = ({ n }: { n: string }) => <a href={`tel:${n.replace(/[^+\d]/g, '')}`}>{n}</a>;
export const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>;
export const Compat = ({ children }: { children: ReactNode }) => <Link href="/compatibility">{children}</Link>;
export const List = ({ items, className }: { items: string[]; className: string }) => <ul className={className}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
export const initials = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
