// Interactive "scan, then see their day" demo. One value, the time of day, drives both phones.
{
  const id = (x) => document.getElementById(`d-${x}`);
  const root = document.getElementById('demo');
  const list = (s) => [...root.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const METRES = 5; // one map unit
  const HOME = [55, 208], SCHOOL = [195, 78], PARK = [205, 214];
  // [minute, position]: straight lines between the stops
  const route = [[420, HOME], [465, HOME], [478, [112, 128]], [492, SCHOOL], [870, SCHOOL], [885, [182, 150]], [896, PARK], [940, PARK], [955, [120, 176]], [968, HOME], [1290, HOME]];
  const apps = [
    { name: 'YouTube', limit: 30, use: [[1005, 1035]] },
    { name: 'Roblox', limit: 45, use: [[1080, 1120]] },
    { name: 'ChatGPT', limit: 30, use: [[980, 1000]] },
    { name: 'Other apps', limit: 0, use: [[430, 440]] },
  ];
  let radius = 200, blocked = {}, paused = false, timer = 0, scanTimer = 0;

  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const dur = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`);
  const at = (t) => {
    const i = Math.max(1, route.findIndex(([m]) => m >= t));
    const [a, p] = route[i - 1], [b, q] = route[i];
    const k = (t - a) / (b - a);
    return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  };
  const near = (t, [x, y], r) => { const p = at(t); return Math.hypot(p[0] - x, p[1] - y) * METRES <= r; };
  const used = (a, t) => a.use.reduce((n, [s, e]) => n + Math.max(0, Math.min(t, e, blocked[a.name] ?? 9999) - s), 0);
  const mode = (t) => (t >= 1260 ? 'Bedtime' : t >= 480 && t < 870 ? 'School time' : t >= 1035 && t < 1080 ? 'Homework time' : 'Free time');

  // Zone messages are worked out from the route and the chosen radius
  const events = () => {
    const out = [
      { t: 1035, tier: 'inf', tag: 'Limit', text: 'YouTube’s 30 minutes are used' },
      { t: 1105, tier: 'urg', tag: 'Urgent', text: 'Stranger in Roblox asked to move to another app' },
      { t: 1260, tier: 'inf', tag: 'Bedtime', text: 'Apps paused until 07:00' },
    ].filter((e) => !(e.t === 1035 && blocked.YouTube < 1035) && !(e.t === 1105 && blocked.Roblox < 1105));
    [['home', HOME, 150], ['school', SCHOOL, radius]].forEach(([name, spot, r]) => {
      for (let t = 421; t <= 1290; t++) {
        const now = near(t, spot, r), before = near(t - 1, spot, r);
        if (now !== before) out.push({ t, tier: 'ok', tag: 'Place', text: `${now ? 'Arrived at' : 'Left'} ${name}` });
      }
    });
    return out.sort((a, b) => b.t - a.t);
  };
  const item = (e) => {
    const row = document.createElement('li'), tag = document.createElement('em'), text = document.createElement('span'), time = document.createElement('small');
    tag.className = `tier ${e.tier}`; tag.textContent = e.tag; text.textContent = e.text; time.textContent = hhmm(e.t);
    row.append(tag, text, time);
    return row;
  };

  const draw = () => {
    const t = Number(id('t').value), p = at(t);
    const past = events().filter((e) => e.t <= t);
    const total = apps.reduce((n, a) => n + used(a, t), 0);
    const place = near(t, SCHOOL, radius) ? 'At school' : near(t, HOME, 150) ? 'At home' : t >= 896 && t <= 940 ? 'At the park' : 'On the way';
    const current = apps.find((a) => a.use.some(([s, e]) => t >= s && t < e) && !(blocked[a.name] <= t));

    id('clock').textContent = id('cclock').textContent = hhmm(t);
    id('t').setAttribute('aria-valuetext', hhmm(t));
    id('batt').textContent = `${Math.round(96 - (t - 420) / 15)}%`;
    id('pin').setAttribute('transform', `translate(${p[0]} ${p[1]})`);
    id('trail').setAttribute('points', [...route.filter(([m]) => m < t).map(([, q]) => q.join()), p.join()].join(' '));
    id('zone').setAttribute('r', radius / METRES);
    id('rv').textContent = `${radius} m`;
    id('place').textContent = place;
    const moved = past.find((e) => e.tag === 'Place');
    id('since').textContent = moved ? `${moved.text} at ${hhmm(moved.t)}` : 'Updated just now';

    id('total').textContent = dur(total);
    id('bar').style.width = `${Math.min(100, total / 1.2)}%`;
    apps.forEach((a) => {
      const n = used(a, t), row = id('applist').querySelector(`[data-app="${a.name}"]`);
      row.querySelector('small').textContent = blocked[a.name] != null ? `${n} min · blocked` : a.limit ? `${n} of ${a.limit} min` : `${n} min`;
      const [s, e] = a.use[0], end = Math.min(e, t, blocked[a.name] ?? 9999);
      row.querySelector('.when').textContent = n ? `${hhmm(s)} to ${end < t || end === e ? hhmm(end) : 'now'}` : 'Not used yet today';
      const b = row.querySelector('button');
      if (b) { b.textContent = blocked[a.name] != null ? 'Allow' : 'Block'; b.setAttribute('aria-label', `${b.textContent} ${a.name}`); }
    });

    const alerts = past.filter((e) => e.tag !== 'Place');
    id('count').textContent = alerts.length ? `(${alerts.length})` : '';
    const empty = document.createElement('div'); empty.className = 'emptyreq'; empty.textContent = 'No alerts so far today.';
    const ul = document.createElement('ul'); ul.append(...alerts.map(item));
    id('alerts').replaceChildren(alerts.length ? ul : empty);
    id('log').replaceChildren(...past.slice(0, 5).map(item));
    if (!past.length) id('log').textContent = 'Nothing yet. Press play or move the slider.';

    const left = Math.max(0, 120 - total);
    id('left').textContent = dur(left);
    id('ring').setAttribute('stroke-dasharray', `${left / 1.2} 100`);
    id('mode').textContent = mode(t);
    id('now').textContent = paused ? 'Paused by Mum. Calls still work.' : t >= 1260 ? 'Apps are asleep until 07:00' : current ? `Using ${current.name}` : 'Not using any apps';
  };

  const stop = () => { clearInterval(timer); timer = 0; id('play').textContent = Number(id('t').value) >= 1290 ? 'Play again' : 'Play the day'; };
  const play = () => {
    if (Number(id('t').value) >= 1290) id('t').value = 420;
    id('play').textContent = 'Pause the day';
    timer = setInterval(() => {
      id('t').value = Number(id('t').value) + 2;
      draw();
      if (Number(id('t').value) >= 1290) stop();
    }, 60);
  };
  const step = (name, status) => {
    id('root').dataset.at = name;
    list('[data-step]').forEach((el) => { el.hidden = el.dataset.step !== name; });
    list('[data-crumb]').forEach((el) => el.classList.toggle('on', el.dataset.crumb === name));
    id('controls').hidden = name !== 'live';
    id('status').textContent = status;
  };
  const view = (name) => {
    list('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === name));
    ['map', 'apps', 'alerts'].forEach((v) => { id(v).hidden = v !== name; });
  };

  apps.forEach((a) => {
    const row = document.createElement('div'); row.className = 'card row'; row.dataset.app = a.name;
    const box = document.createElement('div'), name = document.createElement('b');
    name.textContent = a.name; const when = document.createElement('small'); when.className = 'when';
    box.append(name, document.createElement('small'), when); row.append(box);
    if (a.limit) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mini2';
      b.addEventListener('click', () => { if (blocked[a.name] != null) delete blocked[a.name]; else blocked[a.name] = Number(id('t').value); draw(); });
      row.append(b);
    }
    id('applist').append(row);
  });

  id('scan').addEventListener('click', () => {
    id('finder').classList.add('scanning'); id('scan').disabled = true; id('status').textContent = 'Scanning…';
    scanTimer = setTimeout(() => step('agree', 'Now press “OK, connect” on your child’s phone.'), calm ? 0 : 1400);
  });
  id('agree').addEventListener('click', () => {
    step('live', 'Connected. Drag the slider, or change the radius around school.');
    draw();
    if (!calm) play();
    id('play').focus({ preventScroll: true });
  });
  id('play').addEventListener('click', () => (timer ? stop() : play()));
  id('t').addEventListener('input', () => { stop(); draw(); });
  id('r').addEventListener('input', () => { radius = Number(id('r').value); draw(); });
  id('pause').addEventListener('click', () => {
    paused = !paused;
    id('pause').textContent = paused ? 'Resume' : 'Pause'; id('pause').setAttribute('aria-pressed', paused);
    draw();
  });
  list('[data-view]').forEach((b) => b.addEventListener('click', () => view(b.dataset.view)));
  id('restart').addEventListener('click', () => {
    stop(); clearTimeout(scanTimer); blocked = {}; paused = false; radius = 200;
    id('t').value = 450; id('r').value = 200; id('pause').textContent = 'Pause'; id('pause').setAttribute('aria-pressed', false);
    id('play').textContent = 'Play the day'; id('finder').classList.remove('scanning'); id('scan').disabled = false;
    view('map'); step('scan', 'Press “Scan the code” on your phone to begin.'); id('scan').focus({ preventScroll: true });
  });
}
