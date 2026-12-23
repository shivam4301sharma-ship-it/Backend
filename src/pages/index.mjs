import { dashboard, phone, faq } from '../parts.mjs';
import { presets } from '../data.mjs';

const scene = `<svg class="scene" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fd0bb"/><stop offset="1" stop-color="#6dbda5"/></linearGradient>
<linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3fa48b"/><stop offset="1" stop-color="#2a8d76"/></linearGradient>
<linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0f7d6c"/><stop offset="1" stop-color="#07564a"/></linearGradient></defs>
<path d="M0 190C160 90 300 100 470 170S800 80 980 130s300 60 460-30v360H0z" fill="#bfe6d8"/>
<path d="M0 250c190-90 360-60 540-10s320-70 520-40 260 50 380 0v260H0z" fill="url(#h1)"/>
<path d="M0 330c220-90 420-50 620-20s360-70 820-10v160H0z" fill="url(#h2)"/>
<ellipse cx="250" cy="322" rx="150" ry="42" fill="#fff" opacity=".22"/><ellipse cx="250" cy="322" rx="150" ry="42" fill="none" stroke="#fff" stroke-width="3"/>
<ellipse cx="800" cy="292" rx="165" ry="44" fill="#fff" opacity=".22"/><ellipse cx="800" cy="292" rx="165" ry="44" fill="none" stroke="#fff" stroke-width="3"/>
<path d="M285 330c70 50 150 50 230 22s130-40 225-32" fill="none" stroke="#ffe9a8" stroke-width="22" stroke-linecap="round"/>
<path d="M285 330c70 50 150 50 230 22s130-40 225-32" fill="none" stroke="#0d7566" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 13"/>
<g><path d="M190 236h110v88H190z" fill="#fff6df"/><path d="M262 236h38v88h-38z" fill="#ecd9ae"/><path d="M174 240l71-60 71 60z" fill="#e2694c"/><path d="M245 180l71 60h-50z" fill="#c4523a"/><path d="M212 276h28v48h-28z" fill="#0d7566"/><path d="M270 262h20v22h-20z" fill="#ffcf4a"/><path d="M206 190v-26h16v14z" fill="#c4523a"/></g>
<g><path d="M700 214h200v82H700z" fill="#fff6df"/><path d="M850 214h50v82h-50z" fill="#ecd9ae"/><path d="M764 176h72v120h-72z" fill="#ffcf4a"/><path d="M816 176h20v120h-20z" fill="#e8b22e"/><path d="M754 180l46-34 46 34z" fill="#0d7566"/><circle cx="798" cy="200" r="12" fill="#fff"/><path d="M798 193v7l5 3" stroke="#10192b" stroke-width="2.500" fill="none"/><path d="M786 258h26v38h-26z" fill="#07564a"/><g fill="#3fa48b"><path d="M714 232h16v20h-16zM738 232h16v20h-16zM858 232h14v20h-14zM878 232h14v20h-14zM714 264h16v20h-16zM738 264h16v20h-16z"/></g><path d="M800 146v-34" stroke="#10192b" stroke-width="3"/><path d="M801 112l30 8-30 9z" fill="#e2694c"/></g>
<g><ellipse cx="504" cy="362" rx="26" ry="6" fill="#07564a" opacity=".35"/><path d="M497 330l-8 30M509 330l8 29" stroke="#10192b" stroke-width="8" stroke-linecap="round"/><path d="M488 296q0-12 15-12t15 12v38h-30z" fill="#ffcf4a"/><rect x="476" y="292" width="17" height="32" rx="7" fill="#e2694c"/><path d="M512 300l14 16" stroke="#e8b22e" stroke-width="7" stroke-linecap="round"/><circle cx="504" cy="268" r="15" fill="#a9683f"/><path d="M488 268q-2-20 17-19 15 1 15 13-14 0-20-4-2 8-12 10z" fill="#2a1a14"/></g>
<path d="M0 420c260-70 520-10 760-14s440-50 680 4v60H0z" fill="url(#h3)"/>
<g fill="#0f7d6c"><path d="M80 330c-34 0-34-44-10-58 2-36 48-36 50 0 24 14 24 58-10 58z"/><path d="M600 300c-24 0-24-32-7-42 1-26 34-26 36 0 17 10 17 42-7 42z"/></g><path d="M95 380v-60M611 330v-36" stroke="#5a3b28" stroke-width="7"/>
</svg>`;

