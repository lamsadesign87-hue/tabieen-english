// نصوص القراءة منقولة من الرزمة. quiz = أسئلة اختيار من متعدد من إعداد الموقع (ليست من الرزمة).
import { mc, tf } from './q.js';

export default [
  {
    id: 'curie', unit: 6, title: 'A scientist for the world', titleAr: 'عالِمة للعالم', page: 1,
    paragraphs: [
      'Maria Sklodowska was born in Warsaw in 1867. She was an excellent student at school, but it was against the law for women to go on to university. The only way was to study abroad, but her family could not afford this. She therefore worked for several years to save enough and in 1891, at the age of 24, she finally started studying at the Sorbonne in Paris.',
      'While she was studying, she was always poor and hungry. However, she worked hard and she graduated successfully three years later.',
      'When she was looking for a laboratory to continue her work that year, she met another scientist, Pierre Curie, and he invited her to use his. They soon found that they had the same dream – to make the world a better place through science.',
      'They married in 1895 and had their first child, Irène, in 1897. This happened while Maria – now Marie – was exploring the exciting new science of radiation. Pierre stopped his own research to work with her and, just a year later, they reported some important new discoveries. Then they began using radiation to treat various diseases and soon this was saving lives. In 1903, they received the Nobel Prize.',
      'However, disaster followed in 1906 when Pierre died in a terrible road accident. Marie was left to continue their work alone. She was often depressed and sick, but she did not give up. In 1911, she even received another Nobel Prize.',
      'When the First World War started in 1914, Marie, with her young scientist daughter Irène, supplied over 200 X-ray machines and trained many doctors to use them to examine people’s injuries.',
      'By the 1920s, she was famous, but she was also becoming very sick, almost certainly because of her dangerous work. Sadly, she died in 1934 and did not live to see Irène and husband Frédéric Joliot-Curie win their own Nobel Prize in 1935.',
    ],
    quiz: [
      mc('Where was Maria Sklodowska born?', ['Paris', 'Warsaw', 'London'], 1),
      tf('Marie’s family could easily pay for her to study abroad.', false),
      mc('When did Marie and Pierre receive the Nobel Prize?', ['1895', '1903', '1911'], 1),
      mc('What did they use to treat various diseases?', ['radiation', 'new food', 'war machines'], 0),
      tf('After Pierre died, Marie gave up her work.', false),
      mc('How many X-ray machines did Marie and Irène supply?', ['over 20', 'over 200', 'over 2000'], 1),
    ],
  },
  {
    id: 'helen', unit: 4, title: 'Helen and the fire', titleAr: 'هيلين والحريق (ورقة مراجعة 4)', page: 7,
    paragraphs: ['She closed the door quickly, but thick, black smoke started coming under it. The outside door was in the kitchen, so Helen desperately needed another way out. There was only the bedroom window and outside that there was just a narrow ledge, 15 centimeters wide – and 30 meters up. ‘I was really scared, but there was nowhere else to go,’ Helen said later. Smoke was coming into the bedroom fast. She climbed out and lowered her feet to the ledge. ‘And then I shouted for help!’ Luckily, some neighbors heard her and immediately called the fire service. A fire engine arrived ten minutes later. However, the ladder was ten meters short! There was only one thing to do. Officers Dave Yates and Ken Winterton rushed up to the tenth floor; smashed the door of the empty flat next to Helen’s and raced to the window. Dave leaned out and Ken held him. Dave reached for Helen and shouted, ‘Jump!’ ‘I tried,’ she said later, ‘but I couldn’t. I was so scared!’ Far below, firefighters, police, paramedics and neighbors watched and waited. An explosion suddenly smashed Helen’s window and flames shot out. Finally, she jumped and Dave caught her arms. He almost fell, but Ken managed to hold him. Slowly, they pulled Helen to safety.'],
  },
  {
    id: 'hurricane', unit: 5, title: 'Hurricanes', titleAr: 'الأعاصير (ورقة مراجعة 5)', page: 8,
    paragraphs: [
      'We cannot live without the sun’s heat or the air that we breathe, but these givers of life can also become dangerous killers. Moreover, they can behave even more dangerously when they are combined with another great natural force: water. The largest and most destructive results of this are hurricanes. These huge storms can hit land so powerfully that they destroy everything in their path. Wind speeds are 118 kph or more and they really are huge – as much as 800 km across. Hurricanes are so dangerous that everything possible is done to work out their speed and direction.',
      'Hurricane Andrew first showed how in 1992, it did such enormous damage that it became the world’s most expensive hurricane. However, only a few people died: most had escaped by car. In 1970, however, things were far worse in East Pakistan (now Bangladesh) because there was almost no warning. Moreover, the transport system was so bad and people were so poor that they could not escape. As a result, they could only wait helplessly as the most destructive storm in history approached with a 10-metre storm surge and winds as fast as 222 kph. It was such a disaster that 500,000 people died.',
    ],
  },
  {
    id: 'darwish', unit: 6, title: 'Mahmoud Darwish', titleAr: 'محمود درويش (ورقة مراجعة 6)', page: 9,
    paragraphs: ['Mahmoud Darwish was born in 1942 in Al-Birwah, near Acre. When the Israelis attacked in 1948, his family were forced to leave and become refugees in Lebanon. They returned a year later, but their village had disappeared: instead, a new Israeli settlement stood there. They were exiled to another village and Darwish grew up as a refugee in his own land. As a young man, he joined a Haifa newspaper in 1959. After he had been there for just a year, he published his first book of poetry. Ten years later, he became the newspaper’s editor, but he continued his own writing, too. His poems about the Palestinian experience became internationally known. He used to travel – without a travel permit – to give readings of his poetry, but Israeli actions, including house arrest, made life very difficult. Finally, in 1970, Darwish left and went into exile in Beirut. During the following 26 years, he lived in Cairo, London, Paris and Tunis and continued writing. In 1996, thousands welcomed his return. He was delighted that people had not forgotten him. He then became active in the government and he also did important cultural work in Ramallah and Amman until he died tragically early in 2008.'],
  },
  {
    id: 'hurricanefull', unit: 'm2', title: 'Hurricanes (Model Test)', titleAr: 'الأعاصير (اختبار نموذجي)', page: 10,
    paragraphs: [
      'We cannot live without the sun’s heat or the air that we breathe, but these givers of life can also become dangerous killers. Moreover, they can behave even more dangerously when they are combined with another great natural force: water.',
      'The largest and most destructive results of this are hurricanes. These huge storms can hit land so powerfully that they destroy everything in their path. Wind speeds are 118 kph or more and they really are huge – as much as 800 kilometres across.',
      'Hurricanes are so dangerous that everything possible is done to work out their speed and direction. A big hurricane can cause such great destruction that early warnings may save many lives. Information is therefore collected from space satellites, weather balloons and weather stations on land and at sea and forecasts have become very accurate.',
      'Hurricane Andrew first showed how important this work was. When it hit Florida in 1992, it did such enormous damage that it became the world’s most expensive hurricane. However, only a few people died: most had escaped by car.',
      'In 1970, however, things were far worse in East Pakistan (now Bangladesh) because there was almost no warning. Moreover, the transport system was so bad and people were so poor that they could not escape. As a result, they could only wait helplessly as the most destructive storm in history approached with a 10-metre storm surge and winds as fast as 222 kph. It was such a disaster that 500,000 people died.',
      'We are not strong enough to stop the forces of nature, but Andrew showed that technology and transport can help. In many places, we can now predict and deal with disasters better than before. However, countries like Bangladesh are still too poor to protect their populations properly from similar huge disasters. So will the world give them the help that they need before the next arrives?',
    ],
  },
  {
    id: 'medicine', unit: 7, title: 'The wonders of modern medicine', titleAr: 'عجائب الطب الحديث — Jenan Rashidi', page: 14,
    paragraphs: [
      'When I reported Waleed’s operation, lots of you said that you wanted to read more about medicine. So I met Dr Mark Way of the London Medical College.',
      'We talked about various new inventions and discoveries. ‘The speed of development is huge,’ he said, and he added that it would continue in every area, including new medical operations and powerful new medicines. ‘And,’ he pointed out, ‘it isn’t just high-tech developments: there’s also much better basic health care around the world.’ That meant, he said, that people were living longer, healthier lives than their parents and grandparents had lived.',
      'Then we talked about disabled people. Dr Way said that they had accepted their disabilities in the past, whereas some could now recover. For example, medical science was helping people to hear and see again.',
      '‘But can doctors do the same for all disabled people?’ I asked.',
      '‘Sadly, no – at least not yet,’ he replied. ‘But here’s another important point: disabled people today are being helped to live like everyone else. For example, many modern buildings have special ramps for people in wheelchairs.’',
      'We discussed the new artificial legs that some disabled athletes had recently started using and we agreed that they were fantastic. ‘But,’ he said, ‘at our Centre, we’re more interested in new ‘body parts’ that connect with our brains.’',
      'This was news to me, so I asked Dr Way to tell me more. He explained that if someone lost an arm in an accident, they were now able to provide a new bionic arm. It looked, bent and turned like a normal arm, he said. And it could understand messages from the brain that made it move.',
      '‘So the big point is this,’ he said. ‘In the past, disabled people couldn’t live normal lives, whereas today more and more can and do.’',
    ],
    quiz: [
      mc('Who did Jenan meet?', ['Dr Mark Way', 'Dr Anwar', 'Dr Rossi'], 0),
      tf('Dr Way said the speed of development is huge.', true),
      mc('What do many modern buildings have for people in wheelchairs?', ['ladders', 'ramps', 'ledges'], 1),
      tf('Doctors can already help all disabled people in the same way.', false),
      mc('A bionic arm can understand messages from the …', ['heart', 'brain', 'hand'], 1),
    ],
  },
  {
    id: 'drway', unit: 7, title: 'Talking with Dr Way (worksheet)', titleAr: 'نص ورقة مراجعة 7', page: 23,
    paragraphs: [
      '‘The speed of development is huge,’ he said, and he added that it would continue in every area, including new medical operations and powerful new medicines. ‘And,’ he pointed out, ‘it isn’t just high-tech developments: there’s also much better basic health care around the world.’ That meant, he said, that people were living longer, healthier lives than their parents and grandparents had lived.',
      'Then we talked about disabled people. Dr Way said that they had accepted their disabilities in the past, whereas some could now recover. For example, medical science was helping people to hear and see again. ‘But can doctors do the same for all disabled people?’ I asked. ‘Sadly, no – at least not yet,’ he replied. ‘But here’s another important point: disabled people today are being helped to live like everyone else. For example, many modern buildings have special ramps for people in wheelchairs.’',
      'We discussed the new artificial legs that some disabled athletes had recently started using and we agreed that they were fantastic. ‘But,’ he said, ‘at our Centre, we’re more interested in new ‘body parts’ that connect with our brains.’ This was news to me, so I asked Dr Way to tell me more. He explained that if someone lost an arm in an accident, they were now able to provide a new bionic arm. It looked, bent and turned like a normal arm, he said. And it could understand messages from the brain that made it move.',
    ],
  },
  {
    id: 'whichway', unit: 8, title: 'Which way now?', titleAr: 'أي طريق الآن؟', page: 17,
    paragraphs: [
      'So you’re in Grade 10, a year of hard work and important choices. Should you take the academic route? Or should you follow the vocational route to become a carpenter or a nurse perhaps?',
      'If you lived in Germany or France, things would be organized differently. There, you would continue with most of your subjects until you graduated.',
      'However, the Palestinian system offers choices, and these must match your interests and abilities. If you choose the right group of subjects, they’ll carry you towards the right career. Choose badly, and you’ll become bored and do badly.',
      'With careful thinking, that shouldn’t happen. If it did, you might leave school with weak qualifications and a future in a ‘dead-end’ job. It would be a disaster! So start thinking now.',
      'Some people may say you should become a doctor or an engineer because they are ‘good’ jobs. Don’t listen. A job will only be good if it is right for you! And remember this: people are respected if they do their work well – whatever their jobs.',
      'Think carefully: what do you like and what are you good at? Sciences perhaps? If so, the academic route may be right, and you could become a scientist. Or you may enjoy working with your hands outdoors. If so, you might become a builder or a farmer and you will need the vocational route.',
      'If you take the academic route, you’ll enter either the scientific or literary streams. In one, you’ll mostly do maths and sciences, and in the other, you’ll study subjects such as history, Arabic and English. Then you’ll be able to apply to university or college and specialize in just one or two subjects.',
      'With the vocational route, you may go on to vocational college. There, you’ll specialize in practical subjects like office or technical skills.',
      'Whatever route you choose, be determined to be the best you can. In today’s competitive world, you’ll need to be!',
    ],
    quiz: [
      mc('Which grade is a year of important choices?', ['Grade 8', 'Grade 10', 'Grade 12'], 1),
      tf('The Palestinian system offers no choices.', false),
      mc('The two streams of the academic route are …', ['scientific and literary', 'technical and office', 'German and French'], 0),
      tf('A builder or a farmer needs the vocational route.', true),
      mc('A job will only be good if …', ['it pays a lot', 'it is right for you', 'other people like it'], 1),
    ],
  },
  {
    id: 'jenny', unit: 8, title: 'Jenny’s personal statement', titleAr: 'البيان الشخصي لجيني', page: 22,
    paragraphs: [
      '1. Interests and possible career — My most important area of interest is helping people. For example, I love looking after children, and I also do voluntary work. I help at a school for children with special needs. Because of these interests, I am thinking about a career as a nurse.',
      '2. Personal qualities — I feel I have several personal qualities which will be very important in the future. Most importantly, I believe that I am very responsible. For example, if things go wrong, I feel that I should try to put them right. I am also very determined, and so I go on trying even when things get difficult.',
    ],
    quiz: [
      mc('What career is Jenny thinking about?', ['teacher', 'nurse', 'engineer'], 1),
      tf('Jenny helps at a school for children with special needs.', true),
    ],
  },
  {
    id: 'rossi', unit: 8, title: 'Dr Rossi: a world without choices', titleAr: 'نص ورقة مراجعة 8', page: 24,
    paragraphs: ['Dr Rossi: Thank you, and hello. Well, deciding the right way ahead can be very difficult and stressful – especially for your generation. Why? Because there have never been so many choices to make before. But let’s start with the opposite – a world without choices. Think back 300 years. If you had all been born in 1700, very few of you would have had any education. At 16, nearly all of you would have been hard at work at home or on the land. You would probably have had very few choices: your lives would simply have followed your parents’. What if you had been born in 1900 instead? Generally speaking, you would have had more choices and chances by then. You would have been able to travel – though only by train: cars were for the rich and planes were for the very brave. Several years of school would have given you more possibilities – although you would probably have left at 13. There would have been more goods to buy in the shops, but not a TV or a computer: these and many other things did not exist. Life would have been limited in another way, too: there would have been far fewer career opportunities. Could you have become a TV technician or a computer programmer or a shopping centre manager? No, because these and thousands of other jobs had not yet been invented.'],
  },
  {
    id: 'grade10', unit: 'm3', title: 'Grade 10 choices (Model Test)', titleAr: 'نص الاختبار النموذجي 7–9', page: 25,
    sameAs: 'whichway',
  },
  {
    id: 'healthier', unit: 9, title: 'How to be healthier (1)', titleAr: 'كيف تكون أكثر صحة — Ellen Grant', page: 29,
    paragraphs: [
      'American teenagers seem healthy enough but, in fact, many are not. For example, the numbers who do sports or other energetic activities are falling. Even more importantly, more and more young Americans do not eat well. This is a problem. And a large part of the problem is junk food – the junk food that most of us eat more and more.',
      'And there’s another big diet problem: too many teens don’t eat when they should. Take Carrie Choi. Carrie is 15 and she hasn’t eaten breakfast since she was in third grade. ‘I don’t have time,’ she says. ‘I have to be on the school bus at 7:15 am. Anyway,’ she adds, ‘I’m really not hungry at that time of day.’',
      'More and more young Americans talk like Carrie. They are the 20% of US teenagers who don’t eat breakfast. They are creating real problems for themselves – and perhaps even killing themselves.',
      'Your body is like a car. Cars need fuel – and we need food. Your body uses most of yesterday’s supply by morning and then it needs more. People who forget this and miss breakfast may suffer headaches, and they will certainly be low on energy. On the other hand, scientists say, people who eat a proper breakfast learn better, behave better and are generally healthier.',
      'Moreover, people who miss breakfast are especially likely to make up for it later with large portions of things that contain lots of unhealthy fat and calories – a burger perhaps or a pie and some fries. Not surprisingly, 17% of American teenagers are now very overweight. Dangerous ‘killer’ conditions often follow in later life – heart disease, for example.',
      'The answer is to eat a healthy breakfast and a balanced daily diet that gives our bodies the nutrients that they need. And of course to get more exercise.',
    ],
    quiz: [
      mc('How old is Carrie Choi?', ['13', '15', '17'], 1),
      mc('Your body is like …', ['a car', 'a house', 'a school'], 0),
      tf('People who eat a proper breakfast learn better.', true),
      mc('What percentage of American teenagers are very overweight?', ['7%', '17%', '70%'], 1),
      tf('The answer includes getting more exercise.', true),
    ],
  },
  {
    id: 'bodycar', unit: 'r', title: 'Your body is like a car (revision)', titleAr: 'نص المراجعة العامة', page: 40,
    paragraphs: [
      'Your body is like a car. Cars need fuel – and we need food. Your body uses most of yesterday’s supply by morning and then it needs more. People who forget this and miss breakfast may suffer headaches, and they will certainly be low on energy. On the other hand, scientists say, people who eat a proper breakfast learn better, behave better and are generally healthier. Moreover, people who miss breakfast are especially likely to make up for it later with large portions of things that contain lots of unhealthy fat and calories – a burger perhaps or a pie and some fries. Not surprisingly, 17% of American teenagers are now very overweight. Dangerous ‘killer’ conditions often follow in later life – heart disease, for example.',
      'The answer is to eat a healthy breakfast and a balanced daily diet that gives our bodies the nutrients that they need. And of course to get more exercise. Too many American teens do not eat when they should. Take Carrie Choi. Carrie is 15 and she has not eaten breakfast since she was in third grade. “I don’t have time,” she says. “I have to be on the school bus at 7:15 am. Anyway, I’m really not hungry at that time of day.” More and more young Americans talk like Carrie. They are the 20% of US teenagers who do not eat breakfast. They are creating real problems for themselves – and perhaps even killing themselves.',
    ],
  },
  {
    id: 'future', unit: 10, title: 'Future good – or future terrible?', titleAr: 'المستقبل: خير أم كارثة؟', page: 33,
    paragraphs: [
      'Rosa (Sydney): I think the future looks disastrous for human beings. Why are people so cruel to each other? There are wars everywhere and people are killing and oppressing other people all over the planet. We’ve been given this wonderful world to live in, but we just can’t learn to live in it peacefully!',
      'Liam (Dublin): It’s true. All these terrible wars are tragic and horrible. But remember: since the United Nations was set up in 1945, another huge world war has at least been avoided. And one day, who knows? Maybe smaller ones will be prevented, too. But meanwhile, what about all the people who die of disease every day? Especially children.',
      'Hisako (Tokyo): Yes, we often see terrible pictures on the news, particularly after earthquakes and other disasters. But it isn’t all bad, is it? They say basic medical care and disease prevention are improving all the time. That means more people are surviving than ever before, which is great. But that creates another problem, doesn’t it? With more and more people, how is everyone going to be fed? Are millions who are being saved by medicine today going to starve tomorrow?',
      'Simu (Nairobi): Good question – especially as our climate is going horribly wrong in many places. Parts of Africa are getting hotter and drier and our traditional crops often fail to grow properly. So while our population is increasing, food production is decreasing. That means millions of people will soon be forced to leave their land and become refugees. Scientists call it climate change, but actually it’s climate disaster! What’s going to be done about it?',
      'Basim (Jericho): Well, crops are being developed to grow in harder conditions, so something is being done about it. But if things get worse, will that ‘something’ be enough? I really don’t know.',
    ],
    quiz: [
      mc('When was the United Nations set up?', ['1914', '1945', '1970'], 1),
      mc('Who is from Nairobi?', ['Rosa', 'Simu', 'Liam'], 1),
      tf('Hisako says disease prevention is getting worse.', false),
      tf('Simu says food production is decreasing.', true),
      mc('Basim says crops are being developed to …', ['grow in harder conditions', 'stop wars', 'replace medicine'], 0),
    ],
  },
];
