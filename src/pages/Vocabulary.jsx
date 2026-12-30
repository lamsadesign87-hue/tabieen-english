import { useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { units, unitById, vocabQuestions, shuffle } from '../data/index.js';
import Exercise from '../components/Exercise.jsx';
import { speak, canSpeak } from '../lib.js';
import NotFound from './NotFound.jsx';

export default function Vocabulary() {
  const { id = '6' } = useParams();
  const unit = unitById(id);
  if (!unit) return <NotFound />;
  return (
    <>
      <h1>المفردات ومعانيها</h1>
      <p className="muted">الكلمات من صناديق «Listen and repeat» و«Word formation» في الرزمة. المعاني العربية من إعداد الموقع.</p>
      <nav className="tabs" aria-label="الوحدات">
        {units.map((u) => <NavLink key={u.id} to={`/vocabulary/${u.id}`} className={u.id === unit.id ? 'active' : ''}>الوحدة {u.id}</NavLink>)}
      </nav>
      <UnitVocab key={unit.id} unit={unit} />
      <p>مفردات أوراق المراجعة تتدرّب عليها في <Link to="/worksheets">أوراق المراجعة</Link>.</p>
    </>
  );
}

function UnitVocab({ unit }) {
  const [mode, setMode] = useState('list');
  const [quiz, setQuiz] = useState(() => vocabQuestions(unit));
  const [round, setRound] = useState(0);
  return (
    <>
      <div className="actions">
        {[['list', 'القائمة'], ['cards', 'البطاقات'], ['quiz', 'تدريب المعاني']].map(([m, label]) => (
          <button type="button" key={m} className={mode === m ? 'chip on' : 'chip'} aria-pressed={mode === m} onClick={() => setMode(m)}>{label}</button>
        ))}
      </div>
      {mode === 'list' && (
        <section className="card">
          <ul className="vocab">
            {unit.vocab.map(([en, ar]) => (
              <li key={en}>
                <span className="en" dir="ltr">{en}</span>
                <span>{ar}</span>
                {canSpeak && <button type="button" className="chip" onClick={() => speak(en)} aria-label={`استمع إلى ${en}`}>🔊</button>}
              </li>
            ))}
          </ul>
          <h3>اشتقاق الكلمات</h3>
          <ul className="forms">{unit.wordForms.map((f) => <li key={f}><bdi>{f}</bdi></li>)}</ul>
        </section>
      )}
      {mode === 'cards' && <Cards words={unit.vocab} />}
      {mode === 'quiz' && (
        <>
          <Exercise key={round} group={{ id: `vq-${unit.id}`, title: 'Vocabulary practice', ar: 'اختر المعنى الصحيح.', items: quiz }} />
          <button type="button" className="btn ghost" onClick={() => { setQuiz(shuffle(vocabQuestions(unit))); setRound(round + 1); }}>أسئلة بترتيب جديد</button>
        </>
      )}
    </>
  );
}

function Cards({ words }) {
  const [deck, setDeck] = useState(words);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [en, ar] = deck[i];
  const go = (d) => { setI((i + d + deck.length) % deck.length); setFlip(false); };
  return (
    <section className="cards">
      <button type="button" className="flash" onClick={() => setFlip(!flip)}>
        {flip ? <span>{ar}</span> : <span className="en" dir="ltr">{en}</span>}
        <small>اضغط لقلب البطاقة</small>
      </button>
      <div className="actions center">
        <button type="button" className="btn ghost" onClick={() => go(-1)}>السابقة</button>
        <span>{i + 1} / {deck.length}</span>
        <button type="button" className="btn" onClick={() => go(1)}>التالية</button>
        <button type="button" className="btn ghost" onClick={() => { setDeck(shuffle(words)); setI(0); setFlip(false); }}>خلط</button>
      </div>
    </section>
  );
}
