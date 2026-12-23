'use client';
import { useState } from 'react';
import { Avatar, ShieldKid } from './Cartoons';
import { useOffscreen } from './useOffscreen';

// Kept to what the app really does on each phone.
const risks = [
  { name: 'A stranger in a game', from: 'sky_runner22', text: 'add me on snap, dont tell ur parents ok', stamp: 'Checked on the phone', tier: 'urg', tag: 'Urgent', title: 'A stranger asked Aarav to keep a secret', body: 'You’re told right away, with the message, the reason and how to talk about it.', works: 'Android' },
  { name: 'Bullying in a group chat', from: 'Class group', text: 'nobody wants u here lol', stamp: 'Checked on the phone', tier: 'rev', tag: 'Review', title: 'Mean comments in class group', body: 'It’s in your daily summary, with a short guide to help Aarav open up.', works: 'Android' },
  { name: 'A social app you blocked', from: 'Social app', text: 'Tap to open', stamp: 'Blocked', tier: 'inf', tag: 'Blocked', title: 'The app and its website stay closed', body: 'Aarav sees why, and can ask you for access with a reason.', works: 'Android and iPhone' },
  { name: 'An AI companion', from: 'AI companion', text: 'Stay and talk to me a bit longer?', stamp: 'Time’s up', tier: 'inf', tag: 'Limit', title: 'Today’s 30 minutes are used', body: 'You choose for each AI app: allow it, limit it or block it.', works: 'Android and iPhone' },
  { name: 'Scrolling after bedtime', from: 'Video app', text: 'Up next: 24 new videos for you', stamp: 'Asleep until 07:00', tier: 'inf', tag: 'Bedtime', title: 'Apps are paused until morning', body: 'Phone calls still work, and emergency calls are never blocked.', works: 'Android and iPhone' },
];

export default function Guard() {
  const [{ i, plays }, setPick] = useState({ i: 0, plays: 0 });
  const [ref, off] = useOffscreen<HTMLDivElement>();
  const r = risks[i];
  return (
    <div className={`guardgrid${off ? ' off' : ''}`} ref={ref}>
      <div className="risks" role="group" aria-label="Situations">
        {risks.map((x, n) => <button key={x.name} type="button" aria-pressed={n === i} onClick={() => setPick({ i: n, plays: plays + 1 })}>{x.name}</button>)}
      </div>
      {/* A new key restarts the animation each time a situation is picked */}
      <div className={`stage${plays ? ' play' : ''}`} key={plays}>
        <div className="msg"><b>{r.from}</b><span>{r.text}</span></div><strong className="stamp">{r.stamp}</strong><ShieldKid id="g" />
      </div>
      <div className="result"><div className="who"><Avatar who="mum" />What you get</div>
        <div className="card" aria-live="polite"><em className={`tier ${r.tier}`}>{r.tag}</em><h3>{r.title}</h3><p>{r.body}</p><p className="note">Works on {r.works}</p></div></div>
    </div>
  );
}
