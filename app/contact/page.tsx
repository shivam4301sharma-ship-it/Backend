import Link from 'next/link';
import { PageHead, Mail, Tel, initials } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

export const metadata = meta('contact', 'Contact and team', `Call or email ${c.name}, and meet the people building it.`);
export default function Page() {
  return (
    <Shell>
      <PageHead title="Talk to the people building it">Questions about {c.name}, or an idea for it? Call or write to us.</PageHead>
      <section><div className="wrap split">
        <div><h2>Contact support</h2><p>The app is still in development, so we can answer questions about it but can’t set it up on a phone yet.</p><p>Looking for a quick answer? See the <Link href="/support">common questions</Link>.</p></div>
        <dl className="reach">
          {c.supportEmail && <div><dt>Email</dt><dd><Mail to={c.supportEmail} /></dd></div>}
          {c.supportPhone && <div><dt>Phone</dt><dd><Tel n={c.supportPhone} /></dd></div>}
        </dl></div></section>
      <section className="mint" id="team"><div className="wrap"><h2>Our team</h2><p className="lead">We’re the group building {c.name}.</p>
        <ul className="team">{c.team.map((m) => (
          <li key={m.name}><span className="ava" aria-hidden="true">{initials(m.name)}</span><div><h3>{m.name}</h3>
            {m.role && <p>{m.role}</p>}{m.phone && <p><Tel n={m.phone} /></p>}{m.email && <p><Mail to={m.email} /></p>}</div></li>))}
        </ul></div></section>
    </Shell>
  );
}
