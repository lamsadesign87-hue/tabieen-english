// أوراق المراجعة ونماذج الاختبارات كما وردت في الرزمة (بترتيبها).
import { mc, tf, fb, rw, op, g } from './q.js';

const bankItems = (list) => list.map(([q, a, note]) => fb(q, a, note));

export default [
  {
    id: 'ws4', unit: 4, title: 'Revision Worksheet Unit 4', titleAr: 'ورقة مراجعة الوحدة 4', pages: [7],
    sections: [
      g('ws4-r', 7, 'Reading: answer the questions.', 'القراءة', [
        op('Why did Helen need another way out?', 'Thick smoke was coming under the door, and the outside door was in the kitchen.'),
        op('What made Helen jump at the end?', 'An explosion smashed her window and flames shot out.'),
        tf('Helen was very strong and jumped from the beginning.', false),
        op('Helen was lucky because …', 'some neighbors heard her and called the fire service, and Dave caught her.'),
        op('The verb “couldn’t” (line 9) refers to …', 'jump'),
      ], { reading: 'helen', ctx: true, section: 'reading' }),
      g('ws4-v1', 7, 'Fill in the blanks with words from the list.', 'المفردات', bankItems([
        ['In life, we have to ___ with different types of people.', 'deal with'],
        ['The doctor came to ___ the patient.', 'examine'],
        ['People ___ when the baby was saved from the accident.', 'cheered'],
        ['She was sad and ___, and so she didn’t know what to do.', 'desperate'],
      ]), { bank: ['examine', 'desperate', 'ladder', 'deal with', 'cheered'], section: 'vocab' }),
      g('ws4-v2', 7, 'Choose the correct answer.', 'اختر', [
        mc('We heard a strong … yesterday.', ['explode', 'explosion'], 1),
        mc('It is necessary to … ourselves from danger.', ['protect', 'protection'], 0),
      ], { section: 'vocab' }),
      g('ws4-l1', 7, 'Complete with the -ing or -ed adjective.', 'صفات ing / ed', [
        fb('I read an ___ book yesterday. (interest)', 'interesting'),
        fb('I was really ___ when I saw her screaming. (shock)', 'shocked'),
      ], { section: 'language' }),
      g('ws4-l2', 7, 'Choose from the words in brackets.', 'صفة أم ظرف', [
        mc('He was … happy when he finished school.', ['extreme', 'extremely'], 1),
        mc('They are studying …', ['hard', 'hardly'], 0),
        mc('Vegetables are so … for the body.', ['healthy', 'healthily'], 0),
        mc('We are doing pretty …', ['good', 'well'], 1),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'ws5', unit: 5, title: 'Revision Worksheet Unit 5', titleAr: 'ورقة مراجعة الوحدة 5', pages: [8],
    sections: [
      g('ws5-r', 8, 'Reading: answer the questions.', 'القراءة', [
        op('When do the sun’s heat, air and water become dangerous?', 'When the sun’s heat and air are combined with water, for example in hurricanes.'),
        op('Why couldn’t the people in Bangladesh escape the hurricane in 1970?', 'The transport system was bad, people were poor and there was almost no warning.'),
        tf('A few people died in the hurricane that hit Bangladesh in 1970.', false, '500,000 people died.'),
        op('Line 5: “800 km” refers to …', 'how wide a hurricane can be (the distance across it).'),
        op('“world’s most expensive hurricane” means …', 'the hurricane that caused the most costly damage in the world.'),
      ], { reading: 'hurricane', ctx: true, section: 'reading' }),
      g('ws5-v', 8, 'Complete with words from the list.', 'المفردات', bankItems([
        ['The storm caused a lot of ___. It smashed boats and flooded buildings.', 'destruction'],
        ["Peter's fallen into the sea and he can't swim. He's completely ___.", 'helpless'],
        ['The ___ has fallen to –10°C.', 'temperature'],
        ['___ are burning the forest.', 'flames'],
      ]), { bank: ['temperature', 'destruction', 'ambulance', 'helpless', 'flames'], section: 'vocab' }),
      g('ws5-l1', 8, 'Choose the correct answer.', 'اختر', [
        mc('Rami worked … his sister Nuha.', ['harder than', 'more hardly than', 'hard than'], 0, 'في الرزمة: (harder / more hardly / hard).'),
        mc('The boys sang … of all.', ['good', 'bad', 'the best', 'worst'], 2),
        mc('The mountain is too … to climb.', ['lower', 'height', 'high', 'higher'], 2),
        mc('Ahmad is … tall as his brother.', ['so', 'such', 'as', 'more'], 2),
        mc('She writes … than her sister.', ['neater', 'more neatly', 'most neatly', 'the neatest'], 1),
      ], { section: 'language' }),
      g('ws5-l2', 8, 'Rewrite using the words in brackets.', 'أعد الصياغة', [
        rw('It was an easy exam. I did really well. (such … that)', 'It was such an easy exam that I did really well.'),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'ws6', unit: 6, title: 'Revision Worksheet Unit 6', titleAr: 'ورقة مراجعة الوحدة 6', pages: [9],
    sections: [
      g('ws6-r1', 9, 'A: Answer the questions.', 'القراءة: أجب', [
        op('When and where was Darwish born?', 'He was born in 1942 in Al-Birwah, near Acre.'),
        op("Why did Darwish's family leave to Lebanon?", 'Because the Israelis attacked in 1948 and the family were forced to leave.'),
        op('When did he publish his first book?', 'In about 1960, a year after he joined a Haifa newspaper in 1959.'),
      ], { reading: 'darwish', ctx: true, section: 'reading' }),
      g('ws6-r2', 9, 'B: Choose / complete. C: True or False.', 'اختر وأكمل، ثم صح أو خطأ', [
        mc('Darwish lived in many cities including …', ['Iraq', 'London', 'Berlin'], 1),
        op('Darwish was glad that people in Palestine …', 'had not forgotten him.'),
        op('What do “village”, “they” and “there” refer to?', 'village: Al-Birwah — they: Darwish and his family — there: the Haifa newspaper.'),
        tf('Mahmoud Darwish became a refugee at the age of 10.', false, 'كان عمره نحو 6 سنوات (1942 – 1948).'),
        tf('A Jewish settlement stood in the place of Al-Birwa.', true),
        tf('Darwish used to travel without a travel permit.', true),
      ], { ctx: true, section: 'reading' }),
      g('ws6-v', 9, 'Complete with words from the box.', 'المفردات', bankItems([
        ['Darwish ___ over thirty books and most were about Palestine.', 'published'],
        ['People in ___ camps suffer from terrible conditions.', 'refugees|refugee'],
        ["My nephew doesn't live here now. He's moved to live ___.", 'abroad'],
        ['The Israelis are establishing new ___ everywhere in the West Bank.', 'settlements'],
      ]), { bank: ['settlements', 'delighted', 'refugees', 'published', 'abroad'], section: 'vocab' }),
      g('ws6-l', 9, 'Choose the correct verbs.', 'اختر الفعل (الترقيم في الرزمة يتخطى الرقم 2)', [
        mc('While I …, it started raining.', ['walk', 'walked', 'was walking'], 2),
        mc('They were watching TV when their house …', ['collapsed', 'collapse', 'was collapsed'], 0),
        mc('When they returned home, their car …', ['disappear', 'disappeared', 'had disappeared'], 2),
        mc('By the 1960, Darwish … the most infectious diseases.', ['published', 'have published', 'had published'], 2, 'نص الجملة كما في الرزمة، ويبدو فيه خطأ مطبعي (infectious diseases).'),
        mc('By the time Jamila … school, she had published many poems.', ['leave', 'left', 'was leaving'], 1),
        mc('Last year, I … my holiday working in a supermarket.', ['spend', 'spent', 'have spent'], 1),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'model2', unit: 'm2', exam: true, title: 'Model Test – Module 2 (Units 4–6)', titleAr: 'اختبار نموذجي: الوحدات 4–6', pages: [10, 11, 12],
    sections: [
      g('m2-r', 10, 'Reading: answer the questions.', 'القراءة', [
        op('Why are hurricanes the most destructive among natural forces?', 'They combine the sun’s heat, air and water, and hit land so powerfully that they destroy everything in their path.'),
        op("What made Hurricane Andrew the world's most expensive hurricane?", 'It did enormous damage.'),
        op('How did people in Bangladesh behave when the storm approached in 1970?', 'They could only wait helplessly.'),
        tf('Getting information about the hurricane before it happens can save the lives of many people.', true),
        tf('We can completely stop the forces of nature with the help of technology and transport.', false),
        op('Line 13: “most” had escaped by car — refers to …', 'most people.'),
        op('Line 22: before “the next” arrives — refers to …', 'the next huge disaster.'),
        op('“givers of life” means …', 'the sun’s heat and the air that we breathe.'),
        op('“work out” means …', 'calculate / find out.'),
      ], { reading: 'hurricanefull', ctx: true, section: 'reading' }),
      g('m2-v1', 11, 'A: Complete with words from the box.', 'المفردات', bankItems([
        ['My schedule is quite ___. I could arrange to meet with you any day next week.', 'flexible'],
        ['Eight people, including two children, were injured in the ___.', 'explosion'],
        ["Don't ___! You still have another chance to succeed.", 'give up'],
        ['The average annual ___ in Palestine is 700 mm.', 'rainfall'],
        ['New camps are being built to cope with the increasing numbers of ___.', 'refugees'],
        ["The whole report is badly written. ___, it isn't accurate.", 'moreover'],
      ]), { bank: ['rainfall', 'flexible', 'refugees', 'give up', 'moreover', 'explosion'], section: 'vocab' }),
      g('m2-v2', 11, 'B: Complete with pairs of opposites.', 'المتضادات', [
        fb('Lutfi is a rich man. He ___ many valuable presents from his friends. He usually ___ some of these presents to his family members.', ['receives', 'gives']),
        fb('Our flight will ___ the airport at 7 a.m. We expect to ___ in Cairo at 10 a.m.', ['leave', 'arrive']),
        fb('Fuad has been lost for a month. His family do not know if he is ___ or ___.', ['alive', 'dead']),
        fb('Her need to ___ money outweighs her desire to ___ it on fun.', ['save', 'spend']),
      ], { bank: ['alive', 'receive', 'spend', 'leave', 'give', 'save', 'arrive', 'dead'], section: 'vocab' }),
      g('m2-l1', 11, 'A: -ing or -ed adjectives.', 'صفات ing / ed', [
        fb('It was a cold, wet day and the children were ___. (bore)', 'bored'),
        fb("With no hope of a holiday life's very ___. (depress)", 'depressing'),
        fb('He was too ___ to admit that he had lied. (embarrass)', 'embarrassed'),
        op('Rain forests are filled with ___ animals.', 'interesting / amazing', 'لم تذكر الرزمة الفعل بين القوسين لهذه الجملة.'),
      ], { section: 'language' }),
      g('m2-l2', 11, 'B: Adjectives or adverbs.', 'صفة أم ظرف', [
        fb('Max is a brilliant singer. He sings ___. (good)', 'well|very well'),
        fb('Helen felt ___ that she was not injured. (happy)', 'happy'),
        fb('She plays the piano ___. (beautiful)', 'beautifully'),
        fb('This lake is ___ for swimmers. (dangerous)', 'dangerous'),
      ], { section: 'language' }),
      g('m2-l3', 11, 'C: Rewrite with the same meaning.', 'أعد الصياغة', [
        rw('My brother is taller than me. (as … as)', ['I am not as tall as my brother.', 'I am not as tall as my brother is.']),
        rw('Junk food is too unhealthy to children to eat. (healthy)', ['Junk food is not healthy enough for children to eat.'], 'نص الجملة كما في الرزمة (الأصوب: for children).'),
        rw('She paints beautifully. Everyone wants to buy her pictures. (so … that)', 'She paints so beautifully that everyone wants to buy her pictures.'),
        rw('My nephew was a helpful man. He went to the neighbors right away. (such … that)', 'My nephew was such a helpful man that he went to the neighbors right away.'),
      ], { section: 'language' }),
      g('m2-l4', 12, 'D: Correct forms of the verbs.', 'أزمنة الأفعال', [
        fb('My brother ___ his bike when he had an accident. (ride)', 'was riding'),
        fb('While I ___ football, I broke my leg. (play)', 'was playing'),
        fb('Hassan ___ the key which he ___ two days ago. (find / lose)', ['found', 'had lost|lost']),
        fb('The doctor ___ that she had caught polio. (realize)', 'realized|realised'),
        fb('The teacher left the class after the bell ___. (ring)', 'had rung|rang'),
        fb('In 1999, Ahmed Zuwail ___ Nobel Prize. (receive)', 'received|received the'),
      ], { section: 'language' }),
      g('m2-w', 12, 'Writing: write about an accident.', 'اكتب عن حادث وقع لك أو لصديق أو لأحد أفراد عائلتك. أفكار: school, fall, ambulance, paramedics, first aid, hospital, broken arm, doctor, hurt …', [
        op('Your paragraph', 'Last year, my friend had an accident at school. While he was playing, he fell and hurt his arm badly. A teacher gave him first aid and called an ambulance. The paramedics took him to hospital, where the doctor said that he had broken his arm. He recovered after six weeks.'),
      ], { section: 'writing' }),
    ],
  },
  {
    id: 'ws7', unit: 7, title: 'Revision Worksheet Unit 7', titleAr: 'ورقة مراجعة الوحدة 7', pages: [23],
    sections: [
      g('ws7-r', 23, 'Reading: answer the questions.', 'القراءة', [
        op('What is the result of having health care?', 'People are living longer, healthier lives than their parents and grandparents.'),
        op('How does modern care help people with disabilities?', 'It helps some to hear and see again, gives bionic arms, and helps them live like everyone else (e.g. ramps for wheelchairs).'),
        op('“no” (line 9) refers to …', 'Doctors cannot yet do the same for all disabled people.'),
        op('“it” (line 13) refers to …', 'the bionic arm.'),
        op('Complete: bionic arm could understand …', 'messages from the brain that made it move.'),
        tf('Medical science is helping all disabled people similarly.', false),
        tf('Dr. Way is interested in using bionic body parts.', true),
      ], { reading: 'drway', ctx: true, section: 'reading' }),
      g('ws7-v1', 23, 'Fill in with a suitable word.', 'المفردات', bankItems([
        ['The patient has already ___ after a successful operation.', 'recovered'],
        ['The cost of living is increasing ___ these days.', 'rapidly'],
        ['We ___ the trip three days ago because of the heavy rain.', 'put off'],
        ['Easy ___ are designed to help disabled people in walking.', 'ramps'],
      ]), { bank: ['put off', 'rapidly', 'ramps', 'recovered', 'diary'], section: 'vocab' }),
      g('ws7-v2', 23, 'Correct form of the words.', 'الصيغة الصحيحة', [
        fb('The new discovery is ___. (wonder)', 'wonderful'),
        fb('She wants to study ___ at the university. (medical)', 'medicine'),
      ], { section: 'vocab' }),
      g('ws7-l', 23, 'Change into delayed reported speech.', 'حوّل إلى الكلام المنقول', [
        rw('“How many students were there in the classroom?” Sami asked …', ['Sami asked how many students there had been in the classroom.', 'how many students there had been in the classroom']),
        rw("“Don't make so much noise!” My dad told me …", ['My dad told me not to make so much noise.', 'not to make so much noise']),
        rw("“I don't drink coffee anymore.” She said …", ['She said that she did not drink coffee anymore.', 'She said that she did not drink coffee any more.', 'that she did not drink coffee anymore']),
        rw('“Did the teacher give you your exam?” She asked me …', ['She asked me if the teacher had given me my exam.', 'She asked me whether the teacher had given me my exam.', 'if the teacher had given me my exam']),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'ws8', unit: 8, title: 'Revision Worksheet Unit 8', titleAr: 'ورقة مراجعة الوحدة 8', pages: [24],
    sections: [
      g('ws8-r', 24, 'Reading: answer the questions.', 'القراءة', [
        op('Why is it difficult and stressful to decide the right way?', 'Because there have never been so many choices to make before.'),
        op('Did people have a lot of choices in 1700?', 'No, they had very few choices: they usually followed their parents’ lives.'),
        op('How had things got better by 1900?', 'People had more choices and chances: they could travel by train, go to school for several years and buy more goods.'),
        op('No one had become computer programmer in 1900 because …', 'computers and these jobs had not yet been invented.'),
      ], { reading: 'rossi', ctx: true, section: 'reading' }),
      g('ws8-v1', 24, 'A: Complete with words from the box.', 'المفردات', bankItems([
        ['Both the academic and the vocational ___ are important for future life.', 'routes'],
        ['If you like farming, the ___ route may be the right choice.', 'vocational'],
        ['He did not get the job despite his high ___.', 'qualifications'],
        ['I am very ___, I go on trying even when things get difficult.', 'determined'],
      ]), { bank: ['determined', 'routes', 'vocational', 'qualifications', 'flexible'], section: 'vocab' }),
      g('ws8-v2', 24, 'B: Same word family.', 'من عائلة الكلمة', [
        fb('They ___ annual events for helping the poor. (organization)', 'organize|organise'),
        fb('His ___ makes it difficult for him to live a normal life. (disable)', 'disability'),
      ], { section: 'vocab' }),
      g('ws8-l', 24, 'Choose the correct answer.', 'اختر (الترقيم في الرزمة يبدأ من 2)', [
        mc('If we boil water, it … into vapor.', ['turn', 'turns', 'will turn'], 1),
        mc('What … you do if the weather is bad on Friday?', ['will', 'would', 'have'], 0),
        mc('You would succeed if you … hard.', ['studied', 'had studied', 'study'], 0),
        mc('If somebody gave you a free airline ticket, where … you go?', ['would', 'will', 'may'], 0),
        mc('If I had taken my medicine, I would … much better.', ['have felt', 'had felt', 'feel'], 0),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'model3', unit: 'm3', exam: true, title: 'Model Test – Module 3 (Units 7–9)', titleAr: 'اختبار نموذجي: الوحدات 7–9', pages: [25, 26, 27],
    sections: [
      g('m3-r', 25, 'Reading: answer the questions.', 'القراءة', [
        op('What will happen if you choose the right group of subjects?', 'They will carry you towards the right career.'),
        op('Why do some people advise students to become doctors or engineers?', 'Because they think they are “good” jobs.'),
        op('Which subjects do vocational colleges teach?', 'Practical subjects like office or technical skills.'),
        op('According to the Palestinian system, the basic choices after grade 10 are the … and the …', 'the academic route and the vocational route.'),
        op('In Germany and France a student has … till graduation.', 'to continue with most of his or her subjects.'),
        op('“did” (line 8) refers to …', 'happened (becoming bored and doing badly).'),
        op('“the other” (line 17) refers to …', 'the other stream.'),
        op('“‘dead-end’ job” means …', 'a job with no future or chance of progress.'),
        op('“right for you” means …', 'suitable for your interests and abilities.'),
      ], { reading: 'grade10', ctx: true, section: 'reading' }),
      g('m3-v1', 26, 'A: Complete with a word from the box.', 'المفردات', bankItems([
        ['This is a temple of rare ___ beauty.', 'architectural'],
        ['The forecast said that there is a ___ of snow tonight.', 'possibility'],
        ["We were ___ to hear the news of our teacher's death.", 'shocked'],
        ['I am going to karate lessons to learn how to ___ myself.', 'defend'],
        ["You will never get a good job if you don't have any ___.", 'qualification|qualifications'],
        ['He works slowly and precisely ___ I tend to rush things and make mistakes.', 'whereas'],
      ]), { bank: ['qualification', 'whereas', 'shocked', 'possibility', 'architectural', 'defend'], section: 'vocab' }),
      g('m3-v2', 26, 'B: Correct form of the word.', 'الصيغة الصحيحة', [
        fb('She refuses to let her ___ prevent her from doing what she wants to. (disabled)', 'disability'),
        fb('At school the ___ of every child checked each year. (healthy)', 'health'),
        fb('She has been studying ___ at An-Najah University for six years. (medical)', 'medicine'),
        fb('The ___ of oil brought many benefits to the town. (discover)', 'discovery'),
      ], { section: 'vocab' }),
      g('m3-l1', 26, 'A: Turn into passive.', 'حوّل للمبني للمجهول', [
        rw("The teacher answered all the students' questions.", ["All the students' questions were answered by the teacher."]),
        rw('The School Chorus sang a beautiful song.', 'A beautiful song was sung by the School Chorus.'),
        rw('They have recently discovered the remains of the Pharos tower underwater.', ['The remains of the Pharos tower have recently been discovered underwater.']),
        rw('After we had bought the tickets, we were able to enter the stadium.', ['After the tickets had been bought, we were able to enter the stadium.']),
      ], { section: 'language' }),
      g('m3-l2', 26, 'B: Reported speech.', 'الكلام المنقول', [
        rw("'I have a headache. I can't go,' Jihad told the teacher.", ['Jihad told the teacher that he had a headache and could not go.', 'Jihad told the teacher that he had a headache and that he could not go.']),
        rw("'Our students are having their final exams,' the head teacher explained.", ['The head teacher explained that their students were having their final exams.']),
        rw("'What do I need to do about lunch for Deema,' Jenan asks Samar.", ['Jenan asks Samar what she needs to do about lunch for Deema.']),
        rw("'Could you bring another bottle of water,' Anwar asked the waiter.", ['Anwar asked the waiter to bring another bottle of water.']),
        rw("'I recently wrote about the school trip to the Dead Sea,' she said.", ['She said that she had recently written about the school trip to the Dead Sea.']),
      ], { section: 'language' }),
      g('m3-l3', 27, 'C: Conditional sentences.', 'الجمل الشرطية', [
        fb('If it ___ fine tomorrow, we will go to the coast. (be)', 'is'),
        fb("Why didn't you tell me? If you had told me, I ___ you. (help)", 'would have helped'),
        fb('If they ___ enough money, they would buy a car. (have)', 'had'),
        fb("If I ___ the film, I wouldn't have bought the video. (see)", 'had seen'),
        fb('If you mix yellow and blue, you ___ green. (get)', 'get|will get'),
      ], { section: 'language' }),
      g('m3-w', 27, 'Writing: The weather in Palestine.', 'اكتب عن: أنواع الطقس في كل فصل وفي مناطق فلسطين، والطقس الذي تحبه ولماذا، وما تفعله فيه عادة.', [
        op('Your composition', 'The weather in Palestine is different in each season. It is hot and dry in summer and cool and rainy in winter. Spring and autumn are mild. The coast, such as Gaza, is warm and humid, the mountains are cooler, and the Jordan Valley is very hot. I like spring best because it is mild and the land is green. In spring, I often walk outside and play with my friends.'),
      ], { section: 'writing' }),
    ],
  },
  {
    id: 'ws-grade', unit: 9, title: 'Tenth Grade Worksheet', titleAr: 'ورقة عمل الصف العاشر', pages: [37],
    sections: [
      g('wg-v1', 37, 'A: Complete with a word from the list.', 'المفردات', bankItems([
        ['The ___ annual rainfall in this region is 750 mm.', 'average'],
        ['This dish is very simple. It mainly ___ rice and vegetables.', 'consists of|consist of'],
        ['I am ___ to see you here.', 'surprised'],
        ['A healthy diet should provide all your essential ___.', 'nutrients|nutrient'],
        ["You are too weak; you'd better ___ with rich food.", 'strengthen'],
        ['It is important to have a ___, healthy diet.', 'balanced'],
      ]), { bank: ['strengthen', 'surprised', 'consist of', 'balanced', 'average', 'nutrient'], section: 'vocab' }),
      g('wg-v2', 37, 'B: Nouns and adjectives (day → ? , ? → energetic).', 'أكمل الجدول ثم الجمل', [
        fb("Since I started eating more healthily, I've got so much more ___.", 'energy'),
        fb('The restaurant is open ___ except Fridays.', 'daily'),
        fb('He seemed a dynamic and ___ leader.', 'energetic', 'الجملة في صورة الرزمة: a dynamic and ______ leader.'),
        fb('I saw him the ___ before yesterday.', 'day'),
      ], { section: 'vocab' }),
      g('wg-l1', 37, 'C: Rewrite using the words in brackets.', 'أعد الصياغة', [
        rw('My mother went to the market. She wanted to buy some vegetables. (so that)', ['My mother went to the market so that she could buy some vegetables.']),
        rw('Scientists are developing firefighting robots. They can do dangerous tasks. (in order to)', ['Scientists are developing firefighting robots in order to do dangerous tasks.']),
        rw('I went to the West Bank in order to study at Al-Najah University. (so that)', ['I went to the West Bank so that I could study at Al-Najah University.']),
        rw('Your stomach needs fibre so that it can work well. (in order to)', ['Your stomach needs fibre in order to work well.']),
      ], { section: 'language' }),
      g('wg-l2', 37, 'D: Add a, some, the, or nothing (✗).', 'اختر الأداة', [
        mc('… are made of beef or poultry meat.', ['A', 'Some', 'The', '✗'], 1, 'تبدو الجملة ناقصة في الرزمة؛ اعتُمدت Some.'),
        mc('My sister found … pen.', ['a', 'some', 'the', '✗'], 0),
        mc('There are … leaves on the ground.', ['a', 'some', 'the', '✗'], 1),
        mc('I found … bag I lost yesterday.', ['a', 'some', 'the', '✗'], 2),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'ws9', unit: 9, title: 'Revision Worksheet Unit 9', titleAr: 'ورقة مراجعة الوحدة 9', pages: [38],
    sections: [
      g('ws9-v1', 38, 'A: Complete with a word from the list.', 'المفردات', bankItems([
        ['Because of her ___, I was careful.', 'warning'],
        ['He ___ much younger than I imagined him.', 'appears'],
        ['Her ___ was followed by a loud echo.', 'warning|echo', 'الجملة كما في الرزمة، وكلمات القائمة لا تناسبها تمامًا؛ يُرجى مراجعة المعلم.'],
        ["Most of the earth's ___ is covered by sea.", 'surface'],
        ['Very little is known of events inside this ___ country.', 'mysterious'],
        ['The crocodile is a strange-looking ___.', 'creature'],
      ]), { bank: ['mysterious', 'creature', 'appears', 'surface', 'warning', 'echo'], section: 'vocab' }),
      g('ws9-v2', 38, 'B: Same word family.', 'من عائلة الكلمة', [
        fb('The surgeon is going to ___ on her in the morning. (operation)', 'operate'),
        fb('I made a ___ but they chose to ignore it. (suggest)', 'suggestion'),
        fb('She had just woken from a ___ sleep. (depth)', 'deep'),
      ], { section: 'vocab' }),
      g('ws9-l', 38, 'C: Rewrite using who or which.', 'اربط باستخدام who أو which (ترقيم الرزمة: 2، 2، 3، 6، 5، 6)', [
        rw('The police arrested the thieves. They stole the money from the house.', ['The police arrested the thieves who stole the money from the house.']),
        rw('Vitamins are nutrients. We need to have them in our diet.', ['Vitamins are nutrients which we need to have in our diet.']),
        rw("The car hasn't been found yet. It was stolen last week.", ['The car which was stolen last week has not been found yet.']),
        rw('There was a local fisherman. The monster suddenly approached him.', ['There was a local fisherman who the monster suddenly approached.', 'There was a local fisherman whom the monster suddenly approached.']),
        rw('The other people are really friendly. They live in the house.', ['The other people who live in the house are really friendly.']),
        rw('The house is also very cold! It is very big.', ['The house, which is very big, is also very cold!', 'The house which is very big is also very cold.']),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'ws10', unit: 10, title: 'Revision Worksheet Unit 10', titleAr: 'ورقة مراجعة الوحدة 10', pages: [39],
    sections: [
      g('ws10-v1', 39, 'A: Complete with a word from the list.', 'المفردات', bankItems([
        ['It is extremely important that food is made ___ to earthquake-stricken areas.', 'available'],
        ['George traveled ___ Europe last summer.', 'all over'],
        ["Thousands of people will ___ if food doesn't reach the city.", 'starve'],
        ['Great ___ was put on the police to catch the criminals as soon as possible.', 'pressure'],
        ['We had a ___ afternoon without the children.', 'peaceful'],
        ["Car exhaust is the main reason for the city's ___.", 'pollution'],
      ]), { bank: ['peaceful', 'available', 'pressure', 'all over', 'pollution', 'starve'], section: 'vocab' }),
      g('ws10-v2', 39, 'B: Pairs of opposites.', 'المتضادات', [
        fb('Why are you being so ___? You have to be ___ about things.', ['negative', 'positive']),
        fb('The United Nations has used its authority to restore ___ in the area after a long period of ___.', ['peace', 'war']),
        fb("To ___ road accidents, law doesn't ___ any person to drive a car without a valid driving license.", ['prevent', 'allow']),
        fb("It isn't ___ to leave the house after dark. You might face ___ people or animals.", ['safe', 'dangerous']),
      ], { bank: ['safe', 'negative', 'war', 'allow', 'peace', 'prevent', 'dangerous', 'positive'], section: 'vocab' }),
      g('ws10-l', 39, 'C: Change into passive.', 'حوّل للمبني للمجهول', [
        rw('The farmers had picked the oranges before the storm.', ['The oranges had been picked by the farmers before the storm.', 'The oranges had been picked before the storm.']),
        rw('One of the students broke the window yesterday.', ['The window was broken by one of the students yesterday.']),
        rw('The company will deliver my computer on Monday.', ['My computer will be delivered by the company on Monday.', 'My computer will be delivered on Monday by the company.', 'My computer will be delivered on Monday.']),
        rw('Our school has changed the date of the meeting.', ['The date of the meeting has been changed by our school.']),
        rw('We use this room only on special occasions.', ['This room is used only on special occasions.']),
        rw('She is telling the children a story.', ['The children are being told a story.', 'The children are being told a story by her.', 'A story is being told to the children.', 'A story is being told to the children by her.']),
        rw('They are going to finish the new road in a few days.', ['The new road is going to be finished in a few days.']),
        rw('We have to put all these things into boxes.', ['All these things have to be put into boxes.']),
      ], { section: 'language' }),
    ],
  },
  {
    id: 'wsfinal', unit: 'r', title: 'Revision Worksheet', titleAr: 'ورقة المراجعة العامة', pages: [40, 41],
    sections: [
      g('wf-r', 40, 'Reading Comprehension.', 'القراءة', [
        op('What do people who miss their breakfast suffer from?', 'They may suffer headaches and they will be low on energy.'),
        op('Why should we eat proper breakfast?', 'Because people who eat a proper breakfast learn better, behave better and are generally healthier.'),
        tf('People who eat a proper breakfast become very overweight.', false),
        tf('A fifth of the American teenagers do not eat breakfast.', true),
        op('People who miss breakfast make up for it with …', 'large portions of unhealthy food (e.g. a burger, a pie and fries).'),
        op('Unhealthy food contains lots of …', 'fat and calories.'),
        op('“it” (line 5) refers to …', 'breakfast.'),
        op('“17%” (line 6) refers to …', 'American teenagers who are very overweight.'),
        op('“they” (line 10) refers to …', 'our bodies.'),
      ], { reading: 'bodycar', ctx: true, section: 'reading' }),
      g('wf-v1', 40, 'A: Fill in with a suitable word.', 'المفردات', bankItems([
        ['___ is better than cure.', 'prevention'],
        ['She got a high ___ in her final year at college.', 'average'],
        ["This ring is not real gold. It's ___.", 'fake'],
        ["When she saw the accident, she stood very ___ and couldn't move.", 'still'],
      ]), { bank: ['fake', 'still', 'prevention', 'average'], section: 'vocab' }),
      g('wf-v2', 40, 'B: Same word family.', 'من عائلة الكلمة', [
        fb('Nessie is still a big ___ these days. (mysterious)', 'mystery'),
        fb('Fruit and vegetables are very ___. (health)', 'healthy'),
        fb('The ___ of the lake is about 50 m. (deep)', 'depth'),
        fb('I ___ going by car. What about you?', 'suggest', 'الكلمة بين القوسين غير مذكورة في الرزمة لهذه الجملة.'),
      ], { section: 'vocab' }),
      g('wf-v3', 41, 'C: Pairs of opposites.', 'المتضادات', [
        fb('No sport is completely ___, but mountain climbing is more ___ than others.', ['safe', 'dangerous']),
        fb('Why is she so ___? She used to be more ___ than all of us.', ['negative', 'positive']),
      ], { bank: ['negative', 'dangerous', 'safe', 'positive'], section: 'vocab' }),
      g('wf-l1', 41, '1A: who / which. 1B: rewrite.', 'الوصل وإعادة الصياغة', [
        rw('The film was taken by Tim Dinsdale. He was a determined researcher.', ['The film was taken by Tim Dinsdale, who was a determined researcher.']),
        rw('These shirts belong to my brother. My mother bought them this morning.', ['These shirts which my mother bought this morning belong to my brother.', 'These shirts, which my mother bought this morning, belong to my brother.']),
        rw('He works hard. He wants to get high marks. (so that)', ['He works hard so that he can get high marks.', 'He works hard so that he may get high marks.', 'He works hard so that he will get high marks.']),
        rw('Ameen travelled to America so that he could join a good university. (so as to)', ['Ameen travelled to America so as to join a good university.']),
      ], { section: 'language' }),
      g('wf-l2', 41, '2: Put a / an / the / some / ✗.', 'اختر الأداة', [
        mc('Cows give us … milk.', ['a', 'the', '✗'], 2),
        mc('I want … book I gave you last week.', ['a', 'the', '✗'], 1),
        mc("A: What would you like, rice or soup? B: I'd like … rice, please.", ['a', 'an', 'some'], 2),
        mc('We need … hour to finish the project.', ['a', 'an', 'some'], 1),
      ], { section: 'language' }),
      g('wf-l3', 41, '3: Passive. 4: Reported speech.', 'المبني للمجهول والكلام المنقول', [
        rw('Edison invented the electric lamp.', 'The electric lamp was invented by Edison.'),
        rw('Muslim see Jerusalem as a holy city.', ['Jerusalem is seen as a holy city by Muslims.', 'Jerusalem is seen as a holy city by Muslim.']),
        rw("They haven't built the new hospital yet.", ['The new hospital has not been built yet.']),
        rw('“Are you going to have a party?” Ann asked me. — Ann wanted to know …', ['Ann wanted to know if I was going to have a party.', 'Ann wanted to know whether I was going to have a party.', 'if I was going to have a party']),
        rw('“I was too excited to work that day,” he said. — He said …', ['He said that he had been too excited to work that day.', 'that he had been too excited to work that day']),
        rw('“Where will you spend the holiday?” he asked me. — She asked me …', ['She asked me where I would spend the holiday.', 'where I would spend the holiday'], 'في الرزمة: «he asked me» ثم «She asked me».'),
      ], { section: 'language' }),
    ],
  },
];
