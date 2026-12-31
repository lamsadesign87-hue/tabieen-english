import { blankOk, grade } from '../lib.js';
import Order from './Order.jsx';

// answer: قيمة الإجابة، checked: هل صُحّح السؤال
export default function Question({ item, n, answer, setAnswer, checked }) {
  const result = checked ? grade(item, answer) : undefined;
  const state = !checked ? '' : result === true ? 'ok' : result === false ? 'bad' : 'skip';

  return (
    <li className={`q ${state}`} data-type={item.type}>
      <div className="q-head">
        <span className="q-num">{n}</span>
        <div className="en q-text" dir="ltr" lang="en">
          {item.type === 'fb' ? <Blanks item={item} answer={answer} setAnswer={setAnswer} checked={checked} n={n} /> : item.q.replace(/^\d+[ab]?\.\s+/, '')}
        </div>
      </div>

      {(item.type === 'mc' || item.type === 'tf') && (
        <div className="choices" dir="ltr">
          {(item.type === 'tf' ? ['True', 'False'] : item.options).map((label, i) => {
            const value = item.type === 'tf' ? i === 0 : i;
            const cls = [
              'choice',
              answer === value ? 'picked' : '',
              checked && value === item.a ? 'right' : '',
              checked && answer === value && value !== item.a ? 'wrong' : '',
            ].join(' ');
            return (
              <button type="button" key={label} className={cls} disabled={checked} aria-pressed={answer === value} onClick={() => setAnswer(value)}>
                {label}
                {checked && value === item.a && <span aria-label="صحيح"> ✓</span>}
                {checked && answer === value && value !== item.a && <span aria-label="خطأ"> ✗</span>}
              </button>
            );
          })}
        </div>
      )}

      {(item.type === 'rw' || item.type === 'op') && (
        <textarea
          dir="ltr" lang="en" rows={item.type === 'op' && item.model.length > 120 ? 6 : 2}
          placeholder="Write your answer here…" aria-label={`إجابة السؤال ${n}`}
          value={answer?.text || ''} readOnly={checked}
          onChange={(e) => setAnswer({ text: e.target.value })}
        />
      )}

      {item.type === 'order' && <Order item={item} answer={answer} setAnswer={setAnswer} checked={checked} />}

      {checked && <Feedback item={item} answer={answer} result={result} setAnswer={setAnswer} />}
    </li>
  );
}

function Blanks({ item, answer, setAnswer, checked, n }) {
  const parts = item.q.split('___');
  const values = answer || [];
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <input
          className={checked ? (blankOk(values[i] || '', item.a[i]) ? 'blank right' : 'blank wrong') : 'blank'}
          value={values[i] || ''} readOnly={checked} autoCapitalize="off" autoComplete="off" spellCheck="false"
          aria-label={`فراغ ${i + 1} في السؤال ${n}`}
          onChange={(e) => {
            const next = [...values];
            next[i] = e.target.value;
            setAnswer(next);
          }}
        />
      )}
    </span>
  ));
}

function Feedback({ item, answer, result, setAnswer }) {
  const selfMark = (label) => (
    <div className="self">
      <span>{label}</span>
      <button type="button" className={answer?.self === true ? 'chip on' : 'chip'} onClick={() => setAnswer({ ...answer, self: true })}>إجابتي صحيحة</button>
      <button type="button" className={answer?.self === false ? 'chip on' : 'chip'} onClick={() => setAnswer({ ...answer, self: false })}>تحتاج مراجعة</button>
    </div>
  );
  let correct = null;
  if (item.type === 'fb') correct = item.a.map((x) => x.split('|')[0]).join('  —  ');
  if (item.type === 'rw') correct = item.a[0];
  if (item.type === 'op') correct = item.model;
  if (item.type === 'mc') correct = item.options[item.a];
  if (item.type === 'tf') correct = item.a ? 'True' : 'False';
  if (item.type === 'order') correct = item.tokens.join(item.tokens.some((t) => /[.!?]$/.test(t) && t.includes(' ')) ? '\n' : ' ');

  return (
    <div className="feedback" role="status">
      <b>{result === true ? 'إجابة صحيحة' : result === false ? 'إجابة غير صحيحة' : item.type === 'op' ? 'قارن إجابتك بالإجابة المقترحة' : 'لم تُجب'}</b>
      <div className="model" dir="ltr" lang="en">{correct}</div>
      {item.note && <div className="note">{item.note}</div>}
      {item.type === 'op' && selfMark('قيّم إجابتك:')}
      {item.type === 'rw' && result !== true && answer?.text?.trim() && selfMark('إن كانت صياغتك تؤدي المعنى نفسه بشكل سليم:')}
    </div>
  );
}
