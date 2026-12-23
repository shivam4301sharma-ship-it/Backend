export const head = (title, text, extra = '') => `<section class="pagehead"><div class="wrap"><h1>${title}</h1><p class="lead">${text}</p>${extra}</div></section>`;

export const stores = (c) => c.appStoreUrl || c.playStoreUrl
  ? `<p class="stores">${c.appStoreUrl ? `<a class="btn light" href="${c.appStoreUrl}">Get it on the App Store</a>` : ''}${c.playStoreUrl ? `<a class="btn light" href="${c.playStoreUrl}">Get it on Google Play</a>` : ''}</p>`
  : '';

export const waitlist = (c) => `<section class="join" id="join"><div class="wrap split">
  <div><h2>Be one of the first families</h2><p>We’re still building ${c.name}. Leave your email and we’ll tell you when you can start your 3 months free.</p>${stores(c)}</div>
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

export const faq = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
