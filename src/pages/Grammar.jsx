import { useState } from 'react';
import { Link } from 'react-router-dom';
import { grammarTopics, unitById } from '../data/index.js';

export default function Grammar() {
  const [filter, setFilter] = useState('all');
  const ids = [...new Set(grammarTopics.map((t) => t.unit))].sort((a, b) => a - b);
  return (
    <>
      <h1>القواعد</h1>
      <p className="muted">الأمثلة من جمل الرزمة، والشرح العربي من إعداد الموقع.</p>
      <div className="actions">
        {['all', ...ids].map((id) => (
          <button type="button" key={id} className={filter === id ? 'chip on' : 'chip'} onClick={() => setFilter(id)}>{id === 'all' ? 'الكل' : `الوحدة ${id}`}</button>
        ))}
      </div>
      {grammarTopics.filter((t) => filter === 'all' || t.unit === filter).map((t) => (
        <section className="card grammar" key={t.title} style={{ '--accent': unitById(t.unit)?.color }}>
          <h2><bdi className="en">{t.title}</bdi></h2>
          <p><b>{t.ar}</b> — الوحدة {t.unit}</p>
          <ul>{t.explain.map((e) => <li key={e}>{e}</li>)}</ul>
          <div className="examples en" dir="ltr" lang="en">{t.examples.map((e) => <p key={e}>{e}</p>)}</div>
          <Link to={unitById(t.unit) ? `/units/${t.unit}` : `/worksheets/ws${t.unit}`}>تدرّب على هذه القاعدة</Link>
        </section>
      ))}
    </>
  );
}
