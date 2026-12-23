import { head, faq } from '../parts.mjs';
import { groups } from '../data.mjs';
const rank = { free: 0, family: 1, plus: 2 };
const plans = [
  { id: 'free', name: 'Free', m: '$0', y: '$0', ys: 'For as long as you like', ms: 'For as long as you like', who: 'One child', list: ['Screen time limits and schedules', 'App approval', 'Web filter and safe search', 'Live location, 2 zones'] },
  { id: 'family', name: 'Family', m: '$6.99', y: '$59.99', ms: 'a month', ys: 'a year, about $5 a month', who: 'Every child and device', list: ['Everything in Free', 'AI chatbot and message safety', 'Tamper shield', 'Game limits, spending alerts and guides', '20 zones per child'] },
  { id: 'plus', name: 'Family Plus', m: '$9.99', y: '$89.99', ms: 'a month', ys: 'a year, about $7.50 a month', who: 'Two homes, or more help', list: ['Everything in Family', 'Priority support', 'Two households <span class="soon">After launch</span>', 'Carer access <span class="soon">After launch</span>', 'Windows, Mac and Chromebook <span class="soon">After launch</span>'] },
];
export default (c) => ({
  title: 'Pricing', desc: 'Free for one child. Family is $6.99 a month or $59.99 a year for every child and device.',
  body: `${head('Free for one child. One price for all of them.', 'No charge per child or per device on paid plans.', `<div class="seg" role="group" aria-label="Billing"><button type="button" data-bill="y" aria-pressed="true">Yearly</button><button type="button" data-bill="m" aria-pressed="false">Monthly</button></div>`)}
<section class="pricing"><div class="wrap"><div class="plans">${plans.map((p) => `<article class="${p.id}"><h2>${p.name}</h2><p>${p.who}</p><p class="price"><strong data-y="${p.y}" data-m="${p.m}">${p.y}</strong><span data-y="${p.ys}" data-m="${p.ms}">${p.ys}</span></p><ul class="yes">${p.list.map((l) => `<li>${l}</li>`).join('')}</ul></article>`).join('')}</div>
<p class="note">Planned prices in US dollars. Prices will differ in some countries. You’ll pay through the App Store or Google Play, inside the parent app.</p></div></section>
<section class="mint"><div class="wrap"><h2>Compare every feature</h2><table class="parity plan"><thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Family</th><th scope="col">Plus</th></tr></thead>${groups.map((g) => `<tbody><tr class="gr"><th colspan="4" scope="colgroup">${g.title}</th></tr>${g.items.filter((x) => x.plan).map((x) => `<tr><th scope="row">${x.name}${x.when === 'later' ? ' <span class="soon">After launch</span>' : ''}</th>${[0, 1, 2].map((n) => `<td>${rank[x.plan] <= n ? '<span class="tick" role="img" aria-label="Included"></span>' : '<span class="dash" role="img" aria-label="Not included"></span>'}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}</table>
<p class="note">Some features don’t work on iPhone. <a href="compatibility.html">Check your child’s phone</a>.</p></div></section>
<section><div class="wrap split"><div><h2>Questions about paying</h2></div>${faq([
  ['What happens if I stop paying?', 'You choose one child to stay on Free. The others keep their last rules for 7 days, then monitoring pauses. You and your child are both told.'],
  ['Do both parents need to pay?', 'No. One subscription covers the whole family, even if one of you uses iPhone and the other Android.'],
  ['What if my card fails?', 'Protection carries on during the App Store or Google Play grace period while you sort it out.'],
  ['Can I pay on this website?', 'No. Subscriptions are bought and managed in the parent app.'],
])}</div></section>` });
