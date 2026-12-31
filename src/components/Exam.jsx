import { useEffect, useMemo, useState } from 'react';
import Question from './Question.jsx';
import Passage from './Passage.jsx';
import { grade, save, load } from '../lib.js';
import { readingById } from '../data/index.js';

// sections: [{ title, reading?, note?, bank?, items }]
export default function Exam({ examKey, sections, onRestart }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (submitted) return undefined;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const flat = useMemo(() => sections.flatMap((s, si) => s.items.map((item, i) => ({ item, key: `${si}-${i}` }))), [sections]);
  const stats = (list) => {
    const auto = list.filter((x) => x.item.type !== 'op');
    return { total: auto.length, right: auto.filter((x) => grade(x.item, answers[x.key]) === true).length };
  };
  const total = stats(flat);
  const pct = total.total ? Math.round((total.right / total.total) * 100) : null;
  const open = flat.filter((x) => x.item.type === 'op');
  const answered = flat.filter((x) => grade(x.item, answers[x.key]) !== null || answers[x.key]?.text?.trim()).length;

  useEffect(() => {
    if (submitted && pct !== null) {
      const best = load('results', {});
      save('results', { ...best, [examKey]: Math.max(pct, best[examKey] ?? 0) });
    }
  }, [submitted, pct, examKey]);

  const submit = () => {
    if (answered < flat.length && !confirm) { setConfirm(true); return; }
    setSubmitted(true);
    setConfirm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  let n = 0;
  return (
    <div className="exam">
      {submitted ? (
        <div className="card result" role="status">
          {pct === null ? <h2>قارن إجاباتك بالإجابات المقترحة أدناه</h2> : (
            <>
              <h2>نتيجتك: {total.right} من {total.total} ({pct}%)</h2>
              <p>{pct >= 85 ? 'ممتاز، بارك الله فيك.' : pct >= 50 ? 'جيد. راجع الأسئلة المظللة بالأحمر ثم أعد المحاولة.' : 'تحتاج إلى مراجعة الدروس، ثم أعد الاختبار.'}</p>
              <ul className="breakdown">
                {sections.map((s, si) => {
                  const x = stats(flat.filter((f) => f.key.startsWith(`${si}-`)));
                  return x.total ? <li key={s.title}>{s.title}: <b>{x.right}/{x.total}</b></li> : null;
                })}
              </ul>
            </>
          )}
          {open.length > 0 && <p className="muted">الأسئلة المفتوحة والكتابة ({open.length}) لا تدخل في النسبة الآلية؛ قيّمها بمقارنتها بالإجابة المقترحة أو اعرضها على معلمك.</p>}
          <button type="button" className="btn" onClick={onRestart}>ابدأ من جديد</button>
        </div>
      ) : (
        <p className="timer">الوقت: <span dir="ltr">{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</span> · أُجيب {answered} من {flat.length}</p>
      )}

      {sections.map((s, si) => (
        <section className="card" key={s.title + si}>
          <h2>{s.title}</h2>
          {s.note && <p>{s.note}</p>}
          {s.reading && <Passage reading={readingById(s.reading)} translate={submitted} />}
          <ol className="questions">
            {s.items.map((item, i) => {
              n += 1;
              const key = `${si}-${i}`;
              return (
                <div key={key} className="q-wrap">
                  {item.hint && <div className="hint en" dir="ltr" lang="en">{item.hint}</div>}
                  {item.bank && <ul className="bank small" dir="ltr">{item.bank.map((w) => <li key={w}>{w}</li>)}</ul>}
                  <Question item={item} n={n} answer={answers[key]} checked={submitted} setAnswer={(v) => setAnswers((a) => ({ ...a, [key]: v }))} />
                </div>
              );
            })}
          </ol>
        </section>
      ))}

      {!submitted && (
        <div className="actions sticky">
          {confirm && <span className="warn">بقيت {flat.length - answered} أسئلة بلا إجابة. اضغط مرة أخرى للتسليم.</span>}
          <button type="button" className="btn big" onClick={submit}>{confirm ? 'تأكيد التسليم' : 'سلّم الاختبار'}</button>
        </div>
      )}
    </div>
  );
}
