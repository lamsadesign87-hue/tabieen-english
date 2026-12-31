import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { pageSrc } from '../components/PageViewer.jsx';

const TOTAL = 41;
const parts = [[1, 'الوحدة 6'], [7, 'مراجعة 4'], [8, 'مراجعة 5'], [9, 'مراجعة 6'], [10, 'نموذج 4–6'], [13, 'الوحدة 7'], [17, 'الوحدة 8'], [23, 'مراجعة 7'], [24, 'مراجعة 8'], [25, 'نموذج 7–9'], [28, 'الوحدة 9'], [32, 'الوحدة 10'], [37, 'ورقة عمل'], [38, 'مراجعة 9'], [39, 'مراجعة 10'], [40, 'مراجعة عامة']];

export default function Book() {
  const [params, setParams] = useSearchParams();
  const [p, setP] = useState(() => Math.min(TOTAL, Math.max(1, parseInt(params.get('p'), 10) || 1)));
  const go = (n) => {
    const next = Math.min(TOTAL, Math.max(1, n));
    setP(next);
    setParams({ p: next }, { replace: true });
  };
  return (
    <>
      <h1>الرزمة كاملة</h1>
      <div className="actions">{parts.map(([n, label]) => <button type="button" key={n} className="chip" onClick={() => go(n)}>{label}</button>)}</div>
      <div className="actions center pager">
        <button type="button" className="btn ghost" disabled={p === 1} onClick={() => go(p - 1)}>السابقة</button>
        <label>صفحة <select value={p} onChange={(e) => go(Number(e.target.value))}>{Array.from({ length: TOTAL }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select> من {TOTAL}</label>
        <button type="button" className="btn" disabled={p === TOTAL} onClick={() => go(p + 1)}>التالية</button>
      </div>
      <figure className="book-page">
        <img src={pageSrc(p)} alt={`صفحة ${p} من ملف الرزمة`} width="1000" height="1414" />
        <figcaption><a href={pageSrc(p)} target="_blank" rel="noreferrer">فتح الصورة بالحجم الكامل</a></figcaption>
      </figure>
    </>
  );
}
