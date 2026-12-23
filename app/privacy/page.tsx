import { PageHead } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

const collected = [
  ['Parent account: name, email, sign-in details', 'To run your account', 'Until you delete it'],
  ['Child profile: first name or nickname, birth month and year', 'To suggest age settings and end monitoring at 18', 'Until you delete it'],
  ['App use and screen time', 'To apply limits and show reports', '13 months, then combined into totals'],
  ['Location, battery and network status', 'Map, zones and alerts', '7 days'],
  ['Alert snippets, encrypted so only parents can read them', 'To tell you about a possible risk', '30 days unless saved'],
  ['Record of parent actions', 'So parents can see each other’s changes', '2 years'],
  ['Record of parental consent', 'Required by children’s privacy laws', 'To be confirmed'],
];

export const metadata = meta('privacy', 'Privacy policy', `Privacy policy for ${c.name}.`, true);
export default function Page() {
  return (
    <Shell join={false}>
      <PageHead title="Privacy policy">Draft for legal review. Not yet in force.</PageHead>
      <section><div className="wrap prose">
        <p className="draft"><b>This is a draft.</b> It describes how the app is designed to work. A lawyer needs to review it, and add the company details, legal bases, hosting regions and local rights, before the site goes live.</p>
        <h2>Who we are</h2><p>{c.company || 'Company name and address: to be added'}. In this policy, “we” means the company that runs {c.name}. {c.supportEmail ? `Contact: ${c.supportEmail}.` : 'Contact address: to be added.'}</p>
        <h2>This website</h2><p>The site sets no cookies and uses no analytics or advertising trackers. If you join the waitlist, we use your email address and the type of phone you choose to tell you about {c.name}. You can ask us to delete them at any time.</p>
        <h2>What the app collects</h2>
        <table><thead><tr><th scope="col">Information</th><th scope="col">Why</th><th scope="col">Kept for</th></tr></thead>
          <tbody>{collected.map((r) => <tr key={r[0]}>{r.map((x) => <td key={x}>{x}</td>)}</tr>)}</tbody></table>
        <h2>What stays on the child’s phone</h2><p>Messages, AI chats and web pages are analysed on the child’s device. The original content is not stored on our servers. Any working copy on the device is kept for 24 hours at most.</p>
        <h2>Parental consent</h2><p>A parent or guardian aged 18 or over must give verified consent before a child’s phone can be connected. The child is shown what will be monitored before any permission is requested.</p>
        <h2>Who we share information with</h2><p>We don’t sell children’s information or use it for advertising. Service providers, such as hosting, maps, notifications and app stores, process what they need to provide their part of the service. The full list is to be added.</p>
        <h2>Your choices</h2><p>In the parent app you can download your data or ask for your account to be deleted. After a 14-day cancellation period, data is removed from our main systems within 30 days and from backups within 90 days. Children can also ask about their data and rights.</p>
        <h2>Changes</h2><p>If we make an important change, we’ll ask for your consent again.</p>
      </div></section>
    </Shell>
  );
}
