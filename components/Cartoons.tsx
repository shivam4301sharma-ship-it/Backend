// Hand-drawn SVG characters. Icons are generic on purpose: no real app logos.
const eyes = (y: number) => (<g className="blink"><ellipse cx="272" cy={y} rx="8" ry="11" fill="#1c1410"/><ellipse cx="328" cy={y} rx="8" ry="11" fill="#1c1410"/><circle cx="275" cy={y - 4} r="3" fill="#fff"/><circle cx="331" cy={y - 4} r="3" fill="#fff"/></g>);

const kidHead = (<><g className="nod"><circle cx="222" cy="296" r="17" fill="#8f5532"/><circle cx="378" cy="296" r="17" fill="#8f5532"/>
<ellipse cx="300" cy="288" rx="79" ry="83" fill="#b0703f"/><path d="M345 220c36 30 42 96 6 138 40-22 50-110-6-138z" fill="#8f5532" opacity=".55"/>
<path d="M219 284c-14-70 26-108 84-108 56 0 92 38 77 106-8-22-18-34-34-42-26 14-62 12-86 0-20 8-34 22-41 44z" fill="#2a1a14"/><path d="M282 180c4-20 22-28 38-22-8 6-10 12-8 22z" fill="#2a1a14"/>
<path d="M258 270q14-10 27-2M315 268q14-8 27 2" fill="none" stroke="#2a1a14" strokeWidth="5" strokeLinecap="round"/>{eyes(295)}
<path d="M295 309q5 5 10 0" fill="none" stroke="#7d4728" strokeWidth="4" strokeLinecap="round"/><path d="M270 326q30 32 60 0z" fill="#fff" stroke="#6b2f20" strokeWidth="4" strokeLinejoin="round"/>
<circle cx="248" cy="322" r="11" fill="#e2694c" opacity=".35"/><circle cx="352" cy="322" r="11" fill="#e2694c" opacity=".35"/></g></>);

const mumHead = (<><path d="M208 400c-26-150 6-226 92-226s118 76 92 226z" fill="#3a2019"/><ellipse cx="300" cy="288" rx="74" ry="80" fill="#b97a4a"/>
<path d="M224 290c-4-66 30-100 78-100 46 0 78 34 74 100-10-36-34-58-64-66-26 26-58 34-88 66z" fill="#3a2019"/>
<path d="M258 272q14-9 27-2M315 270q14-7 27 2" fill="none" stroke="#3a2019" strokeWidth="4" strokeLinecap="round"/>{eyes(295)}
<path d="M274 328q26 24 52 0" fill="none" stroke="#8d2f2a" strokeWidth="6" strokeLinecap="round"/><circle cx="228" cy="326" r="6" fill="#ffcf4a"/><circle cx="372" cy="326" r="6" fill="#ffcf4a"/></>);

export const Avatar = ({ who }: { who: 'mum' | 'kid' }) => (<svg className="face" viewBox="190 160 220 220" aria-hidden="true">{who === 'mum' ? mumHead : kidHead}</svg>);

const shape = 'M300 62C368 112 450 128 516 128V322C516 452 412 536 300 582C188 536 84 452 84 322V128C150 128 232 112 300 62z';

/** Child behind a shield. `id` keeps gradient ids unique when it is used twice on a page. */
export const ShieldKid = ({ id }: { id: string }) => (<svg className="kid" viewBox="-60 20 720 590" aria-hidden="true">
<defs><linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#25a48c"/><stop offset="1" stopColor="#0a5f52"/></linearGradient>
<clipPath id={`${id}c`}><path d={shape} transform="translate(300 322) scale(.9) translate(-300 -322)"/></clipPath></defs>
<path className="aura" d={shape} fill="none" stroke="#fff" strokeWidth="10"/>
<path d={shape} fill="#fff"/><path d={shape} fill={`url(#${id}a)`} transform="translate(300 322) scale(.95) translate(-300 -322)"/>
<g clipPath={`url(#${id}c)`}><path d="M60 40h240v560H60z" fill="#fff" opacity=".09"/>
<path d="M180 620c-6-150 40-218 120-218s126 68 120 218z" fill="#ffcf4a"/><path d="M340 408c56 22 84 92 80 212h-46c8-90 0-160-34-212z" fill="#e8b22e"/>
<path d="M252 372h96v40c-20 34-76 34-96 0z" fill="#8f5532"/><path d="M238 408c24 42 100 42 124 0l14 14c-30 52-122 52-152 0z" fill="#fff1bf"/>
<path d="M226 424c-10 50-12 110-8 190h26c-4-80-2-130 4-176zM374 424c10 50 12 110 8 190h-26c4-80 2-130-4-176z" fill="#e2694c"/>
{kidHead}
<path d="M196 520c10 44 34 50 70 32M404 520c-10 44-34 50-70 32" fill="none" stroke="#f3bd35" strokeWidth="42" strokeLinecap="round"/>
<rect x="262" y="468" width="76" height="108" rx="13" fill="#10192b"/><rect x="268" y="474" width="64" height="96" rx="8" fill="#26344f"/><circle cx="282" cy="489" r="7" fill="#7d8aa3"/>
<circle cx="264" cy="546" r="19" fill="#b0703f"/><circle cx="336" cy="546" r="19" fill="#b0703f"/></g>
</svg>);

