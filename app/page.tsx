import Link from 'next/link';
import AgeTabs from '@/components/AgeTabs';
import AskDemo from '@/components/AskDemo';
import DayDemo from '@/components/DayDemo';
import Guard from '@/components/Guard';
import Hero from '@/components/Hero';
import { Faq, List, initials } from '@/components/Parts';
import Shell from '@/components/Shell';
import { meta } from '@/lib/meta';
import c from '@/site.config';

const works: [string, boolean, boolean][] = [
  ['Limits, schedules, app approval', true, true], ['Web filter in every browser', true, true], ['Live location and zones', true, true],
  ['Limit or block AI apps', true, true], ['Safety check on messages in apps', true, false], ['Safety check on AI chats', true, false],
];
const Mark = ({ ok }: { ok: boolean }) => <td><span className={`st ${ok ? 'ok' : 'none'}`}>{ok ? 'Works' : 'No'}</span></td>;

export const metadata = meta('', 'parental controls your child can see', 'A parental control app for Android and iPhone. Set limits, see where your child is, and hear about real risks without reading every message.');
export default function Page() {
  return (
    <Shell>
      <Hero>
        <h1>Know they’re safe without reading every message</h1>
        <p className="lead">{c.name} limits risky apps, shows where your child is and tells you when something looks wrong. Your child can always see what you see.</p>
        <p className="actions"><a className="btn" href="#join">Get 3 months free</a><a className="btn ghost" href="#demo">Try the demo</a></p>
        <p className="note">Join the waitlist now. Coming to Android 9+ and iOS 16+.</p>
      </Hero>

      <section className="guard" id="guard"><div className="wrap">
        <h2>What happens when something risky shows up</h2>
        <p className="lead">Pick a situation and watch what your child’s phone does, and what reaches you.</p>
        <Guard />
        <p className="note">Examples. No app can catch everything, so talking with your child still matters most.</p>
      </div></section>

      <DayDemo />

      <section className="deep" id="try"><div className="wrap">
        <h2>“Can I have 30 more minutes?”</h2>
        <p className="lead">When time runs out, your child can ask, and you answer with one tap. Try both sides.</p>
        <AskDemo />
      </div></section>

      <section><div className="wrap split">
        <div><h2>Fewer alerts, and help with the ones that matter</h2>
          <p className="lead">Alerts come in three levels, so a homework essay about war doesn’t buzz you at dinner.</p>
          <dl className="tiers">
            <div><dt><em className="tier urg">Urgent</em> Right away</dt><dd>Signs of self-harm, grooming or exploitation, or protection being removed.</dd></div>
            <div><dt><em className="tier rev">Review</em> Once a day</dt><dd>Bullying, sexual content, drugs or violence.</dd></div>
            <div><dt><em className="tier inf">Info</em> Once a week</dt><dd>New apps, new contacts and screen time trends.</dd></div>
          </dl>
          <p>If an alert is nothing to worry about, say so, and similar ones are held back for that child.</p></div>
        <figure className="alertcard"><div className="row"><em className="tier urg">Urgent</em><small>Aarav · Roblox chat on Android</small></div>
          <h3>An unknown player asked Aarav to move to Snapchat and keep it secret</h3>
          <div className="chat"><p><b>sky_runner22</b> gg that was fun</p><p className="hit"><b>sky_runner22</b> add me on snap, dont tell ur parents ok</p><p><b>Aarav</b> whats ur snap</p></div>
          <p><b>Why you’re seeing this.</b> Asking to move to a private app and asking for secrecy together are a common grooming pattern.</p>
          <div className="guide"><b>How to talk about it</b><p>Start with curiosity: “Who’s sky_runner? How do you know them?” Try not to take the game away straight away, so he keeps telling you things.</p></div>
          <figcaption>Example alert. Message checks work on Android only.</figcaption></figure>
      </div></section>

      <section className="sunband"><div className="wrap">
        <h2>Your child knows exactly what you can see</h2>
        <p className="lead">There is no hidden mode. The app explains itself in plain words, and this page is always two taps away on your child’s phone.</p>
        <div className="see">
          <div><h3>You can see</h3><List className="yes" items={['How long each app is used', 'Where the phone is, kept for 7 days', 'A short piece of a message, only if it looks unsafe', 'If protection is turned off or a VPN is used']} /></div>
          <div><h3>You can never see</h3><List className="nope" items={['Full chats', 'Photos or passwords', 'Their screen, camera or microphone', 'A log of everything they type']} /></div></div>
        <p><Link className="more" href="/privacy-promise">How we protect your child’s data</Link></p>
      </div></section>

      <section><div className="wrap">
        <h2>Built for the places kids spend time now</h2>
        <div className="places">
          <article><h3>AI chatbots</h3><p>Allow, limit or block each one. On Android, chats are checked on the phone for self-harm, sexual role-play and unhealthy dependence.</p><Link className="more" href="/features#ai">AI safety</Link></article>
          <article><h3>Games</h3><p>A limit for each game, alerts for spending, and checklists for the safety settings in Roblox, Fortnite and Minecraft.</p><Link className="more" href="/features#games">Game safety</Link></article>
          <article><h3>Workarounds</h3><p>VPNs, clock changes, uninstalls and web versions of blocked apps are spotted, and you’re told in plain words.</p><Link className="more" href="/features#bypass">Tamper shield</Link></article>
          <article><h3>The way home</h3><p>See everyone on one map and get a message when they reach school, or when they haven’t arrived on time.</p><Link className="more" href="/features#location">Location</Link></article>
        </div>
      </div></section>

      <section className="mint"><div className="wrap">
        <h2>Rules that grow up with them</h2>
        <p className="lead">Pick an age and everything is set in one tap. Then change whatever doesn’t suit your family.</p>
        <AgeTabs />
        <p className="note">Starting points, still being reviewed and may change before launch. At 18, monitoring ends by itself.</p>
      </div></section>

      <section><div className="wrap split">
        <div><h2>We’ll tell you what doesn’t work on iPhone</h2><p className="lead">Apple doesn’t let any app read messages inside other apps. We’d rather you knew that before you choose.</p><p><Link className="btn" href="/compatibility">See the full list</Link></p></div>
        <table className="mini"><thead><tr><th scope="col">On your child’s phone</th><th scope="col">Android</th><th scope="col">iPhone</th></tr></thead>
          <tbody>{works.map(([name, android, iphone]) => <tr key={name}><th scope="row">{name}</th><Mark ok={android} /><Mark ok={iphone} /></tr>)}</tbody></table>
      </div></section>

      <section className="mint"><div className="wrap">
        <h2>Set up together in about 10 minutes</h2>
        <ol className="steps"><li><h3>Add your child</h3><p>A first name or nickname, their birth month and an age setting.</p></li><li><h3>Scan the code</h3><p>Install the child app on their phone, then scan its code with yours.</p></li><li><h3>Read it together</h3><p>Your child sees what will be monitored before anything is switched on.</p></li><li><h3>Tick off permissions</h3><p>A live checklist on both phones shows what is protected and what isn’t.</p></li></ol>
      </div></section>

      <section><div className="wrap split">
        <div><h2>Free for your first 3 months</h2><p className="lead">Every feature, for all your children and all their devices. Take your time and see if it suits your family.</p><p><Link className="btn" href="/trial">How the trial works</Link></p></div>
        <Faq items={[
          ['Can my child just delete the app?', 'We make that hard on both Android and iPhone, using the locks each system provides. If the app is removed or loses a permission, the tamper shield alerts you. No app can catch every workaround.'],
          ['Can I install it secretly?', 'No. The child app is always visible and explains what it does. We won’t build a hidden mode.'],
          ['Will it drain the battery?', 'Our target is under 5% of the battery a day, and we’ll test against that before launch.'],
          ['Does someone at your company read my child’s messages?', 'No. Messages are checked on the phone itself. Alerts are encrypted so that only parents’ devices can open them.'],
          ['Can both parents use it?', 'Yes. Each parent has their own sign-in, and you both see changes the other makes.'],
        ]} />
      </div></section>

      <section className="mint"><div className="wrap split">
        <div><h2>Who’s building {c.name}</h2><p className="lead">We’re a small group, and you can call or email us directly.</p><p><Link className="btn" href="/contact">Contact the team</Link></p></div>
        <ul className="team names">{c.team.map((m) => <li key={m.name}><span className="ava" aria-hidden="true">{initials(m.name)}</span><h3>{m.name}</h3></li>)}</ul>
      </div></section>
    </Shell>
  );
}
