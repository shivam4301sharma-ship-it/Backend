'use client';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import c from '@/site.config';

export default function Waitlist() {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!c.waitlistEndpoint) return setStatus('The waitlist isn’t open yet, so your email was not saved. Please check back soon.');
    setBusy(true);
    setStatus('Sending…');
    try {
      const res = await fetch(c.waitlistEndpoint, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('You’re on the list. We’ll email you when it’s ready to try.');
    } catch {
      setStatus('That didn’t go through. Please try again in a moment.');
    }
    setBusy(false);
  }

  return (
    <section className="join" id="join"><div className="wrap split">
      <div><h2>Be one of the first families</h2><p className="lead">We’re still building {c.name}. Leave your email and we’ll tell you when you can start your 3 months free.</p>
        {(c.appStoreUrl || c.playStoreUrl) && <p className="stores">
          {c.appStoreUrl && <a className="btn light" href={c.appStoreUrl}>Get it on the App Store</a>}
          {c.playStoreUrl && <a className="btn light" href={c.playStoreUrl}>Get it on Google Play</a>}</p>}</div>
      <form onSubmit={submit}>
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <fieldset><legend>Your child’s phone</legend><div className="chips">
          {['Android', 'iPhone', 'No phone yet'].map((t, i) => <label key={t}><input type="radio" name="phone" value={t} defaultChecked={!i} /><span>{t}</span></label>)}
        </div></fieldset>
        <button className="btn sun" disabled={busy}>Join the waitlist</button>
        <p className="note">For parents and guardians aged 18 or over. We’ll only email you about {c.name}. See the <Link href="/privacy">privacy policy</Link>.</p>
        <p className="formstatus" role="status">{status}</p>
      </form>
    </div></section>
  );
}
