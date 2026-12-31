// فحص سلامة المحتوى: npm test
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { units, worksheets, readings, readingById, unitPool, testableUnits, buildUnitTest, buildFinalExam, vocabQuestions, grammarTopics, readingActivities, allGroups } from '../src/data/index.js';
import { grade, normalize } from '../src/lib.js';
import writingTopics, { writingQuiz } from '../src/data/writing.js';
import readingExtra from '../src/data/reading-extra.js';

const groups = [...units.flatMap((u) => u.lessons.flatMap((l) => l.exercises)), ...worksheets.flatMap((w) => w.sections)];
let items = 0;

const checkItem = (it, where) => {
  items++;
  assert.ok(it.q, where);
  if (it.type === 'mc') assert.ok(Number.isInteger(it.a) && it.a >= 0 && it.a < it.options.length, `mc ${where}`);
  if (it.type === 'tf') assert.equal(typeof it.a, 'boolean', where);
  if (it.type === 'fb') assert.equal(it.q.split('___').length - 1, it.a.length, `blanks ${where}: ${it.q}`);
  if (it.type === 'op') assert.ok(it.model, where);
  if (it.type === 'order') assert.ok(it.tokens.length > 2, where);
  // الإجابة النموذجية يجب أن تُقبل
  const good = it.type === 'fb' ? it.a.map((x) => x.split('|')[0]) : it.type === 'rw' ? { text: it.a[0] } : it.type === 'op' ? { self: true } : it.type === 'order' ? it.tokens.map((_, i) => i) : it.a;
  assert.equal(grade(it, good), true, `correct answer rejected ${where}`);
  assert.notEqual(grade(it, undefined), true, where);
};

const ids = new Set();
for (const g of groups) {
  assert.ok(!ids.has(g.id), `duplicate id ${g.id}`);
  ids.add(g.id);
  g.items.forEach((it, i) => checkItem(it, `${g.id}#${i + 1}`));
  if (g.reading) assert.ok(readingById(g.reading), g.id);
}
readings.forEach((r) => {
  assert.ok(r.paragraphs.length, r.id);
  (r.quiz || []).forEach((q, i) => checkItem(q, `${r.id} quiz ${i}`));
});

// كل صفحات الرزمة موجودة، وكل صفحة مرتبطة بدرس أو ورقة
const used = new Set([...units.flatMap((u) => u.lessons.flatMap((l) => l.pages)), ...worksheets.flatMap((w) => w.pages)]);
for (let p = 1; p <= 41; p++) {
  assert.ok(existsSync(new URL(`../public/pages/${String(p).padStart(2, '0')}.webp`, import.meta.url)), `missing page ${p}`);
  assert.ok(used.has(p), `page ${p} not linked`);
}

for (let n = 0; n < 200; n++) {
  testableUnits.forEach((id) => {
    const t = buildUnitTest(id).flatMap((s) => s.items);
    assert.ok(t.length >= 8, `unit ${id} test too short (${t.length})`);
  });
  const final = buildFinalExam();
  assert.equal(final.length, 5);
  final.forEach((s) => assert.ok(s.items.length, s.title));
  units.forEach((u) => vocabQuestions(u).forEach((q) => assert.equal(new Set(q.options).size, 4)));
}

testableUnits.forEach((id) => unitPool(id).forEach((q) => assert.doesNotMatch(q.q, /Examples? \d/, `needs page context: ${q.q}`)));

grammarTopics.forEach((t) => {
  assert.ok(t.id && t.structure.length && t.uses.length && t.ex.length && t.practice.length, t.title);
  t.practice.forEach((q, i) => checkItem(q, `grammar ${t.id} ${i}`));
  t.pack.forEach((id) => assert.ok(allGroups.some((g) => g.id === id), `${t.id}: ${id}`));
});
writingTopics.forEach((t) => writingQuiz(t).forEach((q, i) => checkItem(q, `writing ${t.id} ${i}`)));
readings.forEach((r) => {
  const acts = readingActivities(r);
  assert.equal(acts.length, 3, r.id);
  acts.flatMap((a) => a.items).forEach((q, i) => checkItem(q, `reading ${r.id} ${i}`));
  assert.equal(readingExtra[r.sameAs || r.id].ar.length, r.paragraphs.length, `translation paragraphs ${r.id}`);
});

assert.equal(normalize("He can't go."), normalize('he cannot go'));
assert.equal(normalize('She didn’t.'), 'she did not');
assert.equal(grade({ type: 'rw', a: ['A b.'] }, { text: 'something else' }), false);

console.log(`OK: ${units.length} units, ${groups.length} exercise groups, ${items} questions, ${readings.length} texts, ${grammarTopics.length} grammar topics, 41 pages`);
console.log('unit pools:', testableUnits.map((i) => `${i}:${unitPool(i).length}`).join(' '));
