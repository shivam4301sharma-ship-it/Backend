import { PageHead } from '@/components/Parts';
import Shell from '@/components/Shell';
import { groups, status } from '@/lib/data';
import { meta } from '@/lib/meta';
import c from '@/site.config';

export const metadata = meta('features', 'Features', `Everything ${c.name} does for screen time, web, AI chatbots, messages, games and location, and which phones it works on.`);
export default function Page() {
  return (
    <Shell>
      <PageHead title="Everything it does, and where it works">Each feature shows whether it works on your child’s Android phone or iPhone. All of them are included in the 3-month free trial.</PageHead>
      <nav className="jump" aria-label="Feature groups"><div className="wrap">{groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}</div></nav>
      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`fsec${i % 2 ? ' mint' : ''}`}><div className="wrap fgroup"><div><h2>{g.title}</h2><p>{g.intro}</p></div>
          <ul>{g.items.filter((x) => x.android !== 'off').map((x) => (
            <li key={x.name}><h3>{x.name}{x.when === 'later' && <> <span className="soon">After launch</span></>}</h3><p>{x.text}{x.note && ` ${x.note}`}</p>
              <p className="meta"><span>Android: {status[x.android][0].toLowerCase()}</span><span>iPhone: {status[x.ios][0].toLowerCase()}</span></p></li>))}
          </ul></div></section>))}
    </Shell>
  );
}
