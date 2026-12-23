import { Compat, PageHead } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

export const metadata = meta('terms', 'Terms of use', `Terms of use for ${c.name}.`, true);
export default function Page() {
  return (
    <Shell join={false}>
      <PageHead title="Terms of use">Draft for legal review. Not yet in force.</PageHead>
      <section><div className="wrap prose">
        <p className="draft"><b>This is a draft.</b> A lawyer needs to review it, and add the company details, liability terms and governing law, before the site goes live.</p>
        <h2>Who can use it</h2><p>You must be 18 or over and the parent or legal guardian of the child whose phone you connect, or have been invited by one. The child must be under 18.</p>
        <h2>What you may not do</h2><p>You may not use {c.name} to monitor another adult, hide it from your child, or connect a phone you have no right to manage. We may suspend an account that breaks these rules.</p>
        <h2>What it can’t do</h2><p>No parental control app can detect every risk or prevent every harm. {c.name} doesn’t contact emergency services for you. In an emergency, call your local emergency number.</p>
        <h2>Differences between phones</h2><p>Some features work only on Android or only in part on iPhone. The <Compat>compatibility page</Compat> lists them.</p>
        <h2>Free trial and subscriptions</h2><p>New families can use every feature free for 3 months from the day they set up the app. To carry on after that, you’ll need a subscription bought through the App Store or Google Play, which handle payment, renewal and refunds. Details of how the trial ends are to be added.</p>
        <h2>When a child turns 18</h2><p>Monitoring ends automatically, parents lose access to that child’s data, and the young adult can download or delete it.</p>
        <h2>Company and governing law</h2><p>{c.company || 'Company name and address: to be added'}. Governing law: to be added.</p>
      </div></section>
    </Shell>
  );
}
