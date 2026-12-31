import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import writingTopics, { writingGuide, writingQuiz } from '../data/writing.js';
import { unitById } from '../data/index.js';
import Exercise from '../components/Exercise.jsx';
import Exam from '../components/Exam.jsx';
import PageViewer from '../components/PageViewer.jsx';
import { load, save } from '../lib.js';
import NotFound from './NotFound.jsx';

const unitLabel = (u) => (u === 'm2' ? 'نموذج الوحدات 4–6' : u === 'm3' ? 'نموذج الوحدات 7–9' : `الوحدة ${u}`);

export function WritingList() {
  return (
    <>
      <h1>التعبير والكتابة</h1>
      <p className="muted">موضوعات الكتابة الواردة في الرزمة.</p>
      <div className="grid">
        {writingTopics.map((t) => (
          <Link key={t.id} to={`/writing/${t.id}`} className="card tile" style={{ '--accent': unitById(t.unit)?.color }}>
            <b>{t.titleAr}</b><span className="en" dir="ltr">{t.title}</span><small>{unitLabel(t.unit)}</small>
          </Link>
        ))}
      </div>
      <h2>كيف تبني الجملة والفقرة</h2>
      <section className="card">
        {writingGuide.map(([h, ar, en]) => (
          <div key={h}><h3>{h}</h3><p>{ar}</p><div className="examples en" dir="ltr"><p>{en}</p></div></div>
        ))}
      </section>
    </>
  );
}

export default function WritingTopic() {
  const { id } = useParams();
  const t = writingTopics.find((x) => x.id === id);
  return t ? <Topic key={id} t={t} /> : <NotFound />;
}

function Topic({ t }) {
  const [tab, setTab] = useState('learn');
  const [round, setRound] = useState(0);
  return (
    <>
      <p><Link to="/writing">كل الموضوعات</Link>{unitById(t.unit) && <> · <Link to={`/units/${t.unit}`}>الوحدة {t.unit}</Link></>}</p>
      <h1>{t.titleAr}</h1>
      <div className="actions">
        {[['learn', 'المهمة والنموذج'], ['train', 'تدريبات'], ['test', 'اختبار الكتابة']].map(([k, label]) => (
          <button type="button" key={k} className={tab === k ? 'chip on' : 'chip'} aria-pressed={tab === k} onClick={() => setTab(k)}>{label}</button>
        ))}
      </div>
      {tab === 'learn' && (
        <>
          <section className="card">
            <h2>المهمة كما في الرزمة</h2>
            <div className="en" dir="ltr" lang="en"><p>{t.task}</p><ul>{t.notes.map((n) => <li key={n}>{n}</li>)}</ul></div>
            <PageViewer pages={[t.page]} label="صفحة المهمة" />
          </section>
          <section className="card">
            <h2>طريقة البناء</h2>
            <ol>{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </section>
          <section className="card">
            <h2>{t.modelFrom === 'pack' ? 'النموذج المقرر (من الرزمة)' : 'نموذج مقترح (من إعداد الموقع، ليس من الرزمة)'}</h2>
            <div className="passage en model-text" dir="ltr" lang="en">{t.model.map((p) => <p key={p}>{p}</p>)}</div>
          </section>
        </>
      )}
      {tab === 'train' && (
        <>
          <Exercise group={{ id: `wo-${t.id}`, title: 'Order the words and sentences', ar: 'رتّب الكلمات والجمل.', items: t.order }} />
          <Exercise group={{ id: `wf-${t.id}`, title: 'Complete the paragraph', ar: 'أكمل الفقرة من الصندوق.', items: t.fill, bank: t.bank }} />
        </>
      )}
      {tab === 'test' && (
        <>
          <Composition t={t} />
          <h2>الجزء الثاني: أسئلة تُصحَّح آليًا</h2>
          <Exam key={round} examKey={`writing-${t.id}`} sections={[{ title: 'بناء الجمل والفقرة', items: writingQuiz(t) }]} onRestart={() => setRound(round + 1)} />
        </>
      )}
    </>
  );
}

function Composition({ t }) {
  const key = `draft-${t.id}`;
  const [text, setText] = useState(() => load(key, ''));
  const [report, setReport] = useState(false);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const sentences = text.split(/[.!?\n]+/).map((s) => s.trim()).filter(Boolean);
  const checks = [
    [`لا يقل عن ${t.min} كلمة (كتبت ${words})`, words >= t.min],
    ['كل جملة تبدأ بحرف كبير', sentences.length > 0 && sentences.every((s) => !/^[a-z]/.test(s))],
    ['ينتهي النص بعلامة ترقيم', /[.!?,]["'”’]?\s*$/.test(text.trim())],
    ...t.keywords.map((k) => [`استخدمت: ${k}`, text.toLowerCase().includes(k)]),
  ];
  return (
    <section className="card">
      <h2>الجزء الأول: اكتب موضوعك</h2>
      <div className="en" dir="ltr" lang="en"><p>{t.task}</p><ul>{t.notes.map((n) => <li key={n}>{n}</li>)}</ul></div>
      <textarea className="compose" dir="ltr" lang="en" rows={10} value={text} aria-label="نص التعبير" placeholder="Write here…"
        onChange={(e) => { setText(e.target.value); save(key, e.target.value); setReport(false); }} />
      <div className="actions">
        <button type="button" className="btn" disabled={!words} onClick={() => setReport(true)}>افحص كتابتي</button>
        <span className="muted">{words} كلمة</span>
      </div>
      {report && (
        <div role="status">
          <h3>فحص أولي: {checks.filter((c) => c[1]).length} من {checks.length}</h3>
          <ul className="checks">{checks.map(([label, ok]) => <li key={label} className={ok ? 'pass' : 'miss'}>{ok ? '✓' : '✗'} <bdi>{label}</bdi></li>)}</ul>
          <p className="notice">هذا فحص للشكل فقط، ولا يصحح القواعد أو المعنى. قارن بالنموذج في تبويب «المهمة والنموذج» أو اعرض كتابتك على معلمك.</p>
        </div>
      )}
    </section>
  );
}
