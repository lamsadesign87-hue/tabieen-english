import { useState } from 'react';
import PageViewer from './PageViewer.jsx';
import extra from '../data/reading-extra.js';

// translate=false داخل الاختبارات حتى لا تظهر الترجمة أثناء الحل
export default function Passage({ reading, translate = true }) {
  const [big, setBig] = useState(false);
  const [tr, setTr] = useState(false);
  const ar = extra[reading.sameAs || reading.id]?.ar;
  return (
    <div className="passage-box">
      <div className="actions">
        <button type="button" className="chip" aria-pressed={big} onClick={() => setBig(!big)}>{big ? 'خط عادي' : 'خط أكبر'}</button>
        {translate && ar && <button type="button" className="chip" aria-pressed={tr} onClick={() => setTr(!tr)}>{tr ? 'إخفاء الترجمة' : 'عرض الترجمة العربية'}</button>}
      </div>
      <article className={['passage en', big && 'big', tr && 'bi'].filter(Boolean).join(' ')} dir="ltr" lang="en">
        <h4>{reading.title}</h4>
        {reading.paragraphs.map((p, i) => (
          <div key={i}>
            <p>{p}</p>
            {tr && ar?.[i] && <p className="tr" lang="ar">{ar[i]}</p>}
          </div>
        ))}
      </article>
      <PageViewer pages={[reading.page]} label="صفحة النص الأصلية (بأرقام الأسطر والتسطير)" />
    </div>
  );
}
