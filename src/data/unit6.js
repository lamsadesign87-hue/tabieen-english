import { mc, fb, rw, op, g } from './q.js';

const tick = (q, a, b, c) => mc(q, [a, b], c);

export default {
  id: 6,
  title: 'Working for a better world',
  titleAr: 'العمل من أجل عالم أفضل',
  color: '#c2571a',
  vocab: [
    ['abroad', 'خارج البلاد'], ['dream', 'حُلم / يحلم'], ['give up', 'يستسلم / يتخلّى عن'], ['graduate', 'يتخرّج'],
    ['laboratory', 'مختبر'], ['law', 'قانون'], ['radiation', 'إشعاع'], ['treat', 'يعالج'],
    ['university', 'جامعة'], ['war', 'حرب'], ['X-ray', 'أشعة سينية'],
  ],
  wordForms: ['discover (v) يكتشف — discovery (of) (n) اكتشاف'],
  lessons: [
    {
      n: 1, title: 'A scientist for the world', titleAr: 'المفردات ونص القراءة: ماري كوري', pages: [1, 2, 3], reading: 'curie',
      exercises: [
        g('u6-look', 1, 'Look at the pictures. Do the tasks.', 'انظر إلى الصور في الصفحة وأجب.', [
          op('Say which person appears in both pictures a and b.', 'Marie Curie appears in both pictures.'),
          op('Say what kind of work all these people seem to do.', 'They seem to do scientific and medical work.'),
          op('Say what the machine seems to do in picture c.', 'It takes X-ray pictures of the inside of the body.'),
          op('Read the title of the passage. Say who this might refer to.', 'It might refer to Marie Curie.'),
          op('Say what you think the title may mean.', 'Her work helped people all over the world, not just in one country.'),
        ]),
        g('u6-words', 3, 'Add new words from activity 1. Make any changes needed.', 'أكمل بكلمات الدرس مع تغيير ما يلزم.', [
          fb("A: I hear you've been studying ___ at university. B: Yes, I have – for five years. I'm hoping that I'll finally ___ next year.", ['law', 'graduate']),
          fb("A: It's dangerous to have a lot of ___, isn't it? B: Yes, because the ___ damages your body.", ['X-rays', 'radiation']),
          fb('A: As medical research scientists, do you have any special ___? B: Yes, we do. We really hope that we’ll find new ways to ___ the terrible diseases that kill so many people.', ['dreams|dream', 'treat']),
          fb('A: Is this a photo of the ___ that Marie and Pierre Curie used? B: Yes, they made some of their most important ___ there.', ['laboratory', 'discoveries']),
        ], { bank: ['abroad', 'dream', 'give up', 'graduate', 'laboratory', 'law', 'radiation', 'treat', 'university', 'war', 'X-ray', 'discover'] }),
        g('u6-read', 3, 'Read and answer the questions.', 'اقرأ النص وأجب.', [
          op('Why was the young Marie Curie not able to become a scientist in Warsaw?', 'It was against the law for women to go to university.'),
          op('When and how did she meet her husband?', 'She met him after she graduated, when she was looking for a laboratory to continue her work. He invited her to use his.'),
          op('How did she help large numbers of people in the First World War?', 'She supplied over 200 X-ray machines and trained many doctors to use them.'),
          op('Why is it true to say that she lived and died for her work?', 'She spent her life on her research, and she became sick and died almost certainly because of her dangerous work.'),
        ], { ctx: true }),
        g('u6-refer', 3, 'Say what the underlined words and phrase refer to.', 'إلى ماذا تعود الكلمات المذكورة؟', [
          op('Line 2: “The only way” was to study abroad, …', 'The only way for a woman to go on to university.'),
          op('Lines 2–3: …, but her family could not afford “this”.', 'Studying abroad.'),
          op('Line 8: …, and he invited her to use “his”.', 'His laboratory.'),
          op('Line 3: She therefore worked for several years to “save enough” … (meaning)', 'To collect enough money for studying.'),
          op('Line 13: … and soon this was “saving lives”. (meaning)', 'Stopping people from dying.'),
        ], { ctx: true }),
      ],
    },
    {
      n: 2, title: 'Past simple, past continuous and past perfect', titleAr: 'الأزمنة الماضية', pages: [4, 5],
      exercises: [
        g('u6-rules1', 4, 'Read the examples. Tick the best way to complete the statements.', 'اختر التكملة الصحيحة (الأمثلة في صفحة الرزمة).', [
          tick('1. We use the … for an action that happened completely at a past point in time (Example 1).', 'past simple', 'past continuous', 0),
          tick('2. We often use the … for an action that was continuing at a past point in time (Example 2).', 'past simple', 'past continuous', 1),
          tick('3. If two short past actions happened one after the other, we usually put both in the … (Example 3).', 'past simple', 'past continuous', 0),
          tick('4. To show that these actions were connected, we usually use … before the earlier action.', 'when', 'while', 0),
          tick('5. If a short action happened during a longer action, we usually put … (Examples 5 and 6).', 'both in the past continuous', 'one in the past simple and the other in the past continuous', 1),
          tick('6. We often use “while” or “when” (or “as”) before the …', 'short action', 'continuing action', 1),
        ], { ctx: true }),
        g('u6-verbs', 4, 'Complete with the verbs in brackets. Past simple or past continuous.', 'ضع الفعل في الماضي البسيط أو المستمر.', [
          fb('In 1893, Marie ___ hard in Paris all year. (study)', 'was studying|studied'),
          fb('Marie and Pierre ___ in 1895. (marry)', 'married|got married'),
          fb('Marie ___ the science of radiation during 1897. (explore)', 'was exploring|explored'),
          fb('Marie and Pierre ___ some important discoveries in 1898. (report)', 'reported'),
        ]),
        g('u6-join1', 4, 'Put the sentence parts together. Add while or when, commas and the correct verb forms.', 'كوّن جملة واحدة.', [
          rw('Marie (study) at university … she (often have) almost nothing to eat', [
            'While Marie was studying at university, she often had almost nothing to eat.',
            'When Marie was studying at university, she often had almost nothing to eat.',
          ]),
          rw('she (have) her first child … she (explore) the science of radiation', [
            'She had her first child while she was exploring the science of radiation.',
            'While she was exploring the science of radiation, she had her first child.',
            'She had her first child when she was exploring the science of radiation.',
            'When she was exploring the science of radiation, she had her first child.',
          ]),
        ]),
        g('u6-rules2', 5, 'Read the examples. Tick the best way to complete the statements.', 'قواعد الماضي التام.', [
          tick('1. If two past actions happened one after the other, we usually put both in the … (Example 1).', 'past simple', 'past perfect', 0),
          tick('2. When we emphasize that something happened before a past point in time, we usually put it in the …', 'past simple', 'past perfect', 1),
          tick('3. When we emphasize that something happened before something else, we usually put it in the …', 'past simple', 'past perfect', 1),
          tick('4. We … put the earlier action in first position (Example 4).', 'can', 'must', 0),
          tick('5. We … put the earlier action in second position (Example 5).', 'can', 'must', 0),
          tick('6. Time words like “after” help show that two actions happened …', 'one before the other', 'at the same time', 0),
        ], { ctx: true }),
        g('u6-join2', 5, 'Join the pairs of sentences. Use the past simple and past perfect.', 'اربط الجملتين. المثال: By the time Jamila left school, she had written lots of poetry.', [
          rw('She (start) her busy university life. She (have) no time for writing. (once)', ['Once she had started her busy university life, she had no time for writing.', 'Once she started her busy university life, she had no time for writing.', 'She had no time for writing once she had started her busy university life.']),
          rw('She (not start) again. She (finish) college. (until long after)', ['She did not start again until long after she had finished college.']),
          rw('She (become) a book editor. She (graduate). (soon after)', ['She became a book editor soon after she had graduated.', 'She became a book editor soon after she graduated.', 'Soon after she had graduated, she became a book editor.']),
          rw('She (prepare) several books by other writers. She (begin) to think about her own writing again. (before)', ['She had prepared several books by other writers before she began to think about her own writing again.', 'Before she began to think about her own writing again, she had prepared several books by other writers.']),
          rw('She (finish) her first book of poetry. She (spend) two long years on the project. (by the time)', ['By the time she finished her first book of poetry, she had spent two long years on the project.', 'By the time she had finished her first book of poetry, she had spent two long years on the project.']),
        ]),
      ],
    },
    {
      n: 3, title: 'Proper nouns and a life story', titleAr: 'أسماء العَلَم وكتابة قصة حياة', pages: [6],
      exercises: [
        g('u6-story', 6, 'Read the notes about Hannan Hussein and expand them.', 'وسّع الملاحظات إلى ثلاث فقرات: أحرف كبيرة لأسماء العلم، وأضف ما يلزم، واضبط الأفعال. (الملاحظات في صفحة الرزمة)', [
          op('Paragraph 1 (notes a–d)', 'Hannan Hussein was born in 1970 in a small village near Jericho in the Dead Sea valley. While she was growing up, her little brother became sick and she loved helping to look after him. He nearly died one day, but while they were taking him to hospital, she gave him first aid and saved him. By the time she was 12, she had already decided that she wanted to be a children’s doctor.'),
          op('Paragraph 2 (notes e–g)', 'After she had graduated from school, she went abroad to Cairo University to study medicine. While she was studying in Egypt, she did volunteer work for the UN in West Africa. Once she had completed her training as a children’s doctor, she returned to Palestine and worked for UNRWA in Gaza for ten years.'),
          op('Paragraph 3 (notes h–i)', 'When Dr Hannan had the chance of a job at the Jericho Government Hospital, she decided to take it in order to be near her family. In the years since then, she has treated thousands of Palestinian children and sometimes also young visitors like Tom Bell from the UK.'),
        ]),
      ],
    },
  ],
  grammar: [
    {
      title: 'Past simple & Past continuous', ar: 'الماضي البسيط والماضي المستمر',
      explain: ['الماضي البسيط (V2) لحدث تمّ وانتهى في وقت محدد من الماضي.', 'الماضي المستمر (was / were + V-ing) لحدث كان مستمرًا في لحظة من الماضي.', 'إذا قطع حدثٌ قصير حدثًا طويلًا: القصير ماضٍ بسيط، والطويل ماضٍ مستمر بعد while / when / as.', 'إذا وقع حدثان قصيران متتاليان: كلاهما ماضٍ بسيط.'],
      examples: ['In 1903, they received the Nobel Prize.', 'By the 1920s, she was becoming very sick.', 'When the war started, Marie supplied over 200 X-ray machines.', 'When (As) she was looking for a laboratory, she met another scientist.'],
    },
    {
      title: 'Past perfect', ar: 'الماضي التام',
      explain: ['التكوين: had + التصريف الثالث (V3).', 'نستخدمه للتأكيد على أن حدثًا وقع قبل حدث آخر أو قبل نقطة زمنية في الماضي.', 'كلمات مساعدة: after, before, as soon as, by the time, once, until, when.'],
      examples: ['By then (2008), he had published over 30 books.', 'They returned a year later, but their village had disappeared.', 'He published his first book after he had been there for just a year.'],
    },
    {
      title: 'Proper nouns', ar: 'أسماء العَلَم (تبدأ بحرف كبير)',
      explain: ['المدن والأماكن: Jerusalem, the Dead Sea, the Sinai Desert.', 'المعالم: the Al-Aqsa Mosque, Ramallah Police Station.', 'الدول والجنسيات: Spain, Jordan, Spanish, Jordanian.', 'الأشخاص والألقاب: Adnan Maqdisi, Mr Smith, Dr Frost, Grandad.', 'المؤسسات والأحداث: the United Nations, the Arab Bank, the Second World War.', 'عناوين الكتب والصحف: Al Quda Daily.', 'الاختصارات: the UN, the PLO, the USA, the UK.'],
      examples: ['Jerusalem', 'the Al-Aqsa Mosque', 'the United Nations'],
    },
  ],
};
