import { head } from '../parts.mjs';
export default (c) => ({
  title: 'Our privacy promise', desc: `How ${c.name} checks for risk on your child’s phone, what leaves it, how long it is kept, and what we will never build.`,
  body: `${head('Your child’s messages stay on your child’s phone', 'The checking happens on the device. Only an alert leaves it, and only a parent can open it.')}
<section><div class="wrap"><h2>What happens to a message</h2>
<ol class="flow"><li><h3>On the phone</h3><p>The app checks the text on your child’s device. If nothing looks wrong, nothing is sent.</p></li><li><h3>Locked before it leaves</h3><p>If something looks unsafe, a short alert is encrypted on the phone: the flagged message and up to two on each side.</p></li><li><h3>Passing through</h3><p>Our servers deliver the alert but can’t read it. No one on our team can open it.</p></li><li><h3>On your phone</h3><p>You see the snippet, why it was flagged and how to talk about it.</p></li></ol>
<p class="note">Message checks work on Android. <a href="compatibility.html">See what works on iPhone</a>.</p></div></section>
<section class="mint"><div class="wrap"><h2>How long things are kept</h2><dl class="keep">
${[['Messages, AI chats and browsing', 'Never stored by us', 'Any working copy stays on the child’s phone for 24 hours at most'], ['Location history', '7 days', 'Then deleted automatically'], ['Alert snippets', '30 days', 'Unless you save one'], ['Screen time figures', '13 months', 'Then combined into totals']].map(([a, b, d]) => `<div><dt>${a}</dt><dd><strong>${b}</strong><span>${d}</span></dd></div>`).join('')}</dl></div></section>
<section class="deep"><div class="wrap split"><div><h2>What we will never build</h2><p class="lead">These aren’t settings you can turn on. They won’t exist in any version.</p></div><ul class="nope big"><li>A hidden mode</li><li>Recording what your child types</li><li>Recording their screen</li><li>Secret camera or microphone access</li><li>A download of full conversations</li><li>Ads or ad tracking in the child app</li></ul></div></section>
<section><div class="wrap places">
<article><h3>Parents are accountable too</h3><p>Every change a parent makes is logged, and the other parent can see it. Sign-in needs a passkey or a second step.</p></article>
<article><h3>Only for children</h3><p>Profiles must be for someone under 18. If you think the app is being used to control an adult, <a href="support.html#misuse">read what to do</a>.</p></article>
<article><h3>It ends at 18</h3><p>Monitoring stops on their 18th birthday. They choose whether to keep or delete their data, and your access ends.</p></article>
<article><h3>Checked by others</h3><p>We plan an independent security audit before launch and every year after, with a public transparency report.</p></article></div></section>` });
