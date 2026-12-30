import { mc, fb, rw, op, g } from './q.js';

const art = (q, a) => mc(q, ['a', 'some'], a);

export default {
  id: 9,
  title: 'Healthy eating – healthy body',
  titleAr: 'غذاء صحي – جسم سليم',
  color: '#6b4a8c',
  vocab: [
    ['balanced', 'متوازن'], ['calorie', 'سُعر حراري'], ['contain', 'يحتوي'], ['diet', 'نظام غذائي'], ['fuel', 'وقود'],
    ['likely', 'من المحتمل'], ['make up for', 'يعوّض'], ['nutrient', 'عنصر غذائي'], ['on the other hand', 'من ناحية أخرى'],
    ['overweight', 'زائد الوزن'], ['pie', 'فطيرة'], ['portion', 'حصة (من الطعام)'], ['teenager (teen)', 'مراهق'],
  ],
  wordForms: ['day (n) يوم — daily (adj) يومي', 'surprised (adj) متفاجئ — surprising (adj) مفاجئ — surprisingly (adv) على نحو مفاجئ'],
  lessons: [
    {
      n: 1, title: 'How to be healthier (1)', titleAr: 'المفردات ونص القراءة: كيف تكون أكثر صحة', pages: [28, 29, 30], reading: 'healthier',
      exercises: [
        g('u9-menu', 28, 'Look at the menu and at the food.', 'انظر إلى القائمة والطعام.', [
          op('Say what two people have ordered.', 'A burger, chicken pieces, two portions of fries and two drinks.'),
          op('Work out how much everything will cost.', 'It depends on the sizes you choose. Example: large burger $4.00 + chicken $3.20 + standard fries $1.30 + large fries $1.70 + large drink $1.20 + standard drink $0.80 = $12.20.'),
        ]),
        g('u9-read', 28, 'Read and answer the questions.', 'اقرأ وأجب.', [
          op('Whose health is the writer worried about?', 'The health of American teenagers.'),
          op('What are many young Americans doing less than before?', 'Sports and other energetic activities.'),
          op('What do many American teenagers not do in the morning?', 'They do not eat breakfast.'),
          op('What are a lot of American teens doing more than before?', 'Eating junk food.'),
          op('What is happening to the weight of these people?', 'It is going up: many are becoming overweight.'),
        ], { ctx: true }),
        g('u9-words', 30, 'Add other new words from Activity 1. Make any changes needed.', 'أكمل بكلمات الدرس.', [
          fb('A: What did you have for dinner? B: I had a delicious spinach ___ and vegetables.', 'pie'),
          fb('A: When do children become ___? B: From thirteen and they remain in their ___ until they are 20.', ['teenagers', 'teens']),
          fb('A: My ___ isn’t very healthy. I think I eat too much meat. B: Well, perhaps you just need to eat smaller ___ of meat.', ['diet', 'portions']),
          fb('A: Do you miss some important ___ if you don’t eat enough fruit and vegetables? B: That’s correct. They’re very important to a ___ diet.', ['nutrients', 'balanced']),
          fb('A: In many countries, people get a lot of the ___ they need from bread. B: But they don’t eat much bread in East Asia, so they ___ that by eating lots of rice.', ['fuel|calories|nutrients', 'make up for']),
          fb('A: If you don’t have much energy in the morning, it’s ___ you haven’t eaten breakfast. B: Yes, it’s very important to eat something that ___ lots of calories. That’s what will give you the ___ that you need for the day ahead.', ['likely', 'contains', 'fuel']),
        ], { bank: ['balanced', 'calorie', 'contain', 'diet', 'fuel', 'likely', 'make up for', 'nutrient', 'on the other hand', 'overweight', 'pie', 'portion', 'teenager'] }),
        g('u9-nums', 30, 'Say what these numbers refer to.', 'إلى ماذا تشير الأرقام؟', [
          op('15', 'Carrie Choi’s age.'), op('7:15', 'The time Carrie has to be on the school bus.'),
          op('20%', 'The US teenagers who do not eat breakfast.'), op('17%', 'The American teenagers who are now very overweight.'),
        ], { ctx: true }),
      ],
    },
    {
      n: 2, title: 'Articles and relative clauses', titleAr: 'أدوات التعريف والتنكير، وجمل الوصل', pages: [30, 31],
      exercises: [
        g('u9-art', 30, 'Read the examples. Tick the best way to complete the statements.', 'اختر التكملة الصحيحة.', [
          mc('1. Examples 1 and 2 use “a” and “some” to talk about …', ['something new', 'something that has been talked about before'], 0),
          mc('2. In Example 1 there is no plural form. It is …', ['countable', 'uncountable'], 1),
          mc('3. The things in Example 2 have singular and plural forms. They are …', ['countable', 'uncountable'], 0),
          mc('4. Example 3 …', ['introduces a new idea', 'talks about an idea for a second time'], 0),
          mc('5. Example 4 …', ['introduces a new idea', 'talks about an idea for a second time'], 1),
          mc('6. Examples 5 and 6 mean …', ['some cars and some food', 'types of things'], 1),
          mc('7. Generic statements like Examples 5 and 6 … articles.', ['use', "don't use"], 1),
        ], { ctx: true }),
        g('u9-shop', 30, 'Say what Tim and Sarah are going to buy. Use a/an or some.', 'اختر a أو some.', [
          art('Tim is going to buy … melon.', 0), art('Tim is going to buy … butter.', 1), art('Tim is going to buy … soup.', 1),
          art('Tim is going to buy … olives.', 1), art('Tim is going to buy … kitchen knife.', 0),
          art('Sarah is going to buy … milk.', 1), art('Sarah is going to buy … tea bags.', 1), art('Sarah is going to buy … pan.', 0),
          art('Sarah is going to buy … bowl.', 0), art('Sarah is going to buy … new plates.', 1),
        ]),
        g('u9-rel-rules', 31, 'Relative clauses: tick the best way to complete the statements.', 'قواعد جمل الوصل.', [
          mc('1. The relative clauses in all the examples add … information.', ['necessary', 'unnecessary'], 0),
          mc('2. In relative clauses about people we can use …', ['who or that', 'which or that'], 0),
          mc('3. In relative clauses about things we can use …', ['who or that', 'which or that'], 1),
          mc('4. In Examples 1 and 2, who and which are … of their relative clauses.', ['the subject', 'the object'], 0),
          mc('5. In Examples 3 and 4, who and which are … of their relative clauses.', ['the subject', 'the object'], 1),
          mc('6. In Examples 1–4, the relative clause comes … of the sentence.', ['in the middle', 'at the end'], 1),
          mc('7. In Examples 5–6, the relative clause comes … of the sentence.', ['in the middle', 'at the end'], 0),
        ], { ctx: true }),
        g('u9-rel', 31, 'Match the sentence halves and add who or which.', 'صل النصفين باستخدام who أو which.', [
          rw('Loch Ness is a large lake. (It reaches across the north of Scotland.)', ['Loch Ness is a large lake which reaches across the north of Scotland.', 'Loch Ness is a large lake that reaches across the north of Scotland.']),
          rw('Things used to be seen by people. (They lived and worked near the lake.)', ['Things used to be seen by people who lived and worked near the lake.', 'Things used to be seen by people that lived and worked near the lake.']),
          rw('There is an ancient story of a man. (A huge monster approached him.)', ['There is an ancient story of a man who a huge monster approached.', 'There is an ancient story of a man whom a huge monster approached.', 'There is an ancient story of a man that a huge monster approached.']),
          rw('From 1933, there were new roads. (People used them to get to the lake.)', ['From 1933, there were new roads which people used to get to the lake.', 'From 1933, there were new roads that people used to get to the lake.']),
        ]),
      ],
    },
  ],
  grammar: [
    {
      title: 'Articles: a / an, some, the, no article', ar: 'أدوات التنكير والتعريف',
      explain: ['a / an: اسم مفرد معدود يُذكر لأول مرة. some: جمع أو غير معدود يُذكر لأول مرة.', 'the: شيء ذُكر سابقًا أو معروف للسامع.', 'دون أداة: عند الحديث عن النوع عمومًا (Cars need fuel).'],
      examples: ['I’d like a burger and some fries.', 'Junk food is part of the problem.', 'Food gives nutrients.'],
    },
    {
      title: 'Defining relative clauses', ar: 'جمل الوصل المحدِّدة: who / which / that',
      explain: ['who / that للأشخاص، which / that للأشياء.', 'تضيف معلومة ضرورية لتحديد المقصود.', 'نحذف الضمير الذي حلّ who/which محلّه (فاعلًا كان أو مفعولًا).'],
      examples: ['Tim Dinsdale was an engineer who gave up his career to find Nessie.', 'He filmed an object which appeared to be the real thing.', 'The oldest report that we have goes back 1,500 years.'],
    },
    {
      title: 'Purpose: so that / in order to / so as to', ar: 'التعبير عن الغرض (من أوراق العمل)',
      explain: ['so that + فاعل + can/could + المصدر.', 'in order to / so as to + المصدر.'],
      examples: ['My mother went to the market so that she could buy some vegetables.', 'Your stomach needs fibre in order to work well.'],
    },
  ],
};