const childPhone = phone('Child’s phone', `<div class="over" id="childview">
  <div class="clock" aria-hidden="true"><svg viewBox="0 0 24 24" width="24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.500V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
  <h3 id="ctitle">YouTube time is up</h3><p id="ctext">You used your 30 minutes for today.</p>
  <div class="ask" id="askbox"><b>Ask for more time</b><div class="opts" id="askopts"><button type="button" data-m="15" aria-pressed="false">15 min</button><button type="button" data-m="30" aria-pressed="true">30 min</button><button type="button" data-m="60" aria-pressed="false">60 min</button></div>
  <label for="reason">Reason (optional)</label><input id="reason" maxlength="140" value="Science video for tomorrow"><button type="button" class="btn" id="send">Send to Mum and Dad</button></div>
  <p class="still">Calls, maps and school apps still work.</p></div>`, 'child');
const parentPhone = phone('Parent’s phone', `<h3>Requests</h3><small id="pcount">0 waiting · first parent to answer decides</small>
  <div id="pempty" class="emptyreq">Nothing to answer right now.</div>
  <div class="card" id="preq" hidden><div class="row"><span><b>Aarav</b> · More time</span><small>Just now</small></div><b id="ptitle"></b><p class="quote" id="pquote"></p><div class="opts" id="answers"><button type="button" data-a="15">15m</button><button type="button" data-a="30">30m</button><button type="button" data-a="60">60m</button><button type="button" data-a="0" class="deny">Deny</button></div></div>
  <div class="card dim"><div class="row"><span><b>Meera</b> · Website</span><small>13:10</small></div><b>healthline.com</b><small>Dad allowed it for 1 day</small></div>`);

