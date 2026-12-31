import { useState } from 'react';
import Question from './Question.jsx';
import { grade } from '../lib.js';
import examples from '../data/examples.js';

export default function Exercise({ group }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const items = group.items;
  const allChecked = items.every((_, i) => checked[i]);
  const done = items.filter((_, i) => checked[i]);
  const score = items.filter((it, i) => checked[i] && grade(it, answers[i]) === true).length;

  return (
    <section className="card exercise" id={group.id}>
      <header>
        <h3 className="en" dir="ltr" lang="en">{group.title}</h3>
        <p>{group.ar}{group.repeat ? ' (مكرر)' : ''}</p>
      </header>
      {examples[group.id] && (
        <div className="examples en" dir="ltr" lang="en">{examples[group.id].map((line) => <p key={line}>{line}</p>)}</div>
      )}
      {group.bank && (
        <ul className="bank" dir="ltr" lang="en" aria-label="صندوق الكلمات">
          {group.bank.map((w) => <li key={w}>{w}</li>)}
        </ul>
      )}
      <ol className="questions">
        {items.map((item, i) => (
          <div key={i} className="q-wrap">
            <Question
              item={item} n={i + 1} answer={answers[i]} checked={!!checked[i]}
              setAnswer={(v) => setAnswers((a) => ({ ...a, [i]: v }))}
            />
            {!checked[i] && (
              <button type="button" className="link check-one" onClick={() => setChecked((c) => ({ ...c, [i]: true }))}>
                {item.type === 'op' ? 'أظهر الإجابة المقترحة' : 'تحقّق من السؤال'}
              </button>
            )}
          </div>
        ))}
      </ol>
      <div className="actions">
        {!allChecked && (
          <button type="button" className="btn" onClick={() => setChecked(Object.fromEntries(items.map((_, i) => [i, true])))}>
            صحّح الكل
          </button>
        )}
        {done.length > 0 && (
          <>
            <button type="button" className="btn ghost" onClick={() => { setAnswers({}); setChecked({}); }}>أعد المحاولة</button>
            <strong className="score">النتيجة: {score} من {items.length}</strong>
          </>
        )}
      </div>
    </section>
  );
}
