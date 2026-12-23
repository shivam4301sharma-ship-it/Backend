import Parity from '@/components/Parity';
import { List } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

export const metadata = meta('compatibility', 'What works on Android and iPhone', `A full, honest list of which ${c.name} features work on a child’s Android phone and iPhone.`);
export default function Page() {
  return (
    <Shell>
      <Parity />
      <section className="mint"><div className="wrap split">
        <div><h2>Why the iPhone list is shorter</h2><p>Apple keeps apps apart from each other. That protects everyone’s privacy, and it means no parental control app can read messages inside WhatsApp, Instagram or Snapchat on an iPhone. We use Apple’s own Screen Time and Communication Safety tools instead.</p></div>
        <div><h2>Good to know</h2><List className="plain" items={['Voice notes and text inside images are not checked on either system.', 'Phones that have been rooted or jailbroken get weaker protection, and you’ll be told.', 'Android phones without Google Play Services use a more basic location method.', 'Windows, Mac and Chromebook apps are planned after launch.']} /></div>
      </div></section>
    </Shell>
  );
}
