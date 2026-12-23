// Hand-drawn SVG characters. Icons are generic on purpose: no real app logos.
const eyes = (y) => `<g class="blink"><ellipse cx="272" cy="${y}" rx="8" ry="11" fill="#1c1410"/><ellipse cx="328" cy="${y}" rx="8" ry="11" fill="#1c1410"/><circle cx="275" cy="${y - 4}" r="3" fill="#fff"/><circle cx="331" cy="${y - 4}" r="3" fill="#fff"/></g>`;

const kidHead = `<g class="nod"><circle cx="222" cy="296" r="17" fill="#8f5532"/><circle cx="378" cy="296" r="17" fill="#8f5532"/>
<ellipse cx="300" cy="288" rx="79" ry="83" fill="#b0703f"/><path d="M345 220c36 30 42 96 6 138 40-22 50-110-6-138z" fill="#8f5532" opacity=".55"/>
<path d="M219 284c-14-70 26-108 84-108 56 0 92 38 77 106-8-22-18-34-34-42-26 14-62 12-86 0-20 8-34 22-41 44z" fill="#2a1a14"/><path d="M282 180c4-20 22-28 38-22-8 6-10 12-8 22z" fill="#2a1a14"/>
<path d="M258 270q14-10 27-2M315 268q14-8 27 2" fill="none" stroke="#2a1a14" stroke-width="5" stroke-linecap="round"/>${eyes(295)}
<path d="M295 309q5 5 10 0" fill="none" stroke="#7d4728" stroke-width="4" stroke-linecap="round"/><path d="M270 326q30 32 60 0z" fill="#fff" stroke="#6b2f20" stroke-width="4" stroke-linejoin="round"/>
<circle cx="248" cy="322" r="11" fill="#e2694c" opacity=".35"/><circle cx="352" cy="322" r="11" fill="#e2694c" opacity=".35"/></g>`;

const mumHead = `<path d="M208 400c-26-150 6-226 92-226s118 76 92 226z" fill="#3a2019"/><ellipse cx="300" cy="288" rx="74" ry="80" fill="#b97a4a"/>
<path d="M224 290c-4-66 30-100 78-100 46 0 78 34 74 100-10-36-34-58-64-66-26 26-58 34-88 66z" fill="#3a2019"/>
<path d="M258 272q14-9 27-2M315 270q14-7 27 2" fill="none" stroke="#3a2019" stroke-width="4" stroke-linecap="round"/>${eyes(295)}
<path d="M274 328q26 24 52 0" fill="none" stroke="#8d2f2a" stroke-width="6" stroke-linecap="round"/><circle cx="228" cy="326" r="6" fill="#ffcf4a"/><circle cx="372" cy="326" r="6" fill="#ffcf4a"/>`;

export const avatar = (who) => `<svg class="face" viewBox="190 160 220 220" aria-hidden="true">${who === 'mum' ? mumHead : kidHead}</svg>`;

const shape = 'M300 62C368 112 450 128 516 128V322C516 452 412 536 300 582C188 536 84 452 84 322V128C150 128 232 112 300 62z';

/** Child behind a shield. `id` keeps gradient ids unique when it is used twice on a page. */
export const shieldKid = (id, around = '') => `<svg class="kid" viewBox="-60 20 720 590" aria-hidden="true">
<defs><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#25a48c"/><stop offset="1" stop-color="#0a5f52"/></linearGradient>
<clipPath id="${id}c"><path d="${shape}" transform="translate(300 322) scale(.9) translate(-300 -322)"/></clipPath></defs>
<path class="aura" d="${shape}" fill="none" stroke="#fff" stroke-width="10"/>
<path d="${shape}" fill="#fff"/><path d="${shape}" fill="url(#${id}a)" transform="translate(300 322) scale(.95) translate(-300 -322)"/>
<g clip-path="url(#${id}c)"><path d="M60 40h240v560H60z" fill="#fff" opacity=".09"/>
<path d="M180 620c-6-150 40-218 120-218s126 68 120 218z" fill="#ffcf4a"/><path d="M340 408c56 22 84 92 80 212h-46c8-90 0-160-34-212z" fill="#e8b22e"/>
<path d="M252 372h96v40c-20 34-76 34-96 0z" fill="#8f5532"/><path d="M238 408c24 42 100 42 124 0l14 14c-30 52-122 52-152 0z" fill="#fff1bf"/>
<path d="M226 424c-10 50-12 110-8 190h26c-4-80-2-130 4-176zM374 424c10 50 12 110 8 190h-26c4-80 2-130-4-176z" fill="#e2694c"/>
${kidHead}
<path d="M196 520c10 44 34 50 70 32M404 520c-10 44-34 50-70 32" fill="none" stroke="#f3bd35" stroke-width="42" stroke-linecap="round"/>
<rect x="262" y="468" width="76" height="108" rx="13" fill="#10192b"/><rect x="268" y="474" width="64" height="96" rx="8" fill="#26344f"/><circle cx="282" cy="489" r="7" fill="#7d8aa3"/>
<circle cx="264" cy="546" r="19" fill="#b0703f"/><circle cx="336" cy="546" r="19" fill="#b0703f"/></g>
${around}</svg>`;

