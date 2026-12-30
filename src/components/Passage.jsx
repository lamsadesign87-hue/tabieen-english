import { useState } from 'react';
import PageViewer from './PageViewer.jsx';

export default function Passage({ reading }) {
  const [big, setBig] = useState(false);
  return (
    <div className="passage-box">
      <div className="passage-tools">
        <button type="button" className="chip" aria-pressed={big} onClick={() => setBig(!big)}>{big ? 'خط عادي' : 'خط أكبر'}</button>
      </div>
      <article className={big ? 'passage en big' : 'passage en'} dir="ltr" lang="en">
        <h4>{reading.title}</h4>
        {reading.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </article>
      <PageViewer pages={[reading.page]} label="صفحة النص الأصلية (بأرقام الأسطر والتسطير)" />
    </div>
  );
}
