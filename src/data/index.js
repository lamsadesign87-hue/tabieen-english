import unit6 from './unit6.js';
import unit7 from './unit7.js';
import unit8 from './unit8.js';
import unit9 from './unit9.js';
import unit10 from './unit10.js';
import worksheets from './worksheets.js';
import readingsRaw from './readings.js';
import extraGrammar from './grammar-extra.js';
import { mc } from './q.js';
import grammarDetails from './grammar.js';
import readingExtra from './reading-extra.js';
import { od } from './q.js';

export const units = [unit6, unit7, unit8, unit9, unit10];
export { worksheets };

export const readings = readingsRaw.map((r) =>
  r.sameAs ? { ...r, paragraphs: readingsRaw.find((x) => x.id === r.sameAs).paragraphs } : r,
);
export const readingById = (id) => readings.find((r) => r.id === id);
export const unitById = (id) => units.find((u) => String(u.id) === String(id));
export const worksheetById = (id) => worksheets.find((w) => w.id === id);

export const grammarTopics = [
  ...extraGrammar,
  ...units.flatMap((u) => u.grammar.map((t) => ({ ...t, unit: u.id }))),
].map((t) => ({ ...t, ...grammarDetails[t.title] })).sort((a, b) => a.unit - b.unit);

export const allGroups = [...units.flatMap((u) => u.lessons.flatMap((l) => l.exercises)), ...worksheets.flatMap((w) => w.sections)];
export const groupById = (id) => allGroups.find((g) => g.id === id);

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const auto = (item) => item.type !== 'op';

export function vocabQuestions(unit) {
  return unit.vocab.map(([en, ar]) => {
    const others = shuffle(unit.vocab.filter((v) => v[0] !== en)).slice(0, 3).map((v) => v[1]);
    const options = shuffle([ar, ...others]);
    return mc(`What is the meaning of “${en}”?`, options, options.indexOf(ar));
  });
}

// أسئلة مستقلة (لا تحتاج إلى نص) مع صندوق الكلمات إن وُجد
const standalone = (groups) =>
  groups
    .filter((grp) => !grp.ctx && !grp.repeat)
    .flatMap((grp) => grp.items.filter(auto).map((it) => ({ ...it, bank: grp.bank, hint: grp.title, section: grp.section })));

export function unitPool(id) {
  const unit = unitById(id);
  const sheets = worksheets.filter((w) => String(w.unit) === String(id)).flatMap((w) => w.sections);
  const lessons = unit ? unit.lessons.flatMap((l) => l.exercises) : [];
  return standalone([...lessons, ...sheets]);
}

export const testableUnits = [4, 5, 6, 7, 8, 9, 10];

export function buildUnitTest(id) {
  const unit = unitById(id);
  const pool = shuffle(unitPool(id));
  if (!unit) return [{ title: 'أسئلة الوحدة', items: pool }];
  return [
    { title: 'المفردات', items: shuffle(vocabQuestions(unit)).slice(0, 5) },
    { title: 'القواعد والتدريبات', items: pool.slice(0, 10) },
  ];
}

// الاختبار النهائي: قراءة + مفردات + لغة + كتابة، بترتيب النماذج في الرزمة
export function buildFinalExam() {
  const passages = readings.filter((r) => r.quiz && r.quiz.length >= 5);
  const reading = shuffle(passages).slice(0, 2);
  const ids = units.map((u) => u.id);
  const vocab = ids.flatMap((id) => shuffle(vocabQuestions(unitById(id))).slice(0, 2));
  const language = ids.flatMap((id) => shuffle(unitPool(id).filter((i) => i.section !== 'vocab' && !i.bank)).slice(0, 3));
  const writing = shuffle(worksheets.flatMap((w) => w.sections).filter((s) => s.section === 'writing'))[0];
  return [
    ...reading.map((r, i) => ({ title: `القراءة ${i + 1}`, reading: r.id, items: r.quiz })),
    { title: 'المفردات', items: vocab },
    { title: 'اللغة', items: language },
    { title: 'الكتابة', note: writing.ar, items: writing.items },
  ];
}

// تدريبات كل نص: معاني الكلمات، الضمائر والإشارات، ترتيب الأفكار
export function readingActivities(reading) {
  const id = reading.sameAs || reading.id;
  const x = readingExtra[id];
  if (!x) return [];
  const words = x.words.map(([w, meaning]) => {
    const others = shuffle(x.words.filter((v) => v[0] !== w)).slice(0, 3).map((v) => v[1]);
    const options = shuffle([meaning, ...others]);
    return mc(`In this text, “${w}” means …`, options, options.indexOf(meaning));
  });
  const refs = x.refs.map(([quote, word, answer, ...wrong]) => {
    const options = shuffle([answer, ...wrong]);
    return mc(`“${quote}” — what does “${word}” refer to?`, options, options.indexOf(answer));
  });
  return [
    { id: `rw-${reading.id}`, title: 'Word meanings', ar: 'معاني الكلمات (من إعداد الموقع).', items: words },
    { id: `rr-${reading.id}`, title: 'Pronouns and references', ar: 'الضمائر والإشارات وما تعود إليه (من إعداد الموقع).', items: refs },
    { id: `ro-${reading.id}`, title: 'Put the ideas in order', ar: 'رتّب أفكار النص (من إعداد الموقع).', items: [od('Put the ideas in the order of the text.', x.events)] },
  ];
}
