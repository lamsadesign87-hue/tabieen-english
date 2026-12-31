import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { testableUnits, worksheets, worksheetById, buildUnitTest, buildFinalExam, unitById } from '../data/index.js';
import Exam from '../components/Exam.jsx';
import { load } from '../lib.js';
import NotFound from './NotFound.jsx';

export function ExamList() {
  const results = load('results', {});
  const card = (key, title, text) => (
    <Link key={key} to={`/exams/${key}`} className="card tile">
      <b>{title}</b><span>{text}</span>
      {results[key] !== undefined && <small>أفضل نتيجة: {results[key]}%</small>}
    </Link>
  );
  return (
    <>
      <h1>الاختبارات</h1>
      <section className="card final">
        <h2>الاختبار النهائي الشامل</h2>
        <p>يحاكي ترتيب النماذج المدرسية: قراءة، ثم مفردات، ثم لغة، ثم كتابة. تتغير الأسئلة في كل محاولة.</p>
        {results.final !== undefined && <p>أفضل نتيجة: <b>{results.final}%</b></p>}
        <Link className="btn big" to="/exams/final">ابدأ الاختبار النهائي</Link>
      </section>
      <h2>اختبارات الوحدات</h2>
      <div className="grid">
        {testableUnits.map((id) => card(`unit-${id}`, `الوحدة ${id}`, unitById(id)?.titleAr ?? 'من أسئلة ورقة المراجعة'))}
      </div>
      <p>لاختبارات التعبير، افتح <Link to="/writing">قسم التعبير والكتابة</Link>.</p>
      <h2>النماذج المدرسية من الرزمة</h2>
      <div className="grid">{worksheets.filter((w) => w.exam).map((w) => card(w.id, w.titleAr, w.title))}</div>
    </>
  );
}

function build(key) {
  if (key === 'final') return { title: 'الاختبار النهائي الشامل', sections: buildFinalExam() };
  const m = key.match(/^unit-(\d+)$/);
  if (m && testableUnits.includes(Number(m[1]))) return { title: `اختبار الوحدة ${m[1]}`, sections: buildUnitTest(Number(m[1])) };
  const w = worksheetById(key);
  if (w?.exam) {
    return {
      title: w.titleAr,
      sections: w.sections.map((s) => ({ title: s.ar.length < 40 ? `${s.ar}` : 'الكتابة', note: s.ar.length < 40 ? s.title : s.ar, reading: s.reading, items: s.items.map((it) => ({ ...it, bank: s.bank })) })),
    };
  }
  return null;
}

export default function ExamPage() {
  const { key } = useParams();
  const [round, setRound] = useState(0);
  return <ExamRun key={`${key}-${round}`} examKey={key} onRestart={() => { setRound(round + 1); window.scrollTo(0, 0); }} />;
}

function ExamRun({ examKey, onRestart }) {
  const [exam] = useState(() => build(examKey));
  if (!exam) return <NotFound />;
  return (
    <>
      <p><Link to="/exams">كل الاختبارات</Link></p>
      <h1>{exam.title}</h1>
      <p className="muted">يظهر التصحيح والإجابات الصحيحة فور تسليم الاختبار.</p>
      <Exam examKey={examKey} sections={exam.sections} onRestart={onRestart} />
    </>
  );
}
