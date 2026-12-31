import { mc, fb, rw, op, g } from './q.js';

export default {
  id: 7,
  title: 'Good news from the doctors',
  titleAr: 'أخبار سارّة من الأطباء',
  color: '#1c7a4d',
  vocab: [
    ['basic', 'أساسي'], ['bend', 'يَثني / ينحني'], ['bionic', 'إلكتروني حيوي (طرف صناعي ذكي)'], ['brain', 'دماغ'], ['care', 'رعاية'],
    ['college', 'كلية'], ['connect', 'يربط / يتصل'], ['high-tech', 'عالي التقنية'], ['point out', 'يشير إلى / يلفت النظر'],
    ['ramp', 'مُنحدَر (ممر مائل)'], ['wheelchair', 'كرسي متحرك'], ['whereas', 'بينما / في حين'],
  ],
  wordForms: ['develop (v) يطوّر — development (n) تطوّر', 'discover (v) يكتشف — discovery (n) اكتشاف', 'invent (v) يخترع — invention (n) اختراع'],
  lessons: [
    {
      n: 1, title: 'Reported statements, requests and questions', titleAr: 'الكلام المنقول: الجمل والطلبات والأسئلة', pages: [13],
      exercises: [
        g('u7-rules1', 13, 'Read the examples. Tick the best way to complete the statements.', 'اختر التكملة الصحيحة.', [
          mc('1. “you” in Example 1 changes to … in Example 2.', ['Deema', 'her'], 1),
          mc('2. In reported requests, polite forms like “Can you …?” …', ['disappear', 'are kept'], 0),
          mc('3. We use forms like want / ask / tell / would like someone + …', ['infinitive', '-ing form'], 0),
          mc('4. In reported Yes / No questions, we … if or whether after the reporting verb.', ['add', 'do not add'], 0),
          mc('5. “Are you free?” changes to the … form: asks if I am free.', ['question', 'statement'], 1),
          mc('6a. In Wh questions, the word order usually changes to the … form.', ['question', 'statement'], 1),
          mc('6b. So the verb do / does / did is …', ['kept', 'not kept'], 1),
          mc('7. Questions and question-form requests … their question marks when reported.', ['lose', 'keep'], 0),
        ], { ctx: true }),
        g('u7-rep1', 13, 'Give the reported speech forms of the following.', 'حوّل إلى الكلام المنقول.', [
          rw('‘Aunt Jenan has come to play with you, Deema,’ Samar says. (Jenan is telling the story: “I”)', ['Samar tells Deema that I have come to play with her.', 'Samar says that I have come to play with Deema.', 'Samar tells Deema I have come to play with her.']),
          rw('‘Could you please come immediately?’ the hospital asks Samar.', ['The hospital asks Samar to come immediately.', 'The hospital wants Samar to come immediately.']),
          rw('‘How did the operation go?’ I ask.', ['I ask how the operation went.']),
          rw('‘Is everything all right at the hospital?’ I am wondering.', ['I am wondering if everything is all right at the hospital.', 'I am wondering whether everything is all right at the hospital.']),
        ]),
        g('u7-rep2', 13, 'Put these into reported speech.', 'مثال: Samar asks Jenan to get to her apartment as soon as possible.', [
          rw('‘I can’t send you my latest story today,’ Jenan tells her editor, Serena North.', ["Jenan tells her editor, Serena North, that she can't send her her latest story today.", "Jenan tells her editor that she can't send her her latest story today."]),
          rw('‘Are you all ready to go?’ Jenan asks Anas and Samar when she arrives.', ['Jenan asks Anas and Samar if they are all ready to go when she arrives.', 'Jenan asks Anas and Samar whether they are all ready to go when she arrives.', 'When she arrives, Jenan asks Anas and Samar if they are all ready to go.']),
          rw('‘What do I need to do about lunch for Deema?’ Jenan asks Samar.', ['Jenan asks Samar what she needs to do about lunch for Deema.']),
          rw('‘I really won’t know for sure until we start,’ Doctor Anwar replies.', ["Doctor Anwar replies that he really won't know for sure until they start."]),
        ]),
      ],
    },
    {
      n: 2, title: 'The wonders of modern medicine', titleAr: 'المفردات ونص القراءة: عجائب الطب الحديث', pages: [14, 15, 16], reading: 'medicine',
      exercises: [
        g('u7-pic', 14, 'Look at the first picture in the passage.', 'انظر إلى الصورة الأولى.', [
          op('Say who the woman in the picture is.', 'She is Jenan Rashidi.'),
          op('Say what you think she is doing.', 'She is interviewing Dr Way and taking notes.'),
        ]),
        g('u7-read', 14, 'Read and answer the questions.', 'اقرأ وأجب.', [
          op('Why did Jenan Rashidi contact Dr Way?', 'Because many readers wanted to read more about medicine.'),
          op('What was Dr Way’s general point about new developments in medicine?', 'Development is very fast and will continue, and basic health care is also much better around the world.'),
          op('What was his general point about modern care for people with disabilities?', 'Disabled people today are being helped to live like everyone else; more and more can live normal lives.'),
          op('Which area of help for disabled people did he seem to be most interested in?', 'New “body parts” that connect with our brains, such as the bionic arm.'),
        ], { ctx: true }),
        g('u7-refer', 16, 'Say what the underlined words refer to, and what the phrases mean.', 'إلى ماذا تعود الكلمات؟ وما معنى العبارات؟', [
          op('Line 18: ‘Sadly, “no” – …’', 'Doctors cannot yet do the same for all disabled people.'),
          op('Line 25: …, “they” were now able to provide …', 'The doctors at Dr Way’s Centre.'),
          op('Line 24: This was “news to me”, …', 'It was something I did not know before.'),
          op('Line 27: ‘So “the big point” is this,’ he said.', 'The most important idea.'),
        ], { ctx: true }),
      ],
    },
    {
      n: 3, title: 'Reported speech: tense changes', titleAr: 'تغيّر الأزمنة في الكلام المنقول', pages: [16],
      exercises: [
        g('u7-rules2', 16, 'Tick the best way to complete the statements.', 'اختر التكملة الصحيحة.', [
          mc('1. In reported speech, the reporting verb is …', ['always in the present', 'often in the past'], 1),
          mc('2. If the reporting verb is in the past, the tense of the reported speech usually …', ['changes', 'stays the same'], 0),
          mc('3. When it changes, it moves one tense into the …', ['future', 'past'], 1),
        ], { ctx: true }),
        g('u7-table', 16, 'Reported speech: complete the tense changes.', 'أكمل قواعد التحويل.', [
          fb('am / is / are  >  ___', 'was/were|was / were|was were'),
          fb('am / is / are living  >  ___ living', 'was/were|was / were|was were'),
          fb('look / looks  >  ___', 'looked'),
          fb('accepted  >  ___', 'had accepted'),
          fb('will continue  >  ___', 'would continue'),
          fb('can understand  >  ___', 'could understand'),
          fb('have started  >  ___', 'had started'),
        ]),
        g('u7-rep3', 16, 'Put these statements into reported speech.', 'حوّل إلى الكلام المنقول.', [
          rw('‘I write for the magazine Young World,’ Jenan told Dr Way.', ['Jenan told Dr Way that she wrote for the magazine Young World.']),
          rw('‘I recently wrote about a dramatic operation,’ she explained.', ['She explained that she had recently written about a dramatic operation.']),
          rw('‘Now our readers are asking for more on medicine,’ she went on.', ['She went on that their readers were then asking for more on medicine.', 'She went on that now their readers were asking for more on medicine.', 'She went on to say that their readers were then asking for more on medicine.']),
          rw('‘If you can talk to me, I will happily come to your office at any time,’ she said.', ['She said that if he could talk to her, she would happily come to his office at any time.']),
        ]),
      ],
    },
  ],
  grammar: [
    {
      title: 'Reported speech: statements', ar: 'الكلام المنقول: الجمل الخبرية',
      explain: ['نغيّر الضمائر وكلمات الملكية بحسب المتكلم والسامع.', 'إذا كان فعل القول في الماضي (said / told) يرجع الزمن خطوة إلى الماضي.', 'am/is/are → was/were ، المضارع البسيط → الماضي البسيط ، الماضي البسيط → الماضي التام.', 'will → would ، can → could ، have/has + V3 → had + V3.', 'إذا كان فعل القول في المضارع (says / tells) لا يتغير الزمن.'],
      examples: ['‘They are fantastic,’ we agreed. → We agreed that they were fantastic.', '‘It will continue,’ he said. → He said that it would continue.', 'Samar tells Deema that I have come to play with her.'],
    },
    {
      title: 'Reported requests and questions', ar: 'الطلبات والأسئلة المنقولة',
      explain: ['الطلب: ask / want / tell / would like + شخص + to + المصدر (وتُحذف Could you).', 'سؤال نعم/لا: نضيف if أو whether ثم ترتيب الجملة الخبرية.', 'سؤال Wh: أداة السؤال ثم ترتيب خبري، وتُحذف do / does / did.', 'تُحذف علامة الاستفهام.'],
      examples: ['‘Could you look after Deema?’ → Samar wants me to look after Deema.', '‘Are you free?’ → Samar asks if I am free.', '‘How did it go?’ → I ask how it went.'],
    },
  ],
};
