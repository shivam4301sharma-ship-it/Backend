import Link from 'next/link';
import { Compat, List, PageHead } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

const kept = [
  ['Messages, AI chats and browsing', 'Never stored by us', 'Any working copy stays on the child’s phone for 24 hours at most'],
  ['Location history', '7 days', 'Then deleted automatically'],
  ['Alert snippets', '30 days', 'Unless you save one'],
  ['Screen time figures', '13 months', 'Then combined into totals'],
];

export const metadata = meta('privacy-promise', 'Our privacy promise', `How ${c.name} checks for risk on your child’s phone, what leaves it, how long it is kept, and what we will never build.`);
export default function Page() {
  return (
    <Shell>
      <PageHead title="Your child’s messages stay on your child’s phone">The checking happens on the device. Only an alert leaves it, and only a parent can open it.</PageHead>
      <section><div className="wrap"><h2>What happens to a message</h2>
        <ol className="flow">
          <li><h3>On the phone</h3><p>The app checks the text on your child’s device. If nothing looks wrong, nothing is sent.</p></li>
          <li><h3>Locked before it leaves</h3><p>If something looks unsafe, a short alert is encrypted on the phone: the flagged message and up to two on each side.</p></li>
          <li><h3>Passing through</h3><p>Our servers deliver the alert but can’t read it. No one on our team can open it.</p></li>
          <li><h3>On your phone</h3><p>You see the snippet, why it was flagged and how to talk about it.</p></li></ol>
        <p className="note">Message checks work on Android. <Compat>See what works on iPhone</Compat>.</p></div></section>
      <section className="mint"><div className="wrap"><h2>How long things are kept</h2><dl className="keep">{kept.map(([a, b, d]) => <div key={a}><dt>{a}</dt><dd><strong>{b}</strong><span>{d}</span></dd></div>)}</dl></div></section>
      <section className="deep"><div className="wrap split"><div><h2>What we will never build</h2><p className="lead">These aren’t settings you can turn on. They won’t exist in any version.</p></div>
        <List className="nope big" items={['A hidden mode', 'Recording what your child types', 'Recording their screen', 'Secret camera or microphone access', 'A download of full conversations', 'Ads or ad tracking in the child app']} /></div></section>
      <section><div className="wrap places">
        <article><h3>Parents are accountable too</h3><p>Every change a parent makes is logged, and the other parent can see it. Sign-in needs a passkey or a second step.</p></article>
        <article><h3>Only for children</h3><p>Profiles must be for someone under 18. If you think the app is being used to control an adult, <Link href="/support#misuse">read what to do</Link>.</p></article>
        <article><h3>It ends at 18</h3><p>Monitoring stops on their 18th birthday. They choose whether to keep or delete their data, and your access ends.</p></article>
        <article><h3>Checked by others</h3><p>We plan an independent security audit before launch and every year after, with a public transparency report.</p></article></div></section>
    </Shell>
  );
}