// Each app tile drifts towards the shield, hits it and bounces off.
const tile = (x, y, dx, dy, fill, icon, delay) => `<g transform="translate(${x} ${y})"><g class="tile" style="--x:${dx}px;--y:${dy}px;--d:${delay}s"><rect x="-41" y="-37" width="82" height="82" rx="23" fill="#07463e" opacity=".18"/><rect x="-41" y="-41" width="82" height="82" rx="23" fill="${fill}"/>${icon}</g></g>
<g transform="translate(${x + dx * 1.85} ${y + dy * 1.85})"><path class="spark" style="--d:${delay}s" d="M0-24V-11M0 24V11M-24 0H-11M24 0H11M-17-17l9 9M17 17l-9-9M17-17l-9 9M-17 17l9-9" stroke="#ffcf4a" stroke-width="6" stroke-linecap="round"/></g>`;
const w = 'fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';

export const heroArt = shieldKid('h', [
  tile(20, 92, 30, 18, '#7a5cf0', `<path d="M-22-18h44v30H-4l-12 11V12h-6z" fill="#fff"/><path d="M-6-8q6-7 11-1 1 5-5 8M0 5v.500" fill="none" stroke="#7a5cf0" stroke-width="4.500" stroke-linecap="round"/>`, 0),
  tile(588, 84, -34, 20, '#ee4d7a', `<path d="M0 20C-34-4-20-24-7-20q5 1 7 7 2-6 7-7C20-24 34-4 0 20z" fill="#fff"/>`, 2.2),
  tile(-8, 318, 32, 0, '#e2482f', `<path d="M-11-18L19 0-11 18z" fill="#fff"/>`, 4.4),
  tile(612, 306, -34, 0, '#10192b', `<path d="M-22-18h44v30H4L-8 23V12h-14z" fill="#fff"/><path d="M-11-10l8 4M11-10l-8 4M-9 5q9-8 18 0" fill="none" stroke="#c5281c" stroke-width="4" stroke-linecap="round"/>`, 1.1),
  tile(48, 520, 34, -20, '#0a72d8', `<rect x="-21" y="-12" width="42" height="30" rx="9" fill="#fff"/><path d="M0-12v-9" ${w}/><circle cx="-8" cy="2" r="4" fill="#0a72d8"/><circle cx="8" cy="2" r="4" fill="#0a72d8"/><path d="M-6 11H6" stroke="#0a72d8" stroke-width="3"/>`, 3.3),
  tile(556, 522, -34, -20, '#e88300', `<path d="M-14-13h28q12 0 13 17t-10 13L8 8H-8l-9 9q-11 4-10-13t13-17z" fill="#fff"/><path d="M-12-6V4M-17-1h10" stroke="#e88300" stroke-width="4"/><circle cx="11" cy="-3" r="3" fill="#e88300"/><circle cx="16" cy="3" r="3" fill="#e88300"/>`, 5.5),
].join(''));

const tree = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 50V-8" stroke="#5a3b28" stroke-width="8"/><g class="sway"><path d="M0 12c-36 0-37-44-12-58 1-34 47-34 48 0-12-34-12-34 0 0 24 14 0 58-36 58z" fill="#0f7d6c"/><circle cx="-14" cy="-26" r="17" fill="#2a9a84"/></g></g>`;

