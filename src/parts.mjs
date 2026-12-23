export const head = (title, text, extra = '') => `<section class="pagehead"><div class="wrap"><h1>${title}</h1><p class="lead">${text}</p>${extra}</div></section>`;

export const stores = (c) => c.appStoreUrl || c.playStoreUrl
  ? `<p class="stores">${c.appStoreUrl ? `<a class="btn light" href="${c.appStoreUrl}">Get it on the App Store</a>` : ''}${c.playStoreUrl ? `<a class="btn light" href="${c.playStoreUrl}">Get it on Google Play</a>` : ''}</p>`
  : '';

export const waitlist = (c) => `<section class="join" id="join"><div class="wrap split">
  <div><h2>Be one of the first families</h2><p>We’re still building ${c.name}. Leave your email and we’ll tell you when you can try it.</p>${stores(c)}</div>
  <form id="waitlist" data-endpoint="${c.waitlistEndpoint}">
    <label for="email">Your email</label>
    <input id="email" name="email" type="email" autocomplete="email" required>
    <fieldset><legend>Your child’s phone</legend><div class="chips">
      ${['Android', 'iPhone', 'No phone yet'].map((t, i) => `<label><input type="radio" name="phone" value="${t}" id="phone${i}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}
    </div></fieldset>
    <button class="btn sun">Join the waitlist</button>
    <p class="note">For parents and guardians aged 18 or over. We’ll only email you about ${c.name}. See the <a href="privacy.html">privacy policy</a>.</p>
    <p id="formstatus" role="status"></p>
  </form>
</div></section>`;

export const phone = (label, inner, cls = '') => `<div class="phone ${cls}" role="group" aria-label="${label}"><div class="screen">${inner}</div></div>`;

export const dashboard = phone('Example of the parent app showing one child’s day', `
  <div class="phead"><span class="ava">A</span><div><b>Aarav, 12</b><small class="good">Protected · 2 devices</small></div><span class="pill dark">Pause</span></div>
  <div class="card"><div class="row"><small>Screen time today</small><small>Limit 2h</small></div><strong class="big">50 min</strong><div class="bar"><i style="width:42%"></i></div>
    <div class="row"><span>YouTube</span><span>18 min</span></div><div class="row"><span>Roblox</span><span>15 min</span></div><div class="row"><span>ChatGPT</span><span>5 min</span></div></div>
  <div class="card"><small>Alerts this week</small>
    <div class="row l"><em class="tier rev">Review</em><span>Mean comments in class group</span></div>
    <div class="row l"><em class="tier inf">Info</em><span>Installed Duolingo</span></div></div>
  <div class="card row l"><span class="pin"><svg viewBox="0 0 24 24" width="22" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.500" r="2.500" fill="currentColor"/></svg></span><div><b>At school</b><small>Arrived 08:12 · updated 2 min ago</small></div></div>`);

export const faq = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
