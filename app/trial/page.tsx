import Link from 'next/link';
import { ShieldKid } from '@/components/Cartoons';
import { Compat, Faq, PageHead } from '@/components/Parts';
import Shell from '@/components/Shell';
import { groups } from '@/lib/data';
import { meta } from '@/lib/meta';
import c from '@/site.config';

export const metadata = meta('trial', '3 months free', `Try every ${c.name} feature free for 3 months, for all your children and their devices.`);
export default function Page() {
  return (
    <Shell>
      <PageHead title="Try everything free for 3 months" extra={<p><a className="btn sun" href="#join">Get 3 months free</a></p>}>Every feature, for all your children and all their devices. Your 3 months start when you set up the app, not when you join the waitlist.</PageHead>
      <section><div className="wrap"><h2>How your 3 months go</h2><ol className="steps three">
        <li><h3>Day 1: set up together</h3><p>Add your child, pick their age and connect their phone. It should take about 10 minutes.</p></li>
        <li><h3>First weeks: find what fits</h3><p>Loosen or tighten the rules, answer requests, and tell us which alerts aren’t useful.</p></li>
        <li><h3>Month 3: you decide</h3><p>We’ll remind you before the trial ends and show you what it costs to carry on.</p></li></ol></div></section>
      <section className="sunband"><div className="wrap split trialart"><div><h2>Nothing held back</h2><ul className="yes">{groups.map((g) => <li key={g.id}><Link href={`/features#${g.id}`}>{g.title}</Link></li>)}</ul></div><ShieldKid id="t" /></div></section>
      <section><div className="wrap split"><div><h2>Questions about the trial</h2></div><Faq items={[
        ['When can I start?', 'When the app is released. Join the waitlist and we’ll email you.'],
        ['How many children can I add?', 'All of them, with all their phones and tablets.'],
        ['Do both parents need their own trial?', 'No. One trial covers the family, even if one of you uses iPhone and the other Android.'],
        ['Does everything work on my child’s phone?', <>Some features work only on Android. <Compat>Check the full list</Compat> before you start.</>],
        ['What happens if I don’t carry on?', 'Monitoring stops, and both you and your child are told. You can ask for your data to be deleted.'],
      ]} /></div></section>
    </Shell>
  );
}
