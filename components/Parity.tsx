'use client';
import { useState } from 'react';
import { groups, status, type Status } from '@/lib/data';
import { PageHead } from './Parts';

const Cell = ({ s, label }: { s: Status; label: string }) => <td data-l={label}><span className={`st ${status[s][1]}`}>{status[s][0]}</span></td>;

export default function Parity() {
  const [diff, setDiff] = useState(false);
  const shown = groups.map((g) => ({ ...g, items: g.items.filter((x) => !diff || x.android !== x.ios) })).filter((g) => g.items.length);
  return (
    <>
      <PageHead title="What works on Android and iPhone" extra={
        <div className="seg" role="group" aria-label="Show">
          <button type="button" aria-pressed={!diff} onClick={() => setDiff(false)}>Everything</button>
          <button type="button" aria-pressed={diff} onClick={() => setDiff(true)}>Only the differences</button>
        </div>}>What matters is your child’s phone. You can use either kind yourself.</PageHead>
      <section><div className="wrap">
        <table className="parity"><thead><tr><th scope="col">Feature</th><th scope="col">Android 9+</th><th scope="col">iPhone, iOS 16+</th></tr></thead>
          {shown.map((g) => <tbody key={g.id}><tr className="gr"><th colSpan={3} scope="colgroup">{g.title}</th></tr>
            {g.items.map((x) => <tr key={x.name}><th scope="row">{x.name}{x.when === 'later' && <> <span className="soon">After launch</span></>}{x.note && <small>{x.note}</small>}</th><Cell s={x.android} label="Android" /><Cell s={x.ios} label="iPhone" /></tr>)}</tbody>)}
        </table>
        <p className="note">Planned for launch unless marked. Details can change if Apple or Google change their rules, and we’ll update this page when they do.</p></div></section>
    </>
  );
}
