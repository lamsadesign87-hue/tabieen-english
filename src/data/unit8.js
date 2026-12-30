import { mc, fb, op, g } from './q.js';

const bank = ['academic', 'apply', 'career', 'carpenter', 'determined', 'literary', 'practical', 'qualification', 'stream', 'such as', 'technical', 'vocational', 'whatever', 'ability', 'competitive'];

// التمارين نفسها مكررة في الرزمة (الحصة 1 ص 49 والحصة 2 ص 50)
const words = [
  fb('A: Ali is only 13, but I think he has the natural ___ to be a great athlete. B: Yes, and he’s also very ___. He always wants to win!', ['ability', 'competitive']),
  fb('A: Has Mazen ___ for any jobs yet? B: Yes, lots, but there’s a problem: he hasn’t got any ___.', ['applied', 'qualifications|qualification']),
  fb('A: Which ___ will Mona join in Grade 11? Does she want to do sciences? B: No, she’s much more interested in history, so she’ll take the ___ route.', ['stream', 'literary']),
  fb('A: Zina is really ___ to build her own computer. B: But look at all these ___ instructions! Will she understand them?', ['determined', 'technical']),
  fb('A: Tariq isn’t interested in anything ___ like sciences or languages. He’s going to take the ___ route instead. B: Yes, he wants to do something ___. I think he could be a good builder.', ['academic', 'vocational', 'practical']),
];
const questions = [
  op('How is school in Germany and France different from the Palestinian system?', 'There, students continue with most of their subjects until they graduate, but the Palestinian system offers choices.'),
  op('Give examples of careers that the two different routes take students towards.', 'Academic route: scientist (and other university careers). Vocational route: carpenter, nurse, builder, farmer, office or technical jobs.'),
  op('What can happen if a student makes the wrong choice in Grade 10?', 'They may become bored, do badly, leave school with weak qualifications and get a “dead-end” job.'),
  op('Why may the job of doctor or engineer not be a good job?', 'Because a job is only good if it is right for you.'),
];
const refer = [
  op('Line 9: With careful thinking, “that” shouldn’t happen.', 'Becoming bored and doing badly (because of choosing badly).'),
  op('Line 19: …, and in “the other”, you’ll study subjects such as history, …', 'The other stream (the literary stream).'),
  op('Lines 24–25: In today’s competitive world, you’ll need to “be”!', 'To be the best you can.'),
  op('Line 10: … a future in a “‘dead-end’ job”. (meaning)', 'A job with no chance of progress and no future.'),
  op('Lines 11–12: … because they are “‘good’ jobs”. (meaning)', 'Jobs that people think are important and respected.'),
];

