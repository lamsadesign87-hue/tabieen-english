import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { readings, readingById, units, worksheets, readingActivities } from '../data/index.js';
import Passage from '../components/Passage.jsx';
import Exercise from '../components/Exercise.jsx';
import NotFound from './NotFound.jsx';

const unitLabel = (u) => (u === 'm2' ? 'نموذج 4–6' : u === 'm3' ? 'نموذج 7–9' : u === 'r' ? 'مراجعة عامة' : `الوحدة ${u}`);

// مجموعات أسئلة الرزمة المرتبطة بكل نص
function questionsFor(id) {
  const lessons = units.flatMap((u) => u.lessons).filter((l) => l.reading === id);
  const fromLessons = lessons.flatMap((l) => l.exercises.filter((g) => g.ctx && !g.repeat));
  const fromSheets = worksheets.flatMap((w) => {
    const first = w.sections.findIndex((s) => s.reading === id);
    return first < 0 ? [] : w.sections.filter((s) => s.section === 'reading');
  });
  return [...fromLessons, ...fromSheets];
}

export function ReadingList() {
  return (
    <>
      <h1>نصوص القراءة وأسئلتها</h1>
      <div className="grid">
        {readings.map((r) => (
          <Link key={r.id} to={`/reading/${r.id}`} className="card tile">
            <b className="en" dir="ltr">{r.title}</b>
            <span>{r.titleAr}</span>
            <small>{unitLabel(r.unit)}</small>
          </Link>
        ))}
      </div>
    </>
  );
}

export default function Reading() {
  const { id } = useParams();
  const r = readingById(id);
  return r ? <Text key={id} id={id} r={r} /> : <NotFound />;
}

function Text({ id, r }) {
  const [activities] = useState(() => readingActivities(r));
  return (
    <div>
      <p><Link to="/reading">كل النصوص</Link></p>
      <h1>{r.titleAr}</h1>
      <section className="card"><Passage reading={r} /></section>
      <p className="muted">الترجمة وتدريبات الكلمات والضمائر والترتيب من إعداد الموقع.{r.unit !== 'r' && typeof r.unit === 'number' && <> · <Link to={r.unit >= 6 ? `/units/${r.unit}` : `/worksheets/ws${r.unit}`}>الوحدة {r.unit}</Link></>}</p>
      {questionsFor(id).length > 0 && <h2>أسئلة الفهم من الرزمة</h2>}
      {questionsFor(id).map((g) => <Exercise key={g.id} group={g} />)}
      {r.quiz && <Exercise group={{ id: `quiz-${id}`, title: 'Check your understanding', ar: 'أسئلة إضافية من إعداد الموقع.', items: r.quiz }} />}
      <h2>تدريبات على النص</h2>
      {activities.map((g) => <Exercise key={g.id} group={g} />)}
    </div>
  );
}
