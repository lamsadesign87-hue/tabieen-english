import { mc, fb, rw, op, g } from './q.js';

const K = ['completely negative', 'partly positive, partly negative', 'partly positive, partly unsure'];

export default {
  id: 10,
  title: "Talking about tomorrow's world",
  titleAr: 'الحديث عن عالم الغد',
  color: '#a8481c',
  vocab: [
    ['actual(ly)', 'فعلي / في الواقع'], ['all over', 'في كل أنحاء'], ['avoid', 'يتجنّب'], ['cruel', 'قاسٍ'], ['fail', 'يفشل / يخفق'],
    ['improve', 'يتحسّن / يحسّن'], ['oppress', 'يضطهد'], ['particular(ly)', 'خاص / على وجه الخصوص'], ['starve', 'يتضوّر جوعًا'],
    ['survive', 'ينجو / يبقى على قيد الحياة'], ['true', 'صحيح'],
  ],
  wordForms: ['disaster (n) كارثة — disastrous (adj) كارثي', 'force (n) قوة — force (v) يُجبر', 'increase (v) يزداد — decrease (v) يتناقص', 'peace (n) سلام — peaceful (adj) سلمي — peacefully (adv) بسلام', 'prevent (v) يمنع — prevention (n) وقاية'],
  lessons: [
    {
      n: 1, title: 'Future good – or future terrible?', titleAr: 'المفردات ونص القراءة: المستقبل', pages: [32, 33, 34], reading: 'future',
      exercises: [
        g('u10-look', 32, 'Look at the next page. Answer the questions.', 'انظر إلى صفحة النص.', [
          op('Where do you think you could find this page?', 'On a website: an online discussion page.'),
          op('What do the pictures at the top show and how do they look different?', 'Two pictures of the Earth: one looks green, blue and healthy; the other looks damaged and burning.'),
        ]),
        g('u10-speakers', 32, 'Read and tick: how does each speaker seem?', 'حدّد موقف كل متحدث.', [
          mc('Rosa', K, 0), mc('Liam', K, 1), mc('Hisako', K, 1), mc('Simu', K, 0), mc('Basim', K, 2),
        ], { ctx: true }),
        g('u10-summary', 34, 'Read and complete the summary. Add other new words from period 1.', 'أكمل الملخص.', [
          fb('Rosa sees the future for people as ___.', 'disastrous'),
          fb('She asks why we are so ___ to other people and why we kill and ___ other people so much, instead of living together ___.', ['cruel', 'oppress', 'peacefully']),
          fb('Liam agrees that the many wars ___ the world are tragic. However, he says that we have at least ___ another huge world war, thanks to the UN.', ['all over', 'avoided']),
          fb('Basic medical care is improving and so is the ___ of disease. She asks whether they will ___ tomorrow because there may not be enough food.', ['prevention', 'starve']),
          fb('Traditional crops in his part of the world often ___ to grow. He says that climate change will soon ___ millions to become refugees.', ['fail', 'force']),
        ], { ctx: true }),
        g('u10-read', 34, 'Read the passage again and answer the questions.', 'أجب عن الأسئلة.', [
          op('Liam agrees that the wars today are terrible, but what positive point does he make?', 'Another huge world war has been avoided since the UN was set up in 1945.'),
          op('Hisako agrees that disease is a big problem, but what positive point does she make?', 'Basic medical care and disease prevention are improving, so more people are surviving.'),
          op('What are Hisako and Simu both worried about?', 'Whether there will be enough food for everyone.'),
          op('Why is the problem getting particularly bad in Simu’s part of the world?', 'Because parts of Africa are getting hotter and drier and traditional crops often fail.'),
          op('What does he predict will happen as a result?', 'Millions of people will be forced to leave their land and become refugees.'),
          op('Why do you think Basim knows something about new crops?', 'He says crops are being developed to grow in harder conditions, so he has probably read or heard about it.'),
        ], { ctx: true }),
      ],
    },
    {
      n: 2, title: 'The passive', titleAr: 'المبني للمجهول', pages: [35],
      exercises: [
        g('u10-rules', 35, 'Read the examples. Tick the best way to complete the statements.', 'اختر التكملة الصحيحة.', [
          mc('1. To produce present and past tense passives we use forms of … + past participle.', ['be', 'have + be'], 0),
          mc('2. To produce perfect tense passives we use forms of … + past participle.', ['be', 'have + be'], 1),
          mc('3. To talk about the future in the passive we can use … + past participle (Examples 7–8).', ['be', 'will + be'], 1),
          mc('4. We can also use … + past participle for the future (Examples 9–10).', ['be', 'going to + be'], 1),
        ], { ctx: true }),
        g('u10-pass', 35, 'Change to passive forms. Add by + agent if necessary.', 'حوّل إلى المبني للمجهول.', [
          rw('By the end of World War II, this tragic and disastrous event had killed as many as 85 million people.', ['By the end of World War II, as many as 85 million people had been killed by this tragic and disastrous event.', 'As many as 85 million people had been killed by this tragic and disastrous event by the end of World War II.']),
          rw('It had also destroyed hundreds of great cities in many countries.', ['Hundreds of great cities in many countries had also been destroyed.', 'Hundreds of great cities in many countries had also been destroyed by it.']),
          rw('The world’s leaders required a new organization to help prevent future wars.', ["A new organization was required by the world's leaders to help prevent future wars.", 'A new organization was required to help prevent future wars.']),
          rw('As a result, a group of 50 countries created the United Nations in 1945.', ['As a result, the United Nations was created by a group of 50 countries in 1945.', 'As a result, the United Nations was created in 1945 by a group of 50 countries.']),
          rw('All over the world since 1945, people in danger have needed the UN’s protection.', ["All over the world since 1945, the UN's protection has been needed by people in danger."]),
          rw('Today, UN people are carrying out United Nations operations in many places.', ['Today, United Nations operations are being carried out by UN people in many places.', 'Today, United Nations operations are being carried out in many places by UN people.']),
          rw('Clearly, we need the UN now as much as we have ever needed it.', ['Clearly, the UN is needed now as much as it has ever been needed.']),
        ]),
      ],
    },
    {
      n: 3, title: 'Listening and a formal letter', titleAr: 'الاستماع والرسالة الرسمية', pages: [36],
      note: 'تمرين الاستماع (1) يحتاج إلى التسجيل الصوتي، وهو غير موجود في الرزمة؛ لذلك لم يُنشأ له تصحيح. جدول النقاط ظاهر في صفحة الرزمة ليستخدمه المعلم في الصف.',
      exercises: [
        g('u10-letter', 36, 'Choose and add the correct connectors for the body of the letter.', 'اختر أداة الربط الصحيحة.', [
          mc('We are writing to you today (1) … speak for young people about the future of our planet.', ['and', 'in order to'], 1),
          mc('It is generally agreed that climate change is happening largely (2) … the Earth’s atmosphere is being polluted by gases from fossil fuels.', ['because', 'because of'], 0),
          mc('(3) … global temperatures are rising,', ['As a result,', 'However,'], 0),
          mc('(4) … in hotter, drier areas food production is falling.', ['but', 'and'], 1),
          mc('There are several possible actions. (5) … the quantity of energy that we use could be cut.', ['For example,', 'Moreover,'], 0),
          mc('(6) … clean new energy sources could be developed.', ['Although,', 'On the other hand,'], 1),
          mc('We believe that it will be necessary to do both (7) … pollution can be controlled enough.', ['so that', 'as'], 0),
          mc('We hope that the UN will do everything possible (8) … help make the future a better one.', ['so', 'to'], 1),
        ], { ctx: true }),
        g('u10-write', 36, 'Write a letter about population growth. Use the notes in activity 1.', 'اكتب رسالة رسمية عن النمو السكاني. تضم: عنوان المدرسة، التاريخ، وعنوان الأمم المتحدة (The Secretary General, The United Nations, 1st Avenue, Manhattan, New York NY 10017) ثم Dear Sir وعنوان الرسالة Towards a better future وتُختم بـ Yours faithfully.', [
          op('Your letter', 'Dear Sir,\nTowards a better future\nWe are writing to you today in order to speak for young people about population growth. The population is growing because better health care is being given and fewer people are dying violently. As a result, more children are surviving and people are living longer. There are several possible actions. For example, family size could be allowed to fall naturally. In this way, fewer resources will be needed. We hope that the UN will do everything possible to help make the future a better one.\nYours faithfully,'),
        ]),
      ],
    },
  ],
  grammar: [
    {
      title: 'The passive', ar: 'المبني للمجهول',
      explain: ['القاعدة: المفعول به + be (بزمن الجملة) + V3 (+ by الفاعل عند الحاجة).', 'المضارع المستمر: am/is/are being + V3 — الماضي البسيط: was/were + V3.', 'المضارع/الماضي التام: have/has/had been + V3.', 'المستقبل: will be + V3 أو am/is/are going to be + V3.'],
      examples: ['Crops are being developed.', 'The UN was set up in 1945.', 'We have been given this world.', 'Millions will be forced to leave.', 'What’s going to be done about it?'],
    },
    {
      title: 'Connectors', ar: 'أدوات الربط في الرسالة الرسمية',
      explain: ['السبب: because + جملة ، because of + اسم.', 'النتيجة: As a result, …', 'المثال والإضافة: For example, … / Moreover, …', 'المقابلة: However, … / On the other hand, …', 'الغرض: in order to + مصدر ، so that + جملة.'],
      examples: ['Global temperatures are rising. As a result, food production is falling.'],
    },
  ],
};
