import { Link, NavLink, useParams } from 'react-router-dom';
import { units, unitById, worksheets, readings, grammarTopics } from '../data/index.js';
import writingTopics from '../data/writing.js';
import Exercise from '../components/Exercise.jsx';
import PageViewer from '../components/PageViewer.jsx';
import Passage from '../components/Passage.jsx';
import Qualities from '../components/Qualities.jsx';
import NotFound from './NotFound.jsx';

export function UnitsList() {
  return (
    <>
      <h1>الوحدات والدروس</h1>
      {units.map((u) => (
        <section key={u.id} className="card" style={{ '--accent': u.color }}>
          <h2><Link to={`/units/${u.id}`}>الوحدة {u.id}: <bdi className="en">{u.title}</bdi></Link></h2>
          <ul className="lesson-list">
            {u.lessons.map((l) => (
              <li key={l.n}><Link to={`/units/${u.id}/lesson/${l.n}`}>الدرس {l.n}: {l.titleAr}</Link></li>
            ))}
          </ul>
        </section>
      ))}
      <section className="card">
        <h2>الوحدتان 4 و5</h2>
        <p>تتضمن الرزمة لهما ورقتي مراجعة فقط: <Link to="/worksheets/ws4">ورقة الوحدة 4</Link> و<Link to="/worksheets/ws5">ورقة الوحدة 5</Link>.</p>
      </section>
    </>
  );
}

export default function UnitPage() {
  const { id, n } = useParams();
  const unit = unitById(id);
  if (!unit) return <NotFound />;
  const lesson = n ? unit.lessons.find((l) => String(l.n) === n) : null;
  if (n && !lesson) return <NotFound />;
  const sheets = worksheets.filter((w) => String(w.unit) === String(unit.id));
  const texts = readings.filter((r) => r.unit === unit.id);

  return (
    <div style={{ '--accent': unit.color }}>
      <header className="unit-head">
        <span className="unit-no">{unit.id}</span>
        <div>
          <h1 className="en" dir="ltr">{unit.title}</h1>
          <p>الوحدة {unit.id}: {unit.titleAr}</p>
        </div>
      </header>
      <nav className="tabs" aria-label="دروس الوحدة">
        <NavLink end to={`/units/${unit.id}`}>نظرة عامة</NavLink>
        {unit.lessons.map((l) => <NavLink key={l.n} to={`/units/${unit.id}/lesson/${l.n}`}>الدرس {l.n}</NavLink>)}
        <Link to={`/exams/unit-${unit.id}`}>اختبار الوحدة</Link>
      </nav>

      {!lesson && (
        <>
          <section className="card">
            <h2>دروس الوحدة</h2>
            <ul className="lesson-list">
              {unit.lessons.map((l) => (
                <li key={l.n}><Link to={`/units/${unit.id}/lesson/${l.n}`}>الدرس {l.n}: {l.titleAr} — <bdi className="en">{l.title}</bdi></Link></li>
              ))}
            </ul>
          </section>
          <div className="grid">
            <Link className="card tile" to={`/vocabulary/${unit.id}`}><b>المفردات</b><span>{unit.vocab.length} كلمة وعبارة</span></Link>
            {grammarTopics.filter((t) => t.unit === unit.id).map((t) => <Link key={t.id} className="card tile" to={`/grammar/${t.id}`}><b>قاعدة</b><span className="en" dir="ltr">{t.title}</span></Link>)}
            {writingTopics.filter((w) => w.unit === unit.id).map((w) => <Link key={w.id} className="card tile" to={`/writing/${w.id}`}><b>تعبير</b><span>{w.titleAr}</span></Link>)}
            {texts.map((t) => <Link key={t.id} className="card tile" to={`/reading/${t.id}`}><b>قراءة</b><span className="en" dir="ltr">{t.title}</span></Link>)}
            {sheets.map((w) => <Link key={w.id} className="card tile" to={`/worksheets/${w.id}`}><b>{w.titleAr}</b><span className="en" dir="ltr">{w.title}</span></Link>)}
          </div>
        </>
      )}

      {lesson && (
        <div key={`${unit.id}-${lesson.n}`}>
          <h2>الدرس {lesson.n}: {lesson.titleAr}</h2>
          <PageViewer pages={lesson.pages} />
          {lesson.note && <p className="notice">{lesson.note}</p>}
          {lesson.reading && <section className="card"><Passage reading={readings.find((r) => r.id === lesson.reading)} /></section>}
          {lesson.tool === 'qualities' && <Qualities />}
          {lesson.exercises.map((g) => <Exercise key={g.id} group={g} />)}
          <div className="actions spread">
            {lesson.n > 1 ? <Link className="btn ghost" to={`/units/${unit.id}/lesson/${lesson.n - 1}`}>الدرس السابق</Link> : <span />}
            {lesson.n < unit.lessons.length
              ? <Link className="btn" to={`/units/${unit.id}/lesson/${lesson.n + 1}`}>الدرس التالي</Link>
              : <Link className="btn" to={`/exams/unit-${unit.id}`}>اختبر نفسك في الوحدة</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
