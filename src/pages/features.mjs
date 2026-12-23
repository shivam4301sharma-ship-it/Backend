import { head } from '../parts.mjs';
import { groups, planName, status } from '../data.mjs';
export default (c) => ({
  title: 'Features', desc: `Everything ${c.name} does for screen time, web, AI chatbots, messages, games and location, and which phones it works on.`,
  body: `${head('Everything it does, and where it works', 'Each feature shows whether it works on your child’s Android phone or iPhone, and which plan it’s in.')}
<nav class="jump" aria-label="Feature groups"><div class="wrap">${groups.map((g) => `<a href="#${g.id}">${g.title}</a>`).join('')}</div></nav>
${groups.map((g, i) => `<section id="${g.id}"${i % 2 ? ' class="mint"' : ''}><div class="wrap fgroup"><div><h2>${g.title}</h2><p>${g.intro}</p></div><ul>${g.items.filter((x) => x.plan).map((x) => `<li><h3>${x.name}${x.when === 'later' ? ' <span class="soon">After launch</span>' : ''}</h3><p>${x.text}${x.note ? ` ${x.note}` : ''}</p><p class="meta"><span>Android: ${status[x.android][0].toLowerCase()}</span><span>iPhone: ${status[x.ios][0].toLowerCase()}</span><span>${planName[x.plan]}${x.plan === 'plus' ? '' : x.plan === 'free' ? ' and up' : ' and Family Plus'}</span></p></li>`).join('')}</ul></div></section>`).join('')}` });
