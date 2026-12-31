import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { grammarTopics, unitById, groupById } from '../data/index.js';
import Exercise from '../components/Exercise.jsx';
import NotFound from './NotFound.jsx';

const unitLink = (t) => (unitById(t.unit) ? `/units/${t.unit}` : `/worksheets/ws${t.unit}`);

export function GrammarList() {
  const [filter, setFilter] = useState('all');
  const ids = [...new Set(grammarTopics.map((t) => t.unit))].sort((a, b) => a - b);
  return (
    <>
      <h1>القواعد</h1>
      <p className="muted">قواعد الرزمة مرتبة حسب الوحدات. اختر قاعدة لترى الشرح والتركيب والأمثلة والتدريبات.</p>
      <div className="actions">
        {['all', ...ids].map((id) => (
          <button type="button" key={id} className={filter === id ? 'chip on' : 'chip'} onClick={() => setFilter(id)}>{id === 'all' ? 'الكل' : `الوحدة ${id}`}</button>
        ))}
      </div>
      <div className="grid">
        {grammarTopics.filter((t) => filter === 'all' || t.unit === filter).map((t) => (
          <Link key={t.id} to={`/grammar/${t.id}`} className="card tile grammar" style={{ '--accent': unitById(t.unit)?.color }}>
            <b className="en" dir="ltr">{t.title}</b><span>{t.ar}</span><small>الوحدة {t.unit}</small>
          </Link>
        ))}
      </div>
    </>
  );
}

export default function GrammarTopic() {
  const { id } = useParams();
  const i = grammarTopics.findIndex((t) => t.id === id);
  if (i < 0) return <NotFound />;
  const t = grammarTopics[i];
  const next = grammarTopics[i + 1];
  return (
    <div key={id} style={{ '--accent': unitById(t.unit)?.color }}>
      <p><Link to="/grammar">كل القواعد</Link> · <Link to={unitLink(t)}>الوحدة {t.unit}</Link></p>
      <h1><bdi className="en">{t.title}</bdi></h1>
      <p><b>{t.ar}</b></p>
      <section className="card">
        <h2>الشرح المبسّط</h2>
        <ul>{t.explain.map((e) => <li key={e}>{e}</li>)}</ul>
        <h2>التركيب</h2>
        <div className="examples en" dir="ltr" lang="en">{t.structure.map((e) => <p key={e}><b>{e}</b></p>)}</div>
        <h2>الاستخدامات</h2>
        <ul>{t.uses.map((e) => <li key={e}>{e}</li>)}</ul>
        <h2>أمثلة مع الترجمة</h2>
        <ul className="pairs">{t.ex.map(([en, ar]) => <li key={en}><span className="en" dir="ltr" lang="en">{en}</span><span>{ar}</span></li>)}</ul>
      </section>
      <Exercise group={{ id: `gp-${t.id}`, title: 'Practice', ar: 'تدريبات إضافية من إعداد الموقع.', items: t.practice }} />
      {t.pack.length > 0 && <h2>تدريبات الرزمة على هذه القاعدة</h2>}
      {t.pack.map((gid) => <Exercise key={gid} group={groupById(gid)} />)}
      {next && <Link className="btn" to={`/grammar/${next.id}`}>القاعدة التالية</Link>}
    </div>
  );
}
