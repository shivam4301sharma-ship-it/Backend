'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import { presets } from '@/lib/data';

export default function AgeTabs() {
  const [on, setOn] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (on + step + presets.length) % presets.length;
    setOn(next);
    tabs.current[next]?.focus();
  };
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Age" onKeyDown={move}>
        {presets.map((p, i) => <button key={p.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`t-${p.id}`} aria-controls={`p-${p.id}`} aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>{p.label}</button>)}
      </div>
      {presets.map((p, i) => (
        <div key={p.id} className="preset" role="tabpanel" id={`p-${p.id}`} aria-labelledby={`t-${p.id}`} hidden={i !== on}><p>{p.line}</p>
          <dl>{Object.entries(p.rows).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>))}
    </>
  );
}
