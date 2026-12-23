import { avatar } from './cartoons.mjs';
import { phone } from './parts.mjs';

// A made-up pattern that looks like a QR code. It doesn't open anything.
const qr = (() => {
  const n = 25; let seed = 7, d = '';
  const finder = (x, y) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([a, b]) => x >= a - 1 && x <= a + 7 && y >= b - 1 && y <= b + 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    if (!finder(x, y) && seed / 2147483648 > 0.52) d += `M${x} ${y}h1v1h-1z`;
  }
  const eye = ([x, y]) => `<path d="M${x} ${y}h7v7h-7zm1 1v5h5v-5z" fill-rule="evenodd"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`;
  return `<svg viewBox="-1 -1 27 27" class="qr" role="img" aria-label="Example QR code" shape-rendering="crispEdges"><path d="${d}"/>${[[0, 0], [n - 7, 0], [0, n - 7]].map(eye).join('')}</svg>`;
})();

const child = phone('Child’s phone', `
<div data-step="scan"><h3>Hi Aarav</h3><p>Show this code to your parent to connect your phones.</p>${qr}<p class="code"><small>Or read out this code</small><b>482 917</b></p></div>
<div data-step="agree" hidden><h3>What your parents will see</h3><ul class="yes"><li>Where this phone is</li><li>How long you use each app</li><li>A short piece of a message, only if it looks unsafe</li></ul><p><b>Never</b> your full chats, photos or passwords.</p><button type="button" class="btn" id="d-agree">OK, connect</button></div>
<div data-step="live" hidden><div class="phead"><div><b>Hi Aarav</b><small id="d-mode"></small></div><b id="d-cclock"></b></div>
  <div class="card center2"><svg viewBox="0 0 120 120" width="132" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8e8" stroke-width="11"/><circle id="d-ring" cx="60" cy="60" r="50" fill="none" stroke="#0d7566" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100" transform="rotate(-90 60 60)"/></svg><div class="ringtext"><b id="d-left"></b><small>left today</small></div></div>
  <div class="card"><small>Right now</small><b id="d-now"></b></div><div class="card row l"><i class="dot"></i><span>Your location is shared with Mum and Dad</span></div></div>`, 'light');

const zone = (id, x, y, r, label) => `<circle id="${id}" cx="${x}" cy="${y}" r="${r}" fill="#0d7566" fill-opacity=".16" stroke="#0d7566" stroke-width="2"/><text x="${x}" y="${y + 26}">${label}</text>`;
const map = `<svg class="map" viewBox="0 0 270 270" role="img" aria-label="Sample map showing home, school and Aarav’s position">
<path d="M0 0h270v270H0z" fill="#eaf0ea"/><path d="M150 180h100v70H150zM14 20h76v54H14z" fill="#cbe8cd"/><path d="M-5 236C80 200 60 130 140 110S230 60 275 58" fill="none" stroke="#fff" stroke-width="15"/><path d="M120-5C110 90 190 130 180 275M-5 120H275" fill="none" stroke="#fff" stroke-width="9"/><path d="M225-5c-14 60 30 80 50 88v-88z" fill="#bfe1ee"/>
${zone('d-homezone', 55, 208, 30, 'Home')}${zone('d-zone', 195, 78, 40, 'School')}<text x="205" y="236">Park</text>
<path d="M46 208l9-8 9 8v9H46z" fill="#e2694c"/><path d="M186 74l9-7 9 7v10h-18z" fill="#b77a00"/>
<polyline id="d-trail" fill="none" stroke="#0d7566" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/>
<g id="d-pin"><circle r="17" fill="#34309c" opacity=".2"/><circle r="12" fill="#c9d0ff" stroke="#fff" stroke-width="3"/><text y="4.500" class="pinname">A</text></g></svg>`;

const parent = phone('Parent’s phone', `
<div data-step="scan"><h3>Add a phone</h3><p>Point your camera at the code on Aarav’s phone.</p><div class="finder" id="d-finder">${qr}<i></i></div><button type="button" class="btn" id="d-scan">Scan the code</button></div>
<div data-step="agree" hidden><h3>Code scanned</h3><p>Aarav is reading what you’ll be able to see. Nothing is switched on until this step is done.</p><div class="emptyreq">Waiting for Aarav’s phone</div></div>
<div data-step="live" hidden><div class="phead"><span class="ava">A</span><div><b>Aarav, 12</b><small class="good">Battery <span id="d-batt"></span></small></div><button type="button" class="pill dark" id="d-pause" aria-pressed="false">Pause</button></div>
  <div class="dtabs" role="group" aria-label="Parent app screens"><button type="button" data-view="map" aria-pressed="true">Map</button><button type="button" data-view="apps" aria-pressed="false">Apps</button><button type="button" data-view="alerts" aria-pressed="false">Alerts <span id="d-count"></span></button></div>
  <div id="d-map">${map}<div class="card"><b id="d-place"></b><small id="d-since"></small></div></div>
  <div id="d-apps" hidden><div class="card"><div class="row"><small>Screen time today</small><small>Limit 2h</small></div><strong class="big" id="d-total"></strong><div class="bar"><i id="d-bar"></i></div></div><div id="d-applist"></div></div>
  <div id="d-alerts" hidden></div></div>`);

export default `<section class="demo mint" id="demo"><div class="wrap">
  <h2>Scan once, then see their day</h2>
  <p class="lead">Connect the two phones and follow Aarav from breakfast to bedtime. It’s a working example, so press everything.</p>
  <ol class="crumbs" aria-label="Progress"><li data-crumb="scan" class="on">Scan the code</li><li data-crumb="agree">Child agrees</li><li data-crumb="live">See the day</li></ol>
  <div class="demogrid" id="d-root" data-at="scan">
    <div class="dparent"><p class="who">${avatar('mum')}Your phone</p>${parent}</div>
    <div class="dpanel"><p id="d-status" role="status">Press “Scan the code” on your phone to begin.</p>
      <div id="d-controls" hidden>
        <div class="dtime"><strong id="d-clock">07:30</strong><button type="button" class="btn small" id="d-play">Play the day</button></div>
        <label for="d-t">Move through the day</label><input type="range" id="d-t" min="420" max="1290" value="450">
        <div class="hours" aria-hidden="true"><span>07:00</span><span>14:15</span><span>21:30</span></div>
        <label for="d-r">Radius around school: <b id="d-rv">200 m</b></label><input type="range" id="d-r" min="100" max="500" step="50" value="200">
        <p class="note">A wider circle tells you sooner. In the app you can go from 100 m to 5 km, or draw the area yourself.</p>
        <h3>What you were told</h3><ul id="d-log"></ul><button type="button" class="text" id="d-restart">Start again</button></div></div>
    <div class="dchild"><p class="who">${avatar('kid')}Your child’s phone</p>${child}</div>
  </div>
  <p class="note">Sample child, places and times. Message checks work on Android only. <a href="compatibility.html">See what works on iPhone</a>.</p>
</div></section>`;
