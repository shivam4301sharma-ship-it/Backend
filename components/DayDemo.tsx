'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { END, HOME, METRES, SCHOOL, START, dur, events, hhmm, moment, route, type Blocked, type Event } from '@/lib/day';
import { Avatar } from './Cartoons';
import { Compat, List, Phone } from './Parts';
import { useOffscreen } from './useOffscreen';

// A made-up pattern that looks like a QR code. It doesn't open anything.
const N = 25, corners = [[0, 0], [N - 7, 0], [0, N - 7]];
const dots = (() => {
  let seed = 7, d = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const eye = corners.some(([a, b]) => x >= a - 1 && x <= a + 7 && y >= b - 1 && y <= b + 7);
    if (!eye && seed / 2147483648 > 0.52) d += `M${x} ${y}h1v1h-1z`;
  }
  return d;
})();
const Qr = () => (
  <svg viewBox="-1 -1 27 27" className="qr" role="img" aria-label="Example QR code" shapeRendering="crispEdges"><path d={dots} />
    {corners.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y}h7v7h-7zm1 1v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`} fillRule="evenodd" />)}</svg>
);

const Zone = ({ at: [x, y], r, label }: { at: [number, number]; r: number; label: string }) => (
  <><circle cx={x} cy={y} r={r} fill="#0d7566" fillOpacity=".16" stroke="#0d7566" strokeWidth="2" /><text x={x} y={y + 26}>{label}</text></>
);
const Map = ({ pos, t, radius }: { pos: [number, number]; t: number; radius: number }) => (
  <svg className="map" viewBox="0 0 270 270" role="img" aria-label="Sample map showing home, school and Aarav’s position">
    <path d="M0 0h270v270H0z" fill="#eaf0ea" /><path d="M150 180h100v70H150zM14 20h76v54H14z" fill="#cbe8cd" /><path d="M-5 236C80 200 60 130 140 110S230 60 275 58" fill="none" stroke="#fff" strokeWidth="15" /><path d="M120-5C110 90 190 130 180 275M-5 120H275" fill="none" stroke="#fff" strokeWidth="9" /><path d="M225-5c-14 60 30 80 50 88v-88z" fill="#bfe1ee" />
    <Zone at={HOME} r={30} label="Home" /><Zone at={SCHOOL} r={radius / METRES} label="School" /><text x="205" y="236">Park</text>
    <path d="M46 208l9-8 9 8v9H46z" fill="#e2694c" /><path d="M186 74l9-7 9 7v10h-18z" fill="#b77a00" />
    <polyline points={[...route.filter(([m]) => m < t).map(([, q]) => q.join()), pos.join()].join(' ')} fill="none" stroke="#0d7566" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
    <g transform={`translate(${pos[0]} ${pos[1]})`}><circle r="17" fill="#34309c" opacity=".2" /><circle r="12" fill="#c9d0ff" stroke="#fff" strokeWidth="3" /><text y="4.500" className="pinname">A</text></g>
  </svg>
);
const Events = ({ items, className }: { items: Event[]; className: string }) => (
  <ul className={className}>{items.map((e) => <li key={`${e.t}${e.text}`}><em className={`tier ${e.tier}`}>{e.tag}</em><span>{e.text}</span><small>{hhmm(e.t)}</small></li>)}</ul>
);

const steps = [['scan', 'Scan the code'], ['agree', 'Child agrees'], ['live', 'See the day']] as const;
const views = [['map', 'Map'], ['apps', 'Apps'], ['alerts', 'Alerts']] as const;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function DayDemo() {
  const [step, setStep] = useState<'scan' | 'agree' | 'live'>('scan');
  const [scanning, setScanning] = useState(false);
  const [view, setView] = useState<'map' | 'apps' | 'alerts'>('map');
  const [t, setT] = useState(450);
  const [radius, setRadius] = useState(200);
  const [blocked, setBlocked] = useState<Blocked>({});
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ref, off] = useOffscreen<HTMLDivElement>();
  const playBtn = useRef<HTMLButtonElement>(null), scanBtn = useRef<HTMLButtonElement>(null);
  const moved = useRef(false); // only move focus after the visitor has pressed something

  const all = useMemo(() => events(radius, blocked), [radius, blocked]);
  const m = moment(t, radius, blocked, all);
  const ended = t >= END;

  useEffect(() => {
    if (!scanning) return;
    const id = setTimeout(() => { setScanning(false); setStep('agree'); }, calm() ? 0 : 1400);
    return () => clearTimeout(id);
  }, [scanning]);
  useEffect(() => {
    if (!playing || ended || off) return;
    const id = setInterval(() => setT((x) => Math.min(END, x + 2)), 60);
    return () => clearInterval(id);
  }, [playing, ended, off]);
  useEffect(() => {
    if (!moved.current) return;
    if (step === 'live') playBtn.current?.focus({ preventScroll: true });
    if (step === 'scan') scanBtn.current?.focus({ preventScroll: true });
  }, [step]);

  const connect = () => { moved.current = true; setStep('live'); setPlaying(!calm()); };
  const play = () => { if (ended) { setT(START); setPlaying(true); } else setPlaying(!playing); };
  const restart = () => { setStep('scan'); setView('map'); setT(450); setRadius(200); setBlocked({}); setPaused(false); setPlaying(false); };
  const toggle = (name: string) => setBlocked(({ [name]: was, ...rest }) => (was != null ? rest : { ...rest, [name]: t }));

  const status = scanning ? 'Scanning…' : {
    scan: 'Press “Scan the code” on your phone to begin.',
    agree: 'Now press “OK, connect” on your child’s phone.',
    live: 'Connected. Drag the slider, or change the radius around school.',
  }[step];

  return (
    <section className="demo mint" id="demo"><div className="wrap">
      <h2>Scan once, then see their day</h2>
      <p className="lead">Connect the two phones and follow Aarav from breakfast to bedtime. It’s a working example, so press everything.</p>
      <ol className="crumbs" aria-label="Progress">{steps.map(([id, text]) => <li key={id} className={id === step ? 'on' : ''}>{text}</li>)}</ol>
      <div className="demogrid" data-at={step} ref={ref}>
        <div className="dparent"><p className="who"><Avatar who="mum" />Your phone</p>
          <Phone label="Parent’s phone">
            {step === 'scan' && <><h3>Add a phone</h3><p>Point your camera at the code on Aarav’s phone.</p><div className={`finder${scanning ? ' scanning' : ''}`}><Qr /><i /></div><button ref={scanBtn} type="button" className="btn" disabled={scanning} onClick={() => setScanning(true)}>Scan the code</button></>}
            {step === 'agree' && <><h3>Code scanned</h3><p>Aarav is reading what you’ll be able to see. Nothing is switched on until this step is done.</p><div className="emptyreq">Waiting for Aarav’s phone</div></>}
            {step === 'live' && <>
              <div className="phead"><span className="ava">A</span><div><b>Aarav, 12</b><small className="good">Battery {m.battery}%</small></div><button type="button" className="pill dark" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Resume' : 'Pause'}</button></div>
              <div className="dtabs" role="group" aria-label="Parent app screens">{views.map(([id, text]) => <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{text}{id === 'alerts' && m.alerts.length > 0 && ` (${m.alerts.length})`}</button>)}</div>
              {view === 'map' && <><Map pos={m.pos} t={t} radius={radius} /><div className="card"><b>{m.place}</b><small>{m.since}</small></div></>}
              {view === 'apps' && <><div className="card"><div className="row"><small>Screen time today</small><small>Limit 2h</small></div><strong className="big">{dur(m.total)}</strong><div className="bar"><i style={{ width: `${Math.min(100, m.total / 1.2)}%` }} /></div></div>
                {m.usage.map((a) => <div key={a.name} className="card row"><div><b>{a.name}</b><small>{a.amount}</small><small>{a.when}</small></div>{a.limit > 0 && <button type="button" className="mini2" aria-label={`${a.off ? 'Allow' : 'Block'} ${a.name}`} onClick={() => toggle(a.name)}>{a.off ? 'Allow' : 'Block'}</button>}</div>)}</>}
              {view === 'alerts' && (m.alerts.length ? <Events className="alertlist" items={m.alerts} /> : <div className="emptyreq">No alerts so far today.</div>)}
            </>}
          </Phone></div>
        <div className="dpanel"><p className="dstatus" role="status">{status}</p>
          {step === 'live' && <div>
            <div className="dtime"><strong>{hhmm(t)}</strong><button ref={playBtn} type="button" className="btn small" onClick={play}>{ended ? 'Play again' : playing ? 'Pause the day' : 'Play the day'}</button></div>
            <label htmlFor="d-t">Move through the day</label><input type="range" id="d-t" min={START} max={END} value={t} aria-valuetext={hhmm(t)} onChange={(e) => { setPlaying(false); setT(Number(e.target.value)); }} />
            <div className="hours" aria-hidden="true"><span>07:00</span><span>14:15</span><span>21:30</span></div>
            <label htmlFor="d-r">Radius around school: <b>{radius} m</b></label><input type="range" id="d-r" min="100" max="500" step="50" value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
            <p className="note">A wider circle tells you sooner. In the app you can go from 100 m to 5 km, or draw the area yourself.</p>
            <h3>What you were told</h3>{m.past.length ? <Events className="daylog" items={m.past.slice(0, 5)} /> : <p className="daylog">Nothing yet. Press play or move the slider.</p>}
            <button type="button" className="text" onClick={restart}>Start again</button></div>}
        </div>
        <div className="dchild"><p className="who"><Avatar who="kid" />Your child’s phone</p>
          <Phone label="Child’s phone">
            {step === 'scan' && <><h3>Hi Aarav</h3><p>Show this code to your parent to connect your phones.</p><Qr /><p className="code"><small>Or read out this code</small><b>482 917</b></p></>}
            {step === 'agree' && <><h3>What your parents will see</h3><List className="yes" items={['Where this phone is', 'How long you use each app', 'A short piece of a message, only if it looks unsafe']} /><p><b>Never</b> your full chats, photos or passwords.</p><button type="button" className="btn" onClick={connect}>OK, connect</button></>}
            {step === 'live' && <>
              <div className="phead"><div><b>Hi Aarav</b><small>{m.mode}</small></div><b>{hhmm(t)}</b></div>
              <div className="card center2"><svg viewBox="0 0 120 120" width="132" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8e8" strokeWidth="11" /><circle cx="60" cy="60" r="50" fill="none" stroke="#0d7566" strokeWidth="11" strokeLinecap="round" pathLength="100" strokeDasharray={`${m.left / 1.2} 100`} transform="rotate(-90 60 60)" /></svg><div className="ringtext"><b>{dur(m.left)}</b><small>left today</small></div></div>
              <div className="card"><small>Right now</small><b>{paused ? 'Paused by Mum. Calls still work.' : m.now}</b></div><div className="card row l"><i className="dot" /><span>Your location is shared with Mum and Dad</span></div></>}
          </Phone></div>
      </div>
      <p className="note">Sample child, places and times. Message checks work on Android only. <Compat>See what works on iPhone</Compat>.</p>
    </div></section>
  );
}
