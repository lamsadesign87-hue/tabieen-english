import { Link, useParams } from 'react-router-dom';
import { worksheets, worksheetById, readingById } from '../data/index.js';
import Exercise from '../components/Exercise.jsx';
import PageViewer from '../components/PageViewer.jsx';
import Passage from '../components/Passage.jsx';
import NotFound from './NotFound.jsx';

export function WorksheetList() {
  return (
    <>
      <h1>أوراق المراجعة والنماذج</h1>
      <p className="muted">بترتيبها في الرزمة. الإجابات النموذجية من إعداد الموقع لأن الرزمة لا تتضمن مفتاح إجابة.</p>
      <div className="grid">
        {worksheets.map((w) => (
          <Link key={w.id} to={`/worksheets/${w.id}`} className="card tile">
            <b>{w.titleAr}</b><span className="en" dir="ltr">{w.title}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

export default function Worksheet() {
  const { id } = useParams();
  const w = worksheetById(id);
  if (!w) return <NotFound />;
  return (
    <div key={id}>
      <p><Link to="/worksheets">كل الأوراق</Link></p>
      <h1>{w.titleAr}</h1>
      <p className="en" dir="ltr">{w.title}</p>
      <PageViewer pages={w.pages} />
      {w.exam && <p className="notice">لحل هذا النموذج في وضع الاختبار (تصحيح بعد التسليم): <Link to={`/exams/${w.id}`}>ابدأ الاختبار</Link></p>}
      {w.sections.map((s) => (
        <div key={s.id}>
          {s.reading && <section className="card"><Passage reading={readingById(s.reading)} /></section>}
          <Exercise group={s} />
        </div>
      ))}
    </div>
  );
}
