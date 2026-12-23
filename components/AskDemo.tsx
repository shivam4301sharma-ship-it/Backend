'use client';
import { useEffect, useRef, useState } from 'react';
import { Avatar } from './Cartoons';
import { Phone } from './Parts';

type Stage = 'ask' | 'sent' | 'answered';

export default function AskDemo() {
  const [stage, setStage] = useState<Stage>('ask');
  const [minutes, setMinutes] = useState(30);
  const [reason, setReason] = useState('Science video for tomorrow');
  const [given, setGiven] = useState(0);
  const reset = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (stage === 'answered') reset.current?.focus({ preventScroll: true }); }, [stage]);

  const [title, text] = stage === 'ask' ? ['YouTube time is up', 'You used your 30 minutes for today.']
    : stage === 'sent' ? ['Request sent', 'Waiting for Mum or Dad to answer.']
    : given ? [`You got ${given} more minutes`, 'Mum said yes. YouTube is open again.']
    : ['Not this time', 'Mum said no. Your time resets tomorrow.'];
  const status = { ask: 'Start by sending the request from your child’s phone.', sent: 'Now answer on your phone.', answered: 'Your child sees the answer within seconds.' }[stage];

  return (
    <>
      <div className="duo">
        <div><p className="who"><Avatar who="kid" />Your child’s phone</p>
          <Phone label="Child’s phone" className="child">
            <div className="clock" aria-hidden="true"><svg viewBox="0 0 24 24" width="24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 7.500V12l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></div>
            <h3>{title}</h3><p>{text}</p>
            {stage === 'ask' && <div className="ask"><b>Ask for more time</b>
              <div className="opts">{[15, 30, 60].map((m) => <button key={m} type="button" aria-pressed={m === minutes} onClick={() => setMinutes(m)}>{m} min</button>)}</div>
              <label htmlFor="reason">Reason (optional)</label><input id="reason" maxLength={140} value={reason} onChange={(e) => setReason(e.target.value)} />
              <button type="button" className="btn" onClick={() => setStage('sent')}>Send to Mum and Dad</button></div>}
            <p>Calls, maps and school apps still work.</p>
          </Phone></div>
        <div className="link" aria-hidden="true" />
        <div><p className="who"><Avatar who="mum" />Your phone</p>
          <Phone label="Parent’s phone">
            <h3>Requests</h3><small>{stage === 'sent' ? 1 : 0} waiting · first parent to answer decides</small>
            {stage === 'sent'
              ? <div className="card request"><div className="row"><span><b>Aarav</b> · More time</span><small>Just now</small></div><b>{minutes} more minutes on YouTube</b>
                  <p className="quote">{reason.trim() ? `“${reason.trim()}”` : 'No reason given'}</p>
                  <div className="opts">{[15, 30, 60, 0].map((m) => <button key={m} type="button" className={m ? '' : 'deny'} onClick={() => { setGiven(m); setStage('answered'); }}>{m ? `${m}m` : 'Deny'}</button>)}</div></div>
              : <div className="emptyreq">{stage === 'ask' ? 'Nothing to answer right now.' : given ? `You gave Aarav ${given} more minutes.` : 'You said no this time.'}</div>}
            <div className="card dim"><div className="row"><span><b>Meera</b> · Website</span><small>13:10</small></div><b>healthline.com</b><small>Dad allowed it for 1 day</small></div>
          </Phone></div>
      </div>
      <p className="center"><span role="status">{status}</span> {stage !== 'ask' && <button ref={reset} type="button" className="text" onClick={() => setStage('ask')}>Start again</button>}</p>
    </>
  );
}
