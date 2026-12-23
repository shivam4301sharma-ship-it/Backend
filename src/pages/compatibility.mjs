import { head } from '../parts.mjs';
import { groups, status } from '../data.mjs';
const cell = (s, label) => `<td data-l="${label}"><span class="st ${status[s][1]}">${status[s][0]}</span></td>`;
export default (c) => ({
  title: 'What works on Android and iPhone', desc: `A full, honest list of which ${c.name} features work on a child’s Android phone and iPhone.`,
  body: `${head('What works on Android and iPhone', 'What matters is your child’s phone. You can use either kind yourself.', `<div class="seg" role="group" aria-label="Show"><button type="button" data-filter="all" aria-pressed="true">Everything</button><button type="button" data-filter="diff" aria-pressed="false">Only the differences</button></div>`)}
<section><div class="wrap">
<table class="parity"><thead><tr><th scope="col">Feature</th><th scope="col">Android 9+</th><th scope="col">iPhone, iOS 16+</th></tr></thead>
${groups.map((g) => `<tbody><tr class="gr"><th colspan="3" scope="colgroup">${g.title}</th></tr>${g.items.map((x) => `<tr data-diff="${x.android !== x.ios}"><th scope="row">${x.name}${x.when === 'later' ? ' <span class="soon">After launch</span>' : ''}${x.note ? `<small>${x.note}</small>` : ''}</th>${cell(x.android, 'Android')}${cell(x.ios, 'iPhone')}</tr>`).join('')}</tbody>`).join('')}
</table>
<p class="note">Planned for launch unless marked. Details can change if Apple or Google change their rules, and we’ll update this page when they do.</p></div></section>
<section class="mint"><div class="wrap split"><div><h2>Why the iPhone list is shorter</h2><p>Apple keeps apps apart from each other. That protects everyone’s privacy, and it means no parental control app can read messages inside WhatsApp, Instagram or Snapchat on an iPhone. We use Apple’s own Screen Time and Communication Safety tools instead.</p></div><div><h2>Good to know</h2><ul class="plain"><li>Voice notes and text inside images are not checked on either system.</li><li>Phones that have been rooted or jailbroken get weaker protection, and you’ll be told.</li><li>Android phones without Google Play Services use a more basic location method.</li><li>Windows, Mac and Chromebook apps are planned after launch, on Family Plus.</li></ul></div></div></section>` });
