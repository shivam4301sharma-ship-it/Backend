const $ = (id) => document.getElementById(id);
const all = (s, el = document) => [...el.querySelectorAll(s)];
const press = (group, on) => group.forEach((b) => b.setAttribute('aria-pressed', b === on));

// Mobile menu
$('menu').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');
  $('menu').setAttribute('aria-expanded', open);
});
all('#nav a').forEach((a) => a.addEventListener('click', () => {
  $('nav').classList.remove('open');
  $('menu').setAttribute('aria-expanded', false);
}));

// Hero motion: a pause button, and nothing runs while it is off screen
if ($('motion')) {
  const hero = document.querySelector('.hero');
  $('motion').addEventListener('click', (e) => {
    const still = hero.classList.toggle('motionless');
    e.currentTarget.setAttribute('aria-pressed', still);
    e.currentTarget.textContent = still ? 'Play animation' : 'Pause animation';
  });
  const seen = new IntersectionObserver((entries) => entries.forEach((x) => x.target.classList.toggle('off', !x.isIntersecting)));
  seen.observe(hero); seen.observe($('guard'));
}

// Guard section
const risks = all('[data-risk]');
risks.forEach((b) => b.addEventListener('click', () => {
  const r = JSON.parse(b.dataset.risk);
  press(risks, b);
  ['from', 'text', 'stamp', 'title', 'body', 'works', 'tag'].forEach((k) => { $(`g${k}`).textContent = r[k]; });
  $('gtag').className = `tier ${r.tier}`;
  $('stage').classList.remove('play');
  void $('stage').offsetWidth; // restart the animation
  $('stage').classList.add('play');
}));

// Ask-for-time demo
if ($('send')) {
  const opts = all('#askopts button');
  let minutes = 30;
  const show = (title, text, status) => {
    $('ctitle').textContent = title; $('ctext').textContent = text; $('demostatus').textContent = status;
  };
  opts.forEach((b) => b.addEventListener('click', () => { minutes = Number(b.dataset.m); press(opts, b); }));
  $('send').addEventListener('click', () => {
    const why = $('reason').value.trim();
    $('askbox').hidden = true;
    $('pempty').hidden = true;
    $('preq').hidden = false;
    $('ptitle').textContent = `${minutes} more minutes on YouTube`;
    $('pquote').textContent = why ? `“${why}”` : 'No reason given';
    $('pcount').textContent = '1 waiting · first parent to answer decides';
    $('reset').hidden = false;
    show('Request sent', 'Waiting for Mum or Dad to answer.', 'Now answer on your phone.');
  });
  all('#answers button').forEach((b) => b.addEventListener('click', () => {
    const given = Number(b.dataset.a);
    $('preq').hidden = true;
    $('pempty').hidden = false;
    $('pempty').textContent = given ? `You gave Aarav ${given} more minutes.` : 'You said no this time.';
    $('pcount').textContent = '0 waiting · first parent to answer decides';
    if (given) show(`You got ${given} more minutes`, 'Mum said yes. YouTube is open again.', 'Your child sees the answer within seconds.');
    else show('Not this time', 'Mum said no. Your time resets tomorrow.', 'Your child sees the answer within seconds.');
    $('reset').focus();
  }));
  $('reset').addEventListener('click', () => {
    $('askbox').hidden = false; $('preq').hidden = true; $('pempty').hidden = false; $('reset').hidden = true;
    $('pempty').textContent = 'Nothing to answer right now.';
    $('pcount').textContent = '0 waiting · first parent to answer decides';
    show('YouTube time is up', 'You used your 30 minutes for today.', 'Start by sending the request from your child’s phone.');
  });
}

// Age tabs, with arrow keys
const tabs = all('[role=tab]');
const pick = (t) => tabs.forEach((x) => {
  x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1;
  $(x.getAttribute('aria-controls')).hidden = x !== t;
});
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(t));
  t.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    pick(next); next.focus();
  });
});

// Compatibility filter
const filters = all('[data-filter]');
filters.forEach((b) => b.addEventListener('click', () => {
  press(filters, b);
  const diff = b.dataset.filter === 'diff';
  all('.parity tbody').forEach((body) => {
    const rows = all('tr[data-diff]', body);
    rows.forEach((r) => { r.hidden = diff && r.dataset.diff === 'false'; });
    body.hidden = rows.every((r) => r.hidden);
  });
}));

// Waitlist
const form = $('waitlist');
if (form) form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = $('formstatus');
  const button = form.querySelector('button');
  if (!form.dataset.endpoint) {
    status.textContent = 'The waitlist isn’t open yet, so your email was not saved. Please check back soon.';
    return;
  }
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.dataset.endpoint, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = 'You’re on the list. We’ll email you when it’s ready to try.';
  } catch {
    status.textContent = 'That didn’t go through. Please try again in a moment.';
  }
  button.disabled = false;
});
