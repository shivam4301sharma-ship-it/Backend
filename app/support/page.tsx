import { Compat, Faq, Mail, PageHead, Tel } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

export const metadata = meta('support', 'Support', `Help with ${c.name}, how to contact us and how to report misuse.`);
export default function Page() {
  return (
    <Shell>
      <PageHead title="How can we help?">{c.supportEmail
        ? <>Write to <Mail to={c.supportEmail} />{c.supportPhone && <> or call <Tel n={c.supportPhone} /></>}.</>
        : 'The app isn’t out yet. Our support address will be on this page before the first families join.'}</PageHead>
      <section><div className="wrap split"><div><h2>Common questions</h2><p>More help will be inside the app, next to the thing you’re doing.</p></div><Faq items={[
        ['Which phones will it work on?', <>Your child’s phone needs Android 9 or later, or iOS 16 or later. The same goes for yours. <Compat>See what works on each</Compat>.</>],
        ['My camera won’t scan the code. Can I still connect?', 'Yes. Type in the 6-digit code shown under the QR code on your child’s phone.'],
        ['What if my child’s phone is offline?', 'The rules keep working. You’ll see when the phone was last online, and changes arrive when it reconnects.'],
        ['My child has a phone and a tablet. Do they get double time?', 'No. Limits are shared across all of one child’s devices.'],
        ['A useful website is blocked. What can I do?', 'Allow it from your child’s request, or add it to their allow list. You can also report it so we can fix the category.'],
        ['We’re travelling. What happens to bedtime?', 'You choose whether schedules follow local time or stay on home time.'],
        ['How do I delete my account?', 'In the parent app, under Settings. You have 14 days to change your mind before anything is deleted.'],
        ['Is there a website where I can manage my children’s phones?', 'No. Everything is done in the parent app.'],
      ]} /></div></section>
      <section className="mint" id="misuse"><div className="wrap split">
        <div><h2>Report misuse</h2><p>{c.name} is only for parents and guardians of children under 18. Using it on another adult is not allowed, and we can suspend accounts that do.</p></div>
        <div><p>The app is always visible, so you can check for it in the phone’s app list. If you think someone has put it on your phone to control you, removing it may alert them. If that could put you at risk, speak to a domestic abuse organisation from a different device first.</p>
          {c.supportEmail && <p><a className="btn" href={`mailto:${c.supportEmail}?subject=Misuse%20report`}>Send a report</a></p>}</div></div></section>
    </Shell>
  );
}
