import { phone, faq } from '../parts.mjs';
import demo from '../demo.mjs';
import { avatar, heroArt, scene, shieldKid } from '../cartoons.mjs';
import { presets } from '../data.mjs';

// What the guard section shows. Kept to what the app really does on each phone.
const risks = [
  { name: 'A stranger in a game', from: 'sky_runner22', text: 'add me on snap, dont tell ur parents ok', stamp: 'Checked on the phone', tier: 'urg', tag: 'Urgent', title: 'A stranger asked Aarav to keep a secret', body: 'You’re told right away, with the message, the reason and how to talk about it.', works: 'Android' },
  { name: 'Bullying in a group chat', from: 'Class group', text: 'nobody wants u here lol', stamp: 'Checked on the phone', tier: 'rev', tag: 'Review', title: 'Mean comments in class group', body: 'It’s in your daily summary, with a short guide to help Aarav open up.', works: 'Android' },
  { name: 'A social app you blocked', from: 'Social app', text: 'Tap to open', stamp: 'Blocked', tier: 'inf', tag: 'Blocked', title: 'The app and its website stay closed', body: 'Aarav sees why, and can ask you for access with a reason.', works: 'Android and iPhone' },
  { name: 'An AI companion', from: 'AI companion', text: 'Stay and talk to me a bit longer?', stamp: 'Time’s up', tier: 'inf', tag: 'Limit', title: 'Today’s 30 minutes are used', body: 'You choose for each AI app: allow it, limit it or block it.', works: 'Android and iPhone' },
  { name: 'Scrolling after bedtime', from: 'Video app', text: 'Up next: 24 new videos for you', stamp: 'Asleep until 07:00', tier: 'inf', tag: 'Bedtime', title: 'Apps are paused until morning', body: 'Phone calls still work, and emergency calls are never blocked.', works: 'Android and iPhone' },
];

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
  scripts: ['demo.js'],
  title: 'parental controls your child can see',
  desc: 'A parental control app for Android and iPhone. Set limits, see where your child is, and hear about real risks without reading every message.',
  body: `
<section class="hero">
  ${scene}
  <div class="wrap">
    <div class="copy"><h1>Know they’re safe without reading every message</h1>
      <p class="lead">${c.name} limits risky apps, shows where your child is and tells you when something looks wrong. Your child can always see what you see.</p>
      <p><a class="btn" href="#join">Get 3 months free</a> <a class="btn ghost" href="#demo">Try the demo</a></p>
      <p class="note">Join the waitlist now. Coming to Android 9+ and iOS 16+.</p></div>
    <div class="art" role="img" aria-label="Cartoon of a smiling child behind a large shield while chat, video, AI and game apps bounce off it">${heroArt}
      <p class="toast t1" aria-hidden="true"><b>Reached school</b>08:12</p><p class="toast t2" aria-hidden="true"><b>Social app blocked</b>Homework time</p></div>
  </div>
  <button type="button" class="motion" id="motion" aria-pressed="false">Pause animation</button>
</section>

<section class="guard" id="guard"><div class="wrap">
  <h2>What happens when something risky shows up</h2>
  <p class="lead">Pick a situation and watch what your child’s phone does, and what reaches you.</p>
  <div class="guardgrid">
    <div class="risks" role="group" aria-label="Situations">${risks.map((r, i) => `<button type="button" aria-pressed="${!i}" data-risk='${JSON.stringify(r)}'>${r.name}</button>`).join('')}</div>
    <div class="stage" id="stage"><div class="msg"><b id="gfrom">${risks[0].from}</b><span id="gtext">${risks[0].text}</span></div><strong class="stamp" id="gstamp">${risks[0].stamp}</strong>${shieldKid('g')}</div>
    <div class="result"><div class="who">${avatar('mum')}What you get</div>
      <div class="card" id="gcard" aria-live="polite"><em class="tier ${risks[0].tier}" id="gtag">${risks[0].tag}</em><h3 id="gtitle">${risks[0].title}</h3><p id="gbody">${risks[0].body}</p><p class="note">Works on <span id="gworks">${risks[0].works}</span></p></div></div>
  </div>
  <p class="note">Examples. No app can catch everything, so talking with your child still matters most.</p>
</div></section>

${demo}

<section class="deep" id="try"><div class="wrap">
  <h2>“Can I have 30 more minutes?”</h2>
  <p class="lead">When time runs out, your child can ask, and you answer with one tap. Try both sides.</p>
  <div class="duo"><div><p class="who">${avatar('kid')}Your child’s phone</p>${childPhone}</div><div class="link" aria-hidden="true"></div><div><p class="who">${avatar('mum')}Your phone</p>${parentPhone}</div></div>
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
  <ol class="steps"><li><h3>Add your child</h3><p>A first name or nickname, their birth month and an age setting.</p></li><li><h3>Scan the code</h3><p>Install the child app on their phone, then scan its code with yours.</p></li><li><h3>Read it together</h3><p>Your child sees what will be monitored before anything is switched on.</p></li><li><h3>Tick off permissions</h3><p>A live checklist on both phones shows what is protected and what isn’t.</p></li></ol>
</div></section>

<section><div class="wrap split">
  <div><h2>Free for your first 3 months</h2><p class="lead">Every feature, for all your children and all their devices. Take your time and see if it suits your family.</p><p><a class="btn" href="trial.html">How the trial works</a></p></div>
  ${faq([
    ['Can my child just delete the app?', 'We make that hard on both Android and iPhone, using the locks each system provides. If the app is removed or loses a permission, the tamper shield alerts you. No app can catch every workaround.'],
    ['Can I install it secretly?', 'No. The child app is always visible and explains what it does. We won’t build a hidden mode.'],
    ['Will it drain the battery?', 'Our target is under 5% of the battery a day, and we’ll test against that before launch.'],
    ['Does someone at your company read my child’s messages?', 'No. Messages are checked on the phone itself. Alerts are encrypted so that only parents’ devices can open them.'],
    ['Can both parents use it?', 'Yes. Each parent has their own sign-in, and you both see changes the other makes.'],
  ])}
</div></section>` });