export default {
  id: 8,
  title: 'Which way at 16?',
  titleAr: 'أي طريق تختار في السادسة عشرة؟',
  color: '#b5541f',
  vocab: [
    ['academic', 'أكاديمي'], ['apply', 'يتقدّم بطلب'], ['career', 'مهنة / مسار مهني'], ['carpenter', 'نجّار'],
    ['determined', 'مصمّم / عازم'], ['literary', 'أدبي'], ['practical', 'عملي'], ['qualification', 'مؤهّل'], ['stream', 'فرع (دراسي)'],
    ['such as', 'مثل'], ['technical', 'تقني / فني'], ['vocational', 'مهني'], ['whatever', 'أيًّا كان'],
  ],
  wordForms: ['able (adj) قادر — ability (n) قدرة', 'compete (v) ينافس — competitive (adj) تنافسي', 'organization (n) منظمة / تنظيم — organize (v) ينظّم', 'science (n) علم — scientific (adj) علمي', 'special (adj) خاص — specialize (in) (v) يتخصص'],
  lessons: [
    {
      n: 1, title: 'Which way now?', titleAr: 'المفردات ونص القراءة: أي طريق الآن؟', pages: [17, 18, 19], reading: 'whichway',
      exercises: [
        g('u8-pics', 17, 'Look at the pictures and the passage heading.', 'انظر إلى الصور وعنوان النص.', [
          op('What do the pictures around the passage show?', 'A car engine, a tractor, a laptop with a chart, a stethoscope, a brick and trowel, a tray of drinks, a cash register, a saw and chisel, and a whiteboard.'),
          op('What might the passage be about?', 'Choosing a study route and a future career.'),
          op('What jobs do the things in the pictures make you think of?', 'Mechanic, farmer, office worker, doctor or nurse, builder, waiter, shop worker, carpenter, teacher.'),
        ]),
        g('u8-words', 19, 'Add new words from activity 1. Make any changes needed.', 'أكمل بكلمات الدرس.', words, { bank }),
        g('u8-read', 19, 'Read the passage again and answer the questions.', 'أجب عن الأسئلة.', questions, { ctx: true }),
        g('u8-refer', 19, 'Underlined words and phrases.', 'المرجع والمعنى.', refer, { ctx: true }),
      ],
    },
    {
      n: 2, title: 'Conditionals: Type 2 and Type 3', titleAr: 'الجمل الشرطية: النوع الثاني والثالث', pages: [20, 21],
      exercises: [
        g('u8-words2', 20, 'Add new words from activity 1 (repeated in the pack).', 'تمرين مكرر في الرزمة للمراجعة.', words, { bank, repeat: true }),
        g('u8-read2', 20, 'Read the passage again and answer (repeated).', 'تمرين مكرر في الرزمة.', questions, { ctx: true, repeat: true }),
        g('u8-refer2', 20, 'Underlined words and phrases (repeated).', 'تمرين مكرر في الرزمة.', refer, { ctx: true, repeat: true }),
        g('u8-rules', 21, 'Read the examples. Tick the best way to complete the statements.', 'اختر التكملة الصحيحة.', [
          mc('1. Example 1 (If you were born again now …) is … This is a Type 2 conditional.', ['real', 'unreal'], 1),
          mc('2. Example 2 (If you had been born in 1700 …) is … This is a Type 3 conditional.', ['real', 'unreal'], 1),
          mc('3. The Type 3 if-clause verb goes one tense farther into the …', ['past', 'future'], 0),
          mc('4. Example 3 shows that the conditional idea …', ['must be in one sentence', 'can break into two sentences'], 1),
          mc('5. Example 4 shows that the if idea …', ['is always stated', 'may be understood and not stated'], 1),
        ], { ctx: true }),
        g('u8-short', 21, 'Give the students’ short answers (If I had been born 300 years ago …).', 'أكمل بصيغة would have + V3.', [
          fb("I'm sure I ___ a very simple life. (have)", 'would have had'),
          fb("I'm sure I ___ very poor. (be)", 'would have been'),
          fb('I guess we ___ very long hours. (work)', 'would have worked'),
          fb("I'm sure I ___ to bed very early. (often go)", 'would often have gone|would have often gone'),
          fb('I guess I ___ to school. (not go)', "would not have gone|wouldn't have gone"),
          fb('I guess we ___ to read or write. (not learn)', "would not have learned|would not have learnt|wouldn't have learned|wouldn't have learnt"),
          fb("I'm sure we ___ much money. (not make)", "would not have made|wouldn't have made"),
          fb("I'm sure I ___ much health care. (not get)", "would not have got|would not have gotten|wouldn't have got|wouldn't have gotten"),
        ]),
      ],
    },
    {
      n: 3, title: 'Personal statement', titleAr: 'كتابة البيان الشخصي', pages: [22], reading: 'jenny', tool: 'qualities',
      exercises: [
        g('u8-write', 22, 'Write about yourself like Jenny.', 'اكتب فقرتين عن نفسك على نمط Jenny.', [
          op('1. Interests and possible career', 'My most important area of interest is … For example, I love … Because of these interests, I am thinking about a career as a …'),
          op('2. Personal qualities', 'I feel I have several personal qualities which will be very important in the future. Most importantly, I believe that I am very … For example, … I am also very …, and so I …'),
        ]),
      ],
    },
  ],
  grammar: [
    {
      title: 'Conditional Type 2', ar: 'الشرطية الثانية (موقف غير حقيقي الآن أو مستقبلًا)',
      explain: ['If + ماضٍ بسيط ، … would + المصدر.'],
      examples: ['If you were born again now, you would have to start your life again.', 'If you lived in Germany, things would be organized differently.'],
    },
    {
      title: 'Conditional Type 3', ar: 'الشرطية الثالثة (حدث لم يقع في الماضي)',
      explain: ['If + had + V3 ، … would have + V3.', 'يمكن أن تنقسم الفكرة إلى جملتين: What if …? You would have …', 'قد يكون شرط if مفهومًا من السياق دون ذكره.'],
      examples: ['If you had been born in 1700, you would not have had any education.', 'What if you had been born in 1900? You would have had more choices.'],
    },
    {
      title: 'Zero and First conditionals', ar: 'الشرطية الصفرية والأولى (من ورقة المراجعة والنموذج)',
      explain: ['الصفرية (حقيقة ثابتة): If + مضارع بسيط ، مضارع بسيط.', 'الأولى (احتمال مستقبلي): If + مضارع بسيط ، will + المصدر.'],
      examples: ['If we boil water, it turns into vapor.', 'If it is fine tomorrow, we will go to the coast.'],
    },
  ],
};
