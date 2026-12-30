import { useState } from 'react';

const statements = [
  'I’m happy to work with other people.',
  'I go on trying even when things get difficult.',
  'If things go wrong, I feel I should try to put them right.',
  'I make sure I finish work at the right time.',
  'I’m happy to be the leader in a group.',
  'If something doesn’t work, I look for a better way.',
];
const jenny = [3, 4, 5, 4, 4, 3];
const qualities = [['Determined', [2, 4]], ['Flexible', [1, 6]], ['Responsible', [3, 5]]];

export default function Qualities() {
  const [mine, setMine] = useState({});
  const sum = (ids, get) => (ids.every((i) => get(i)) ? ids.reduce((t, i) => t + get(i), 0) : '—');
  return (
    <section className="card">
      <h3 className="en" dir="ltr">Chart 1 & 2: score yourself</h3>
      <p>‏5 = دائمًا ، 1 = أبدًا أو نادرًا.</p>
      <ol className="questions">
        {statements.map((s, i) => (
          <li className="q" key={s}>
            <div className="en" dir="ltr">{i + 1}. {s} <span className="muted">(Jenny: {jenny[i]})</span></div>
            <div className="choices" dir="ltr">
              {[5, 4, 3, 2, 1].map((v) => (
                <button type="button" key={v} className={mine[i + 1] === v ? 'choice picked' : 'choice'} aria-pressed={mine[i + 1] === v} onClick={() => setMine({ ...mine, [i + 1]: v })}>{v}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <table dir="ltr" className="en">
        <thead><tr><th>Personal quality</th><th>Statements</th><th>Jenny</th><th>You</th></tr></thead>
        <tbody>
          {qualities.map(([name, ids]) => (
            <tr key={name}><td>{name}</td><td>{ids.join(', ')}</td><td>{sum(ids, (i) => jenny[i - 1])}</td><td>{sum(ids, (i) => mine[i])}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
