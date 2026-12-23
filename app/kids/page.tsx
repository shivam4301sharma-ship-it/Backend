import { Faq, List, PageHead } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

export const metadata = meta('kids', 'For kids and teens', `What ${c.name} does on your phone, what your parents can and can’t see, and how to ask for more time.`);
export default function Page() {
  return (
    <Shell join={false}>
      <PageHead title="If this app is on your phone, read this">It’s your phone, so you should know what’s going on. No secrets.</PageHead>
      <section className="sunband"><div className="wrap"><div className="see">
        <div><h2>Your parents can see</h2><List className="yes" items={['How long you use each app', 'Where your phone is, for the last 7 days', 'A short bit of a message, only if it looks unsafe, like bullying or a stranger asking to meet', 'If protection gets turned off']} /></div>
        <div><h2>They can’t see</h2><List className="nope" items={['Your full chats', 'Your photos', 'Your passwords', 'Your screen, camera or microphone']} /></div></div></div></section>
      <section><div className="wrap"><h2>Things you can do</h2><div className="places">
        <article><h3>Ask for more time</h3><p>Pick how long and say why. Your parents get it straight away and can answer with one tap.</p></article>
        <article><h3>Ask for a website</h3><p>Filters get it wrong sometimes. If you need a blocked page, tap “Ask for access”.</p></article>
        <article><h3>Check the rules</h3><p>Open About in the app to see the real rules on your phone. If a rule changes, that page changes too.</p></article>
        <article><h3>Say if it’s not fair</h3><p>The app asks you now and then if the rules feel fair. You can say no.</p></article></div></div></section>
      <section className="mint"><div className="wrap split"><div><h2>Questions you might have</h2></div><Faq items={[
        ['Can I still call for help when my time is up?', 'Yes. Emergency calls always work, whatever the rules say.'],
        ['What happens if I use a VPN or change the clock?', 'Your parents are told, and the app tells you that they’ve been told. Changing the clock doesn’t give you more time.'],
        ['Will it always be like this?', 'No. Your parents can loosen the rules as you get older, and it stops completely when you turn 18. Then you choose what happens to your data.'],
        ['Can older teens turn off location?', 'If you’re 16 or 17, your parents can let you pause it for a while. They’ll know when you pause and when it’s back on.'],
      ]} /></div></section>
      <section className="deep"><div className="wrap"><h2>If something is worrying you</h2><p className="lead">Talk to an adult you trust. If home isn’t safe, that could be a teacher, a relative or a helpline. In an emergency, call your local emergency number.</p><p className="help"><a href="https://findahelpline.com">Find a helpline in your country</a></p></div></section>
    </Shell>
  );
}