export default (c) => ({
  title: 'parental controls your child can see',
  desc: 'A parental control app for Android and iPhone. Set limits, see where your child is, and hear about real risks without reading every message.',
  body: `
<section class="hero">
  ${scene}
  <div class="wrap">
    <div class="copy"><h1>Know they’re safe without reading every message</h1>
      <p class="lead">${c.name} sets screen limits, shows where your child is and tells you when something looks wrong. Your child can always see what you see.</p>
      <p><a class="btn" href="#join">Join the waitlist</a> <a class="btn ghost" href="#try">Try it below</a></p>
      <p class="note">In development for Android 9+ and iOS 16+</p></div>
    ${dashboard}
  </div>
</section>

<section class="deep" id="try"><div class="wrap">
  <h2>“Can I have 30 more minutes?”</h2>
  <p class="lead">When time runs out, your child can ask, and you answer with one tap. Try both sides.</p>
  <div class="duo"><div><p class="who">Your child’s phone</p>${childPhone}</div><div class="link" aria-hidden="true"></div><div><p class="who">Your phone</p>${parentPhone}</div></div>
  <p class="center"><span id="demostatus" role="status">Start by sending the request from your child’s phone.</span> <button type="button" class="text" id="reset" hidden>Start again</button></p>
</div></section>

<section><div class="wrap split">
  <div><h2>Fewer alerts, and help with the ones that matter</h2>
    <p class="lead">Alerts come in three levels, so a homework essay about war doesn’t buzz you at dinner.</p>
    <dl class="tiers">
      <div><dt><em class="tier urg">Urgent</em> Right away</dt><dd>Signs of self-harm, grooming or exploitation, or protection being removed.</dd></div>
      <div><dt><em class="tier rev">Review</em> Once a day</dt><dd>Bullying, sexual content, drugs or violence.</dd></div>
      <div><dt><em class="tier inf">Info</em> Once a week</dt><dd>New apps, new contacts and screen time trends.</dd></div>
    </dl>
    <p>If an alert is nothing to worry about, say so, and similar ones are held back for that child.</p></div>
  <figure class="alertcard"><div class="row"><em class="tier urg">Urgent</em><small>Aarav · Roblox chat on Android</small></div>
    <h3>An unknown player asked Aarav to move to Snapchat and keep it secret</h3>
    <div class="chat"><p><b>sky_runner22</b> gg that was fun</p><p class="hit"><b>sky_runner22</b> add me on snap, dont tell ur parents ok</p><p><b>Aarav</b> whats ur snap</p></div>
    <p><b>Why you’re seeing this.</b> Asking to move to a private app and asking for secrecy together are a common grooming pattern.</p>
    <div class="guide"><b>How to talk about it</b><p>Start with curiosity: “Who’s sky_runner? How do you know them?” Try not to take the game away straight away, so he keeps telling you things.</p></div>
    <figcaption>Example alert. Message checks work on Android only.</figcaption></figure>
</div></section>

<section class="sunband"><div class="wrap">
  <h2>Your child knows exactly what you can see</h2>
  <p class="lead">There is no hidden mode. The app explains itself in plain words, and this page is always two taps away on your child’s phone.</p>
  <div class="see"><div><h3>You can see</h3><ul class="yes"><li>How long each app is used</li><li>Where the phone is, kept for 7 days</li><li>A short piece of a message, only if it looks unsafe</li><li>If protection is turned off or a VPN is used</li></ul></div>
  <div><h3>You can never see</h3><ul class="nope"><li>Full chats</li><li>Photos or passwords</li><li>Their screen, camera or microphone</li><li>A log of everything they type</li></ul></div></div>
  <p><a class="more" href="privacy-promise.html">How we protect your child’s data</a></p>
</div></section>

<section><div class="wrap">
  <h2>Built for the places kids spend time now</h2>
  <div class="places">
    <article><h3>AI chatbots</h3><p>Allow, limit or block each one. On Android, chats are checked on the phone for self-harm, sexual role-play and unhealthy dependence.</p><a class="more" href="features.html#ai">AI safety</a></article>
    <article><h3>Games</h3><p>A limit for each game, alerts for spending, and checklists for the safety settings in Roblox, Fortnite and Minecraft.</p><a class="more" href="features.html#games">Game safety</a></article>
    <article><h3>Workarounds</h3><p>VPNs, clock changes, uninstalls and web versions of blocked apps are spotted, and you’re told in plain words.</p><a class="more" href="features.html#bypass">Tamper shield</a></article>
    <article><h3>The way home</h3><p>See everyone on one map and get a message when they reach school, or when they haven’t arrived on time.</p><a class="more" href="features.html#location">Location</a></article>
  </div>
</div></section>

<section class="mint"><div class="wrap">
  <h2>Rules that grow up with them</h2>
  <p class="lead">Pick an age and everything is set in one tap. Then change whatever doesn’t suit your family.</p>
  <div class="tabs" role="tablist" aria-label="Age">${presets.map((p, i) => `<button type="button" role="tab" id="t-${p.id}" aria-controls="p-${p.id}" aria-selected="${i === 1}" tabindex="${i === 1 ? 0 : -1}">${p.label}</button>`).join('')}</div>
  ${presets.map((p, i) => `<div class="preset" role="tabpanel" id="p-${p.id}" aria-labelledby="t-${p.id}"${i === 1 ? '' : ' hidden'}><p>${p.line}</p><dl>${Object.entries(p.rows).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`).join('')}
  <p class="note">Starting points, still being reviewed and may change before launch. At 18, monitoring ends by itself.</p>
</div></section>

<section><div class="wrap split">
  <div><h2>We’ll tell you what doesn’t work on iPhone</h2><p class="lead">Apple doesn’t let any app read messages inside other apps. We’d rather you knew that before you choose.</p><p><a class="btn" href="compatibility.html">See the full list</a></p></div>
  <table class="mini"><thead><tr><th scope="col">On your child’s phone</th><th scope="col">Android</th><th scope="col">iPhone</th></tr></thead><tbody>
    ${[['Limits, schedules, app approval', 1, 1], ['Web filter in every browser', 1, 1], ['Live location and zones', 1, 1], ['Limit or block AI apps', 1, 1], ['Safety check on messages in apps', 1, 0], ['Safety check on AI chats', 1, 0]].map(([n, a, i]) => `<tr><th scope="row">${n}</th>${[a, i].map((x) => `<td><span class="st ${x ? 'ok' : 'none'}">${x ? 'Works' : 'No'}</span></td>`).join('')}</tr>`).join('')}
  </tbody></table>
</div></section>

<section class="mint"><div class="wrap">
  <h2>Set up together in about 10 minutes</h2>
  <ol class="steps"><li><h3>Add your child</h3><p>A first name or nickname, their birth month and an age setting.</p></li><li><h3>Scan the code</h3><p>Install the child app on their phone and scan the code on yours.</p></li><li><h3>Read it together</h3><p>Your child sees what will be monitored before anything is switched on.</p></li><li><h3>Tick off permissions</h3><p>A live checklist on both phones shows what is protected and what isn’t.</p></li></ol>
</div></section>

<section><div class="wrap split">
  <div><h2>Free for one child</h2><p class="lead">Limits, app approval, web filter and location cost nothing. Family adds AI, message and game safety for every child you have, for $59.99 a year.</p><p><a class="btn" href="pricing.html">Compare plans</a></p></div>
  ${faq([
    ['Can my child just delete the app?', 'We make that hard on both Android and iPhone, using the locks each system provides. If the app is removed or loses a permission, the tamper shield on paid plans alerts you. No app can catch every workaround.'],
    ['Can I install it secretly?', 'No. The child app is always visible and explains what it does. We won’t build a hidden mode.'],
    ['Will it drain the battery?', 'Our target is under 5% of the battery a day, and we’ll test against that before launch.'],
    ['Does someone at your company read my child’s messages?', 'No. Messages are checked on the phone itself. Alerts are encrypted so that only parents’ devices can open them.'],
    ['Can both parents use it?', 'Yes. Each parent has their own sign-in, and you both see changes the other makes.'],
  ])}
</div></section>` });