export const scene = `<svg class="cloud c1" viewBox="0 0 200 70" aria-hidden="true"><path d="M30 66a26 26 0 0 1 4-52 40 40 0 0 1 74-2 30 30 0 0 1 46 14 21 21 0 0 1 12 40z" fill="#fff"/></svg><svg class="cloud c2" viewBox="0 0 200 70" aria-hidden="true"><path d="M30 66a26 26 0 0 1 4-52 40 40 0 0 1 74-2 30 30 0 0 1 46 14 21 21 0 0 1 12 40z" fill="#fff"/></svg>
<svg class="scene" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fd0bb"/><stop offset="1" stop-color="#6dbda5"/></linearGradient><linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3fa48b"/><stop offset="1" stop-color="#2a8d76"/></linearGradient><linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0f7d6c"/><stop offset="1" stop-color="#07463e"/></linearGradient></defs>
<path d="M0 190C160 120 300 130 470 180S800 80 980 130s300 60 460-30v360H0z" fill="#bfe6d8"/><path d="M0 250c190-70 360-40 540-10s320-70 520-40 260 50 380 0v260H0z" fill="url(#h1)"/><path d="M0 330c220-90 420-50 620-20s360-70 820-10v160H0z" fill="url(#h2)"/>
<g fill="#fff" stroke="#fff"><ellipse cx="265" cy="326" rx="135" ry="36" fill-opacity=".2" stroke-width="3"/><ellipse class="zone" cx="265" cy="326" rx="135" ry="36" fill="none" stroke-width="3"/><ellipse cx="680" cy="316" rx="150" ry="36" fill-opacity=".2" stroke-width="3"/><ellipse class="zone late" cx="680" cy="316" rx="150" ry="36" fill="none" stroke-width="3"/></g>
<path d="M292 338C380 384 490 374 612 330" fill="none" stroke="#ffe9a8" stroke-width="20" stroke-linecap="round"/><path d="M292 338C380 384 490 374 612 330" fill="none" stroke="#0d7566" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 13"/>
<g transform="translate(14 8)"><path d="M204 160h20v70h-20z" fill="#c4523a"/><path d="M200 154h28v10h-28z" fill="#9f3d29"/><path d="M190 236h110v88H190z" fill="#fff6df"/><path d="M262 236h38v88h-38z" fill="#ecd9ae"/><path d="M174 240l71-60 71 60z" fill="#e2694c"/><path d="M245 180l71 60h-50z" fill="#c4523a"/><path d="M212 276h28v48h-28z" fill="#0d7566"/><path d="M270 262h20v22h-20z" fill="#ffcf4a"/></g>
<g transform="translate(-118 22)"><path d="M700 214h200v82H700z" fill="#fff6df"/><path d="M850 214h50v82h-50z" fill="#ecd9ae"/><path d="M764 176h72v120h-72z" fill="#ffcf4a"/><path d="M816 176h20v120h-20z" fill="#e8b22e"/><path d="M754 180l46-34 46 34z" fill="#0d7566"/><circle cx="798" cy="200" r="12" fill="#fff"/><path d="M798 193v7l5 3" stroke="#10192b" stroke-width="2.500" fill="none"/><path d="M786 258h26v38h-26z" fill="#07564a"/><path d="M714 232h16v20h-16zM738 232h16v20h-16zM858 232h14v20h-14zM878 232h14v20h-14zM714 264h16v20h-16zM738 264h16v20h-16z" fill="#3fa48b"/><path d="M800 146v-34" stroke="#10192b" stroke-width="3"/><path class="flag" d="M801 112l30 8-30 9z" fill="#e2694c"/></g>
${tree(440, 280)}${tree(860, 268)}${tree(1290, 290)}
<g class="walk"><ellipse cx="504" cy="362" rx="24" ry="5" fill="#07564a" opacity=".35"/><path class="leg" d="M499 328l-1 31" stroke="#10192b" stroke-width="8" stroke-linecap="round"/><path class="leg two" d="M508 328l1 31" stroke="#10192b" stroke-width="8" stroke-linecap="round"/><path d="M488 296q0-12 15-12t15 12v38h-30z" fill="#ffcf4a"/><rect x="476" y="292" width="17" height="32" rx="7" fill="#e2694c"/><circle cx="504" cy="268" r="15" fill="#b0703f"/><path d="M488 268q-2-20 17-19 15 1 15 13-14 0-20-4-2 8-12 10z" fill="#2a1a14"/></g>
<path d="M0 425c260-60 520-10 760-14s440-40 680 4v60H0z" fill="url(#h3)"/></svg>`;
