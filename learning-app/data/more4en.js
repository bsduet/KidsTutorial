// Class 4 (Arni) English: Units 4–18 from the NCTB book "English for Today, Class Four" (2026)
(function () {
  const S = window.SUBJECTS;
  let seed = 53;
  const rnd = (a, b) => { seed = (seed * 9301 + 49297) % 233280; return a + Math.floor((seed / 233280) * (b - a + 1)); };
  const shuf = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = rnd(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const uniq = (a) => a.filter((x, i) => a.indexOf(x) === i);
  const others = (ans, pool, n, ok) => shuf(uniq(pool).filter((x) => x !== ans && (!ok || ok(x)))).slice(0, n || 3);
  const mcq = (q, ans, opts, x) => Object.assign({ type: 'mcq', q, ans, opts: uniq([ans, ...opts]) }, x || {});
  const tf = (q, ans) => ({ type: 'tf', q, ans });
  const short = (q, model, keys) => ({ type: 'short', q, model, keys });
  const broad = (q, model, keys) => ({ type: 'broad', q, model, keys });
  const ch = (title, fixed, gen, reading, n) => ({ title, q: fixed.concat(shuf(gen).slice(0, Math.max(0, (n || 54) - fixed.length))), reading });
  // meaning matching: [[word, meaning]]
  function meanQs(V) {
    const g = [];
    V.forEach(([w, m], i) => {
      g.push(mcq(`What does “${w}” mean?`, m, others(m, V.map((x) => x[1]))));
      g.push(mcq(`Which word means “${m}”?`, w, others(w, V.map((x) => x[0]))));
      const bad = others(m, V.map((x) => x[1]), 1)[0];
      g.push(i % 2 ? tf(`“${w}” means “${m}”.`, true) : tf(`“${w}” means “${bad}”.`, false));
    });
    return g;
  }
  // fill-in-the-blank items: [sentence with ____, answer, [wrong options]]
  const fillQs = (F) => F.map(([s, a, w]) => mcq(`Fill in the blank: ${s}`, a, w));
  const C = [];

  // ---------- Unit 4: Enjoying Annual Sports ----------
  {
    const SF = [['I am', "I'm"], ['He is', "He's"], ['She is', "She's"], ['It is', "It's"], ['How is', "How's"], ['How are', "How're"], ['They are', "They're"], ['You are', "You're"], ['We are', "We're"], ['I will', "I'll"], ['We will', "We'll"], ['We have', "We've"]];
    const g = [];
    SF.forEach(([l, s], i) => {
      g.push(mcq(`What is the short form of “${l}”?`, s, others(s, SF.map((x) => x[1]))));
      g.push(mcq(`“${s}” is the short form of —`, l, others(l, SF.map((x) => x[0]))));
      const bad = others(s, SF.map((x) => x[1]), 1)[0];
      g.push(i % 2 ? tf(`The short form of “${l}” is “${s}”.`, true) : tf(`The short form of “${l}” is “${bad}”.`, false));
    });
    const f = [
      mcq('Who are talking in the conversation?', 'Ripa and Rahat', ['Rina and Rafi', 'Mitu and Jerin', 'Abid and Neelima']),
      mcq('Rahat and Ripa are talking about —', 'their annual sports', ['their school picnic', 'a book fair', 'a garden']),
      mcq('How does Rahat look?', 'happy', ['sad', 'angry', 'tired']),
      mcq('Rahat is excited about —', 'the annual sports', ['the exam', 'a holiday trip', 'a birthday']),
      mcq('Which events will Rahat take part in?', '100-metre race and long jump', ['skipping and high jump', 'football and cricket', 'swimming and running']),
      mcq('Which event will Ripa take part in?', 'skipping', ['long jump', '100-metre race', 'football']),
      mcq('What does Ripa say to Rahat about his events?', 'Wish you good luck!', ['See you tomorrow.', 'Good night.', 'I am sorry.']),
      mcq('What does Rahat say at the end?', 'Have a great day.', ['Good morning.', 'How are you?', 'Wish you good luck!']),
      mcq('Which one is an informal greeting?', 'Hi!', ['Yours sincerely', 'Dear Sir', 'Thank you so much']),
      mcq('“How\'re you doing?” is used to —', 'ask how someone is', ['say goodbye', 'say sorry', 'ask the time']),
      mcq('We use short forms of verbs when we —', 'talk to someone', ['write an official letter', 'write a book', 'sign a form']),
      mcq('Which is a way to say “Wish you a good day”?', 'Have a nice day.', ['Good night.', 'Nice to meet you.', 'How old are you?']),
      tf('Rahat will take part in the long jump.', true),
      tf('Ripa does not take part in any event.', false),
      tf('Ripa likes skipping.', true),
      tf('Rahat is sad about the annual sports.', false),
      tf('“They\'re” is the short form of “They are”.', true),
      tf('“Hi!” is a formal expression.', false),
      short('What is Rahat excited about?', 'Rahat is excited about the annual sports.', ['annual', 'sports']),
      short('Which event does Ripa like?', 'Ripa likes skipping.', ['skipping']),
      short('Which two events will Rahat join?', 'The 100-metre race and the long jump.', ['race', 'long jump/jump']),
      short('Write the short form of “I am”.', "I'm", ["i'm/im/i am"]),
      broad('Which event would you like to take part in at your school sports? Why?', 'I would like to take part in the 100-metre race because I can run fast and I enjoy running.', ['race/jump/skipping/football/run', 'because']),
      broad('Write a short conversation with your friend about annual sports using “Hi”, “How\'re you doing?” and “Have a great day”.', 'Hi, Rina! How\'re you doing? I\'m fine. I\'m going to join the race. Wish you good luck! Have a great day.', ['hi', 'how', 'day']),
    ];
    C.push(ch('Unit 4: Enjoying Annual Sports', f, g, [{ title: 'Ripa and Rahat', text: "Ripa: Hi, Rahat. How're you doing?\nRahat: Hi, Ripa. I'm fine. How's everything?\nRipa: Good. You look happy. Anything special?\nRahat: Yes. I'm excited about our annual sports.\nRipa: Which events are you participating in?\nRahat: I'm going to participate in the 100-metre race and long jump.\nRipa: That's great. Wish you good luck!\nRahat: Thank you so much, Ripa. Are you participating in any event?\nRipa: Yes, I'm going to participate in skipping.\nRahat: Oh, you like skipping! Wish you all the best.\nRipa: Thank you so much. Bye.\nRahat: Have a great day." }]));
  }

  // ---------- Unit 5: The Little Doctor ----------
  {
    const AW = ['apple', 'egg', 'umbrella', 'elephant', 'orange', 'ant', 'owl', 'ink pot', 'onion', 'island', 'pen', 'book', 'table', 'flower', 'mobile', 'cat', 'doctor', 'jug', 'glass', 'spoon', 'girl', 'tiger'];
    const g = AW.map((w) => mcq(`Choose the right article: ___ ${w}`, 'aeiou'.includes(w[0]) ? 'an' : 'a', ['a', 'an', 'the']));
    g.push(...[['sun', 'the'], ['moon', 'the'], ['earth', 'the'], ['sky', 'the']].map(([w]) => mcq(`Choose the right article: ___ ${w} (there is only one)`, 'the', ['a', 'an', 'the'])));
    g.push(...fillQs([
      ['She found ___ egg in her lunchbox.', 'an', ['a', 'the']],
      ['We go to ___ playground in the afternoon.', 'the', ['a', 'an']],
      ['There is ___ elephant at the zoo.', 'an', ['a', 'the']],
      ['He lives in ___ old house.', 'an', ['a', 'the']],
      ['I saw a cat in the garden. ___ cat was sleeping.', 'The', ['A', 'An']],
      ['___ you help me make the oral saline?', 'Can', ['Do', 'Is']],
      ['___ you give me some paper, please?', 'Could', ['Are', 'Did']],
    ]));
    g.push(...[['tell me your name', 'Could you tell me your name, please?'], ['lend me your pen', 'Can you lend me your pen?'], ['open the window', 'Could you open the window, please?'], ['switch on the light', 'Could you switch on the light, please?']].map(([a, b]) => mcq(`Which is a polite request to someone to ${a}?`, b, ['Open the window now!', 'Give me your pen.', 'I am going home.'].filter((x) => x !== b))));
    const f = [
      mcq('Who is Aliya?', 'a student of class four', ['a teacher', 'a nurse', 'a doctor in a hospital']),
      mcq('Aliya is one of the ___ of her school.', 'little doctors', ['class captains', 'teachers', 'guards']),
      mcq('A little doctor works for the ___ of students.', 'physical wellbeing', ['exam results', 'sports prizes', 'tiffin money']),
      mcq('What does Aliya measure?', 'height, weight and temperature', ['marks and grades', 'books and pens', 'time and date']),
      mcq('What does Aliya help to distribute?', 'deworming tablets and vitamin capsules', ['books and pens', 'toys and balls', 'sweets and cakes']),
      mcq('When should students take deworming tablets?', 'after a meal', ['before a meal', 'at midnight', 'without water']),
      mcq('What does Aliya ask students to drink?', 'safe water', ['cold drinks', 'tea', 'pond water']),
      mcq('When should students wash hands?', 'before taking food', ['only at night', 'after sleeping', 'never']),
      mcq('What does Aliya use when a student gets hurt?', 'a first aid box', ['a football', 'a schoolbag', 'a watering pot']),
      mcq('Who does Aliya inform in an emergency?', 'teachers', ['her friends', 'the shopkeeper', 'nobody']),
      mcq('Who is sick at Aliya\'s home?', 'her younger brother', ['her mother', 'her father', 'her grandmother']),
      mcq('What did the doctor advise for her brother?', 'oral saline', ['ice cream', 'cold drinks', 'fried food']),
      mcq('How much water do you need to make oral saline?', 'half a litre', ['one glass only', 'two litres', 'one spoon']),
      mcq('How much salt do you take for oral saline?', 'a pinch, held with three fingers', ['a handful', 'one cup', 'one kilogram']),
      mcq('How much molasses (gur) or sugar do you take?', 'a handful', ['a pinch', 'one kilogram', 'none']),
      mcq('Within how many hours must the saline be finished?', '12 hours', ['2 hours', '24 hours', '3 days']),
      mcq('What is the first step in making oral saline?', 'Clean a jug, a glass and your hands.', ['Add salt.', 'Serve the saline.', 'Mix with a spoon.']),
      mcq('We usually use “can” for a ___ person.', 'known', ['unknown', 'sleeping', 'angry']),
      mcq('We usually use “could” for an ___ person.', 'unknown', ['known', 'old', 'little']),
      mcq('We use “an” before words starting with —', 'vowel sounds', ['consonants', 'numbers', 'capital letters']),
      tf('Aliya keeps the health records of the students.', true),
      tf('Students should take deworming tablets before eating.', false),
      tf('Oral saline must be finished within 12 hours.', true),
      tf('We use “the” for a definite person, place or thing.', true),
      tf('We say “a apple”.', false),
      short('What does a little doctor measure?', 'Height, weight and temperature of students.', ['height', 'weight', 'temperature']),
      short('When should students take deworming tablets?', 'After a meal.', ['after', 'meal']),
      short('What do you need to make oral saline?', 'Pure drinking water, molasses or sugar and a pinch of salt.', ['water', 'salt', 'sugar/molasses/gur']),
      broad('Imagine you are a little doctor. What will you do in your school?', 'As a little doctor, I will measure the height and weight of students, ask them to drink safe water, help them wash hands before eating and use the first aid box when someone gets hurt.', ['water', 'hands/wash', 'first aid/height/weight']),
      broad('Write the steps of making oral saline.', 'First, clean a jug, a glass and your hands. Then pour half a litre of drinking water into the jug. Next, add a handful of gur or sugar. After that, add a pinch of salt. Mix them well with a spoon and serve.', ['water', 'salt', 'sugar/gur/molasses', 'mix']),
    ];
    C.push(ch('Unit 5: The Little Doctor', f, g, [{ title: 'The Little Doctor', text: 'Aliya is a student of class four. She is one of the little doctors of her school. A little doctor works for the physical wellbeing of students. She visits the classes and takes measurement of the height, weight and temperature of students. She helps to distribute deworming tablets and vitamin capsules among the students. She suggests the students to take the deworming tablets after a meal. She asks them to drink safe water. She also asks the students to wash hands before taking food. Aliya keeps the health records of the students. When a student feels sick or gets hurt, she responds quickly with a first aid box. She also informs teachers in case of an emergency. Aliya enjoys her work as little doctor.' }, { title: 'Making oral saline', text: 'First, clean a jug, a glass and your hands properly. Then, pour in half a litre of pure drinking water into the jug. Next, take a handful of molasses (gur) or sugar and add it into the water. After that, take a pinch of salt, as much as you can hold with three fingers. Mix them well with a spoon. Now, serve the saline to the patient. Remember, you need to finish the saline within 12 hours.' }]));
  }

  // ---------- Unit 6: Sounds and Numbers ----------
  {
    const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const word = (n) => (n === 100 ? 'one hundred' : n % 10 ? TENS[Math.floor(n / 10)] + '-' + ONES[n % 10] : TENS[n / 10]);
    const ORD = { 11: 'eleventh', 12: 'twelfth', 13: 'thirteenth', 14: 'fourteenth', 15: 'fifteenth', 16: 'sixteenth', 17: 'seventeenth', 18: 'eighteenth', 19: 'nineteenth', 20: 'twentieth', 21: 'twenty-first', 22: 'twenty-second', 23: 'twenty-third', 24: 'twenty-fourth', 25: 'twenty-fifth', 26: 'twenty-sixth', 27: 'twenty-seventh', 28: 'twenty-eighth', 29: 'twenty-ninth', 30: 'thirtieth' };
    const g = [];
    [31, 37, 41, 44, 52, 55, 68, 73, 79, 83, 86, 91, 96, 99].forEach((n) => {
      const opts = [word(n), word(n % 10 ? n - (n % 10) + ((n % 10) + 2) % 10 : n + 1), word(n > 40 ? n - 10 : n + 10), word(n % 10 === 0 ? n + 2 : (n % 10) * 10 + Math.floor(n / 10))].filter((x, i, a) => x && a.indexOf(x) === i);
      g.push(mcq(`How do we write ${n} in words?`, word(n), opts.slice(1)));
    });
    Object.keys(ORD).forEach((k) => g.push(mcq(`What is the ordinal number of ${k}?`, ORD[k], others(ORD[k], Object.values(ORD)))));
    [145, 256, 113, 417, 350, 845].forEach((n) => g.push(mcq('Listen, then tap the number you hear.', String(n), [String(n + 10), String(Math.floor(n / 100) * 100 + (n % 10) * 10 + Math.floor((n % 100) / 10)), String(n + 1)], { say: String(n), noSayOpts: true })));
    const TWO = [['father', 'FA-ther'], ['student', 'STU-dent'], ['tiger', 'TI-ger'], ['table', 'TA-ble'], ['morning', 'MOR-ning'], ['teacher', 'TEA-cher'], ['pencil', 'PEN-cil'], ['garden', 'GAR-den'], ['poster', 'POS-ter']];
    TWO.forEach(([w, s]) => g.push(mcq(`How do we divide “${w}” into syllables?`, s, [w.slice(0, 1).toUpperCase() + '-' + w.slice(1), w.slice(0, 4).toUpperCase() + '-' + w.slice(4), w.toUpperCase()].filter((x) => x !== s))));
    const f = [
      mcq('How many syllables does “father” have?', 'two', ['one', 'three', 'four']),
      mcq('Which word has two syllables?', 'pencil', ['cat', 'dog', 'pen']),
      mcq('Where does Riad work?', 'in a jute factory', ['in a garment factory', 'in a school', 'in a shop']),
      mcq('How many people work in the jute factory?', '550', ['505', '150', '1000']),
      mcq('In which month did Riad get his first salary?', 'January', ['March', 'June', 'December']),
      mcq('How much did Riad pay for the two exercise books?', '120 taka', ['400 taka', '1000 taka', '20 taka']),
      mcq('How much did Riad pay for the shoes?', '1000 taka', ['120 taka', '400 taka', '550 taka']),
      mcq('How much did Riad spend on fresh fruits?', '400 taka', ['120 taka', '1000 taka', '40 taka']),
      mcq('Who did Riad buy shoes for?', 'his son', ['his wife', 'his father', 'himself']),
      mcq('In which month did Riad\'s job become permanent?', 'the twelfth month', ['the first month', 'the sixth month', 'the tenth month']),
      mcq('What award did Riad receive?', 'the Best Worker Award', ['a gold medal', 'a football cup', 'a book prize']),
      mcq('Why did Riad get the award?', 'for his integrity and hard work', ['for singing', 'for playing football', 'for being late']),
      mcq('Who are the true heroes of our country, says the text?', 'workers like Riad', ['film stars', 'rich people', 'tourists']),
      mcq('How much did Riad spend in all (120 + 1000 + 400)?', '1520 taka', ['1420 taka', '1500 taka', '1620 taka']),
      mcq('Which number is “one hundred”?', '100', ['10', '1000', '110']),
      mcq('Which comes after “nineteenth”?', 'twentieth', ['twenty-first', 'eighteenth', 'twelfth']),
      tf('Riad works in a jute factory.', true),
      tf('Riad bought a toy for his son.', false),
      tf('Riad completes his duties with honesty and sincerity.', true),
      tf('“Tiger” has three syllables.', false),
      tf('The ordinal number of 12 is “twelfth”.', true),
      short('Where does Riad work?', 'Riad works in a jute factory.', ['jute', 'factory']),
      short('What award did Riad receive?', 'The Best Worker Award.', ['best', 'worker']),
      short('Write 99 in words.', 'ninety-nine', ['ninety', 'nine']),
      short('What is the ordinal number of 21?', 'twenty-first', ['twenty', 'first']),
      broad('Why did the factory give Riad the Best Worker Award?', 'Riad always completed his duties with honesty and sincerity. He worked hard and had integrity, so the factory was satisfied and gave him the award.', ['honest/honesty/integrity', 'hard work/hard']),
      broad('What did Riad buy with his first salary?', 'He bought two exercise books and a pair of shoes for his son and some fresh fruits for his family.', ['exercise books/books', 'shoes', 'fruits']),
    ];
    C.push(ch('Unit 6: Sounds and Numbers', f, g, [{ title: 'Riad, the true hero', text: 'Many people in our country work in different factories. They work hard for their living. Riad is one of them. He works in a jute factory. 550 people work in the factory. Riad received his first salary in January. He was very excited. He went to a shop to buy something for his family. He bought two exercise books and a pair of shoes for his son. He pays 120 taka for the exercise books and 1000 taka for the shoes. He also bought some fresh fruits with 400 taka.\nHe always completes his duties with honesty and sincerity. The factory becomes satisfied with his performance and made his job permanent in the twelfth month. This year Riad received the Best Worker Award from the factory for his integrity and hard work. The workers like Riad are the true heroes of our country.' }]));
  }

  // ---------- Unit 7: Telling the Time ----------
  {
    const T = [['9:00 a.m.', 'nine o\'clock in the morning'], ['1:00 p.m.', 'one o\'clock in the afternoon'], ['6:30 p.m.', 'half past six in the evening'], ['10:00 p.m.', 'ten o\'clock at night'], ['9:30 a.m.', 'half past nine in the morning'], ['4:00 p.m.', 'four o\'clock in the afternoon'], ['7:30 p.m.', 'half past seven in the evening'], ['10:30 a.m.', 'half past ten in the morning'], ['6:00 a.m.', 'six o\'clock in the morning'], ['8:00 p.m.', 'eight o\'clock at night']];
    const g = [];
    T.forEach(([d, w]) => {
      g.push(mcq(`How do we say ${d}?`, w, others(w, T.map((x) => x[1]))));
      g.push(mcq(`Which time is “${w}”?`, d, others(d, T.map((x) => x[0]))));
    });
    [['get up in the morning', 'a.m.'], ['have breakfast', 'a.m.'], ['go to school', 'a.m.'], ['take lunch at 1 o\'clock', 'p.m.'], ['return home from school in the afternoon', 'p.m.'], ['play with friends in the afternoon', 'p.m.'], ['have dinner', 'p.m.'], ['go to bed', 'p.m.']].forEach(([a, b]) => g.push(mcq(`I ${a}. Is it a.m. or p.m.?`, b, ['a.m.', 'p.m.'], { keepOrder: true })));
    [['🕘', 'nine o\'clock'], ['🕓', 'four o\'clock'], ['🕥', 'half past ten'], ['🕡', 'half past six'], ['🕖', 'seven o\'clock'], ['🕜', 'half past one']].forEach(([e, w], i, a) => g.push(mcq('Look at the clock. What time is it?', w, others(w, a.map((x) => x[1])), { emoji: e })));
    const f = [
      mcq('Who are Mitu and Jerin?', 'friends', ['sisters', 'teachers', 'cousins']),
      mcq('Do Mitu and Jerin study in the same school?', 'No, they study in different schools.', ['Yes, in the same class.', 'Yes, in the same school.', 'They do not go to school.']),
      mcq('What time did Jerin have Bangla class?', '9:00 a.m.', ['10:00 a.m.', '12:30 p.m.', '1:00 p.m.']),
      mcq('What time did Mitu have Art and Craft class?', '10:00 a.m.', ['9:00 a.m.', '12:30 p.m.', '4:00 p.m.']),
      mcq('What is Mitu\'s favourite class?', 'Art and Craft', ['Bangla', 'Math', 'English']),
      mcq('What will Mitu attend this Friday?', 'a cleanliness campaign', ['a book fair', 'a birthday party', 'a sports day']),
      mcq('What time will the cleanliness campaign start?', '9:00 a.m.', ['10:00 a.m.', '12:30 p.m.', '6:30 p.m.']),
      mcq('When will the cleanliness programme end?', '12:30 p.m.', ['9:00 a.m.', '10:00 a.m.', '4:00 p.m.']),
      mcq('Who will be with the students at the campaign?', 'their teachers', ['their grandparents', 'the police', 'nobody']),
      mcq('What does Mitu say at the end?', 'Have a nice weekend!', ['Good morning!', 'Nice to meet you!', 'Happy birthday!']),
      mcq('We use a.m. for the time between —', 'midnight and noon', ['noon and midnight', 'evening and night', 'lunch and dinner']),
      mcq('We use p.m. for the time between —', 'noon and midnight', ['midnight and noon', 'morning and lunch', 'sunrise and noon']),
      mcq('“a.m.” stands for —', 'ante meridiem', ['after midnight', 'post meridiem', 'all morning']),
      mcq('“p.m.” stands for —', 'post meridiem', ['ante meridiem', 'past morning', 'pre midnight']),
      mcq('“Half past six” means —', '6:30', ['6:00', '6:15', '7:30']),
      tf('Jerin had Bangla class at 9:00 a.m.', true),
      tf('The cleanliness campaign will start at 9:00 p.m.', false),
      tf('We use a.m. for the morning.', true),
      tf('10:00 p.m. means ten o\'clock in the morning.', false),
      tf('Mitu and Jerin had the conversation on their way back from school.', true),
      short('When will the cleanliness campaign start?', 'At 9:00 a.m.', ['9/nine', 'a.m./am/morning']),
      short('What is Mitu\'s favourite class?', 'Art and Craft.', ['art', 'craft']),
      short('Say 4:00 p.m. in words.', 'four o\'clock in the afternoon', ['four', 'afternoon']),
      broad('Write about your daily routine using a.m. and p.m.', 'I get up at 6:00 a.m. I go to school at 8:00 a.m. I take my lunch at 1:30 p.m. I play with my friends at 4:30 p.m. I go to bed at 10:00 p.m.', ['a.m./am/morning', 'p.m./pm/night/afternoon', 'school/bed']),
      broad('What will Mitu do at the cleanliness campaign? Write in your own words.', 'Mitu will join a small group of students. They will start the campaign at 9:00 a.m. with their teachers and clean the area. The programme will end by 12:30 p.m.', ['students/group', '9', 'teachers/clean']),
    ];
    C.push(ch('Unit 7: Telling the Time', f, g, [{ title: 'Mitu and Jerin', text: "Mitu: Hello, Jerin! How was your morning?\nJerin: Hi, Mitu. It was good. I had Bangla class at 9.00 a.m.\nMitu: Me too.\nJerin: What did you do then?\nMitu: I had Art and Craft class at 10.00 a.m. My favourite one.\nJerin: Oh! I also love that period. Anyway, what's your plan for this weekend?\nMitu: I'm going to attend a cleanliness campaign this Friday.\nJerin: Really? What will you do?\nMitu: I will join with a small group of students. After that, we will start the campaign at 9.00 a.m. Our teachers will be with us. The programme will end by 12.30 p.m.\nJerin: Wow! That sounds very interesting. See you. Bye.\nMitu: Have a nice weekend! Bye." }]));
  }

  // ---------- Unit 8: My Family ----------
  {
    const g = [];
    const NS = [['Mahmud is a boy.', 'Mahmud'], ['He lives in Chandpur.', 'Chandpur'], ['His grandparents stay at home.', 'grandparents'], ['Rina is his sister.', 'Rina'], ['I have a pet cat.', 'cat'], ['She puts her pen on the table.', 'pen'], ['The tiger is in the forest.', 'tiger'], ['Our family lives in Rajshahi.', 'Rajshahi']];
    NS.forEach(([s, n]) => g.push(mcq(`Which word is a noun? “${s}”`, n, s.replace('.', '').split(' ').filter((w) => !['Mahmud', 'Chandpur', 'grandparents', 'Rina', 'cat', 'pen', 'table', 'tiger', 'forest', 'family', 'Rajshahi', 'home', 'boy', 'sister'].includes(w)).slice(0, 3))));
    [['Rahat', 'person'], ['Sumi', 'person'], ['tiger', 'animal'], ['pigeon', 'animal'], ['Savar', 'place'], ['school', 'place'], ['book', 'thing'], ['bottle', 'thing'], ['family', 'group'], ['army', 'group']].forEach(([w, k]) => g.push(mcq(`“${w}” is the name of a —`, k, ['person', 'animal', 'place', 'thing', 'group'].filter((x) => x !== k).slice(0, 3))));
    const PR = [['I', 'me'], ['he', 'him'], ['she', 'her'], ['we', 'us'], ['they', 'them'], ['it', 'it'], ['you', 'you']];
    PR.forEach(([s, o]) => o !== s && g.push(mcq(`What is the object form of “${s}”?`, o, others(o, PR.map((x) => x[1])))));
    g.push(...fillQs([
      ['Sumi goes to school on time. ___ studies attentively.', 'She', ['He', 'They']],
      ['The class teacher likes Sumi because ___ works hard.', 'she', ['he', 'it']],
      ['Dhaka is the capital of Bangladesh. ___ is on the bank of the Buriganga.', 'It', ['She', 'They']],
      ['The boy ran after the hen. ___ wanted to catch it.', 'He', ['She', 'We']],
      ['Rita and Sumi are cousins. ___ live in the same village.', 'They', ['She', 'He']],
      ['He asked ___ to collect books.', 'me', ['I', 'we']],
      ['The cow gives ___ milk.', 'us', ['we', 'our']],
    ]));
    g.push(...meanQs([['parents', 'father and mother'], ['uncle', 'brother of our father or mother'], ['grandchildren', "children of one's son or daughter"], ['grandparents', 'father and mother of our parents'], ['cousin', 'children of our uncle or aunt']]));
    const f = [
      mcq('Where does Rahat\'s family live?', 'in a small village in Rangpur', ['in Dhaka city', 'in Chandpur', 'in Sylhet']),
      mcq('How old is Rahat?', 'nine years old', ['seven years old', 'ten years old', 'eleven years old']),
      mcq('Who is Rita?', "Rahat's younger sister", ["Rahat's cousin", "Rahat's mother", "Rahat's aunt"]),
      mcq('How old is Rita?', 'seven years old', ['nine years old', 'five years old', 'ten years old']),
      mcq('In which class is Rita?', 'class two', ['class four', 'class one', 'class three']),
      mcq('Which school do Rahat and Rita go to?', 'Kazipara Government Primary School', ['Azimia Government Primary School', 'Mirpur Government Primary School', 'Rampura Government Primary School']),
      mcq('What is the name of Rahat\'s father?', 'Mr. Rakib Ahmed', ['Mr. Amir Ahmed', 'Mr. Abdul Karim', 'Mr. Sajal Barua']),
      mcq('What does Rahat\'s father do?', 'He has a grocery shop.', ['He is a teacher.', 'He is a doctor.', 'He is a farmer.']),
      mcq('How old is Rahat\'s father?', '39', ['34', '70', '64']),
      mcq('Who is Mrs. Nasrin Ahmed?', "Rahat's mother", ["Rahat's grandmother", "Rahat's aunt", "Rahat's teacher"]),
      mcq('Where does Rahat\'s mother work?', 'at the Upazila Family Planning Centre', ['at a school', 'at a hospital in Dhaka', 'at a bank']),
      mcq('How old is Rahat\'s grandfather Amir Ahmed?', '70', ['64', '39', '34']),
      mcq('What is the name of Rahat\'s grandmother?', 'Mrs. Razia Ahmed', ['Mrs. Nasrin Ahmed', 'Mrs. Sharmin Akhter', 'Mrs. Konica Barua']),
      mcq('Who do Rahat and Rita often visit?', 'their uncle\'s house', ['the zoo', 'the book fair', 'Nepal']),
      mcq('A noun is a ___ word.', 'naming', ['describing', 'doing', 'joining']),
      mcq('Which is a personal pronoun?', 'they', ['Rahat', 'village', 'happy']),
      mcq('In the rhyme “Happy Family”, who loves me?', 'Mummy, daddy, grandpa and granny', ['only my teacher', 'only my friends', 'nobody']),
      tf('Rahat is in class four.', true),
      tf('Rahat\'s grandparents live in another village.', false),
      tf('“Rangpur” is a noun.', true),
      tf('“Him” is the object form of “he”.', true),
      tf('A cousin is the father of our mother.', false),
      short('Who is Rita? How old is she?', 'Rita is Rahat\'s younger sister. She is seven years old.', ['sister', 'seven/7']),
      short('What does Rahat\'s father do?', 'He has a grocery shop in the village market.', ['grocery', 'shop']),
      short('Who are the grandchildren of Amir Ahmed?', 'Rahat and Rita.', ['rahat', 'rita']),
      broad('Write a short composition about your family.', 'There are five members in my family. We live in Dhaka. My father is a teacher and my mother works at a bank. My grandparents also live with us. They help me with my studies. In our free time we watch TV and play together.', ['family', 'father/mother', 'live']),
      broad('What do Rahat and Rita do at their uncle\'s house?', 'Rahat and Rita often visit their uncle\'s house with their grandparents. They love to play with their cousins, and their cousins love them very much.', ['cousins', 'play', 'grandparents/uncle']),
    ];
    C.push(ch('Unit 8: My Family', f, g, [{ title: "Rahat's family", text: "Rahat and his family live in a small village in Rangpur. Rahat is nine years old. He is in class four. His younger sister is Rita. She is seven years old. She is in class two. They go to Kazipara Government Primary School.\nMr. Rakib Ahmed is Rahat's father. He is 39 years old. He has a grocery shop in the village market. Mrs. Nasrin Ahmed is Rahat's mother. She is 34 years old. She works at the Upazila Family Planning Centre.\nRahat's grandparents also live with their family. His grandfather Mr. Amir Ahmed is 70 years old. His grandmother is Mrs. Razia Ahmed. She is 64. They stay at home and spend time with their grandchildren. Rahat and Rita often visit their uncle's house with their grandparents. They love to play with their cousins. Their cousins also love them very much." }, { title: 'Happy Family (rhyme)', text: 'Mummy and daddy love me.\nGrandpa and granny love me.\nI love my brother, he loves me too.\nI love my sister, she loves me too.\nMummy and daddy, grandpa and granny,\nBrother, sister and me.\nTogether we make a family,\nA happy, happy family.' }]));
  }

  // ---------- Unit 9: Gardening ----------
  {
    const PL = [['spade', 'spades'], ['tomato', 'tomatoes'], ['tub', 'tubs'], ['leaf', 'leaves'], ['pot', 'pots'], ['nursery', 'nurseries'], ['seed', 'seeds'], ['butterfly', 'butterflies'], ['branch', 'branches'], ['bench', 'benches'], ['dish', 'dishes'], ['bush', 'bushes'], ['box', 'boxes'], ['fox', 'foxes'], ['baby', 'babies'], ['city', 'cities'], ['knife', 'knives'], ['key', 'keys'], ['class', 'classes'], ['wolf', 'wolves'], ['life', 'lives']];
    const g = [];
    PL.forEach(([s, p]) => {
      const wrong = uniq([s + 's', s + 'es', s.replace(/y$/, 'ies'), s.replace(/fe?$/, 'ves')]).filter((x) => x !== p && x !== s);
      g.push(mcq(`What is the plural of “${s}”?`, p, wrong.slice(0, 3)));
    });
    const OP = [['hot', 'cold'], ['strong', 'weak'], ['short', 'tall'], ['many', 'few'], ['near', 'far'], ['up', 'down'], ['small', 'big'], ['in front', 'behind'], ['fast', 'slow'], ['regularly', 'irregularly'], ['happy', 'sad']];
    OP.forEach(([a, b]) => g.push(mcq(`What is the opposite of “${a}”?`, b, others(b, OP.map((x) => x[1])))));
    const PV = [['want', 'wanted'], ['discuss', 'discussed'], ['help', 'helped'], ['collect', 'collected'], ['pick', 'picked'], ['agree', 'agreed'], ['arrive', 'arrived'], ['buy', 'bought'], ['keep', 'kept'], ['take', 'took'], ['grow', 'grew'], ['have', 'had'], ['become', 'became'], ['is', 'was'], ['are', 'were'], ['eat', 'ate'], ['do', 'did'], ['say', 'said'], ['cut', 'cut'], ['go', 'went']];
    PV.forEach(([v, p]) => g.push(mcq(`What is the past form of “${v}”?`, p, (/ed$/.test(p) ? [v + 's', v + 'ing', v] : [v.replace(/e$/, '') + 'ed', v + 'ing', others(p, PV.map((x) => x[1]).filter((x) => !/ed$/.test(x)), 1)[0]]).filter((x) => x !== p))));
    ['water', 'rice', 'air', 'land', 'furniture'].forEach((w) => g.push(mcq('Which one is an uncountable noun?', w, ['spade', 'seed', 'tomato', 'pot'].slice(0, 3))));
    const f = [
      mcq('Who wanted to make a garden?', 'Rina', ['Monir', 'Taslima', 'Mamun']),
      mcq('Who did Rina discuss gardening with?', 'her father', ['her teacher', 'her brother', 'her friend']),
      mcq('Where did they make the garden?', 'on the land in front of their house', ['behind the school', 'on the roof', 'in the park']),
      mcq('What did Rina and her father use to dig the land?', 'a spade', ['a hammer', 'a spoon', 'a knife']),
      mcq('What did they prepare the soil with?', 'cow dung', ['sand', 'salt', 'stones']),
      mcq('Where did they buy flower plants from?', 'a nearby nursery', ['a book fair', 'a grocery shop', 'a farmland']),
      mcq('What else did they buy?', 'some tubs and a watering pot', ['a football', 'a bicycle', 'some books']),
      mcq('When did Rina water the plants?', 'early in the morning', ['at midnight', 'at noon', 'never']),
      mcq('What made Rina\'s family happy?', 'the colourful flowers and butterflies', ['a new TV', 'a holiday', 'a letter']),
      mcq('What did Rina\'s mother want to grow?', 'vegetables', ['rice', 'trees', 'grass']),
      mcq('Which vegetables did Rina help her mother grow?', 'tomatoes, onions and beans', ['potatoes and pumpkins', 'carrots and cabbages', 'brinjals and chillies']),
      mcq('What became their favourite pastime?', 'gardening', ['fishing', 'cooking', 'watching TV']),
      mcq('Who watered the plants regularly?', 'Taslima', ['Monir', 'Rina\'s father', 'Hasib']),
      mcq('Why did Monir\'s plants grow slowly?', 'He watered them irregularly.', ['He watered them too much.', 'He had no seeds.', 'There was no sun.']),
      mcq('We use a ___ to water the plants.', 'watering pot', ['tub', 'spade', 'hammer']),
      mcq('Words with opposite meanings are called —', 'antonyms', ['nouns', 'pronouns', 'verbs']),
      mcq('We use the simple past tense to talk about —', 'events that happened before', ['things happening now', 'future plans', 'names of places']),
      tf('Rina took care of the plants in her leisure time.', true),
      tf('Monir\'s vegetable plants grew very fast.', false),
      tf('“Water” is an uncountable noun.', true),
      tf('The plural of “leaf” is “leafs”.', false),
      tf('“Bought” is the past form of “buy”.', true),
      short('Why was Rina excited?', 'Rina was excited because she wanted to make a garden in front of their house.', ['garden']),
      short('What did they buy from the nursery?', 'Different flower plants.', ['flower', 'plants']),
      short('Write the plural of “box”.', 'boxes', ['boxes']),
      broad('How did Rina help her mother in gardening?', 'Rina helped her mother collect seeds and grow tomatoes, onions and beans. They picked the vegetables together and enjoyed them in their daily meals.', ['tomatoes/onions/beans/vegetables', 'seeds/picked']),
      broad('Write what you did in your free time last weekend. Use the simple past tense.', 'Last weekend I visited my grandparents. I played with my cousins and helped my mother. In the evening I watched a cartoon and read a story book.', ['played/visited/watched/helped/read/went', 'last/weekend']),
    ];
    C.push(ch('Unit 9: Gardening', f, g, [{ title: "Rina's garden", text: "Rina wanted to make a garden. She discussed with her father about gardening. They discussed how to use the land in front of their house. Rina was excited. She and her father used a spade to dig the land. They prepared the soil with cow dung. Rina wanted to make the garden colourful. Rina and her father bought different flower plants from a nearby nursery. They also bought some tubs and a watering pot. Then, they planted the flower plants in the garden. Rina took care of the plants in her leisure time. She also watered the plants early in the morning.\nThe green plants were growing up. Soon, the flowers were in full bloom. The colourful flowers and butterflies made her family happy. Rina's mother also wanted to grow vegetables in this garden. They collected some seeds to plant in their garden. Rina helped her mother to grow tomatoes, onions and beans. They picked the vegetables together from the garden. They enjoyed the fresh vegetables in their daily meals. Gardening became their favourite pastime." }]));
  }

  // ---------- Unit 10: A Letter to a Friend ----------
  {
    const g = [];
    const PARTS = [['44, Aftabnagar, Badda, Dhaka', 'address'], ['01 April, 2026', 'date'], ['Dear Hasib,', 'salutation'], ['Your friend, Mamun', 'closing and signature']];
    PARTS.forEach(([t, p]) => g.push(mcq(`In Mamun's letter, “${t}” is the —`, p, others(p, ['address', 'date', 'salutation', 'closing and signature', 'body']))));
    [['your mother', 'Lots of love'], ['a close friend', 'Love'], ['a person you know quite well', 'With best wishes'], ['a person you don\'t know very well', 'Yours sincerely']].forEach(([w, e]) => g.push(mcq(`How should you end a letter to ${w}?`, e, others(e, ['Love', 'Lots of love', 'With best wishes', 'Yours sincerely'], 3, (x) => !(e.includes('ove') && x.includes('ove'))))));
    [['the address and date', 'at the top right side'], ['why you are writing', 'in the first paragraph'], ['some details', 'in the second paragraph (body)'], ['what you expect or ask for a reply', 'in the third paragraph']].forEach(([w, p]) => g.push(mcq(`Where do you write ${w}?`, p, others(p, ['at the top right side', 'in the first paragraph', 'in the second paragraph (body)', 'in the third paragraph', 'on the back of the envelope']))));
    g.push(...[
      tf('A personal letter should have three paragraphs.', true),
      tf('We begin a letter with a greeting like “Dear ...”.', true),
      tf('Mamun writes his address at the top left side of the page.', false),
      tf('In the body, Mamun asks for a reply.', false),
      tf('In the first paragraph, Mamun tells why he is writing.', true),
      tf('“Dear Hasib” is the salutation.', true),
      tf('In the last paragraph, Mamun writes about his garden.', false),
      tf('We write the receiver\'s address on the envelope after “To”.', true),
    ]);
    g.push(...[
      mcq('On the envelope, whose address is written after “From”?', 'the sender\'s', ['the receiver\'s', 'the postman\'s', 'the teacher\'s']),
      mcq('On the envelope, whose address is written after “To”?', 'the receiver\'s', ['the sender\'s', 'the shopkeeper\'s', 'nobody\'s']),
      mcq('What do we stick on an envelope before posting a letter?', 'a stamp', ['a leaf', 'a photo', 'a ticket']),
      mcq('In the envelope, “C/O Abdul Malek” means the letter is sent —', 'in care of Abdul Malek', ['by Abdul Malek', 'to Abdul Malek\'s school', 'from Abdul Malek']),
      mcq('“I am glad to hear from you after so many days.” Here “glad” means —', 'happy', ['sad', 'angry', 'tired']),
      mcq('“It is really exciting to watch their growth.” Whose growth?', 'the plants\'', ['Hasib\'s', 'the birds\'', 'the tomatoes\' price']),
      mcq('“Write back soon!” means —', 'please reply soon', ['go back home', 'write on the back', 'stop writing']),
      mcq('Which part of a letter has the main details?', 'the body', ['the salutation', 'the date', 'the signature']),
      tf('Mamun\'s seeds have become big plants now.', true),
      tf('Mamun spends his free time in the garden after school.', true),
      tf('Mamun wrote the letter on 18 May, 2026.', false),
      mcq('“Nowadays, I have been busy in my ___ garden.”', 'vegetable', ['flower', 'roof', 'school']),
    ]);
    g.push(...['phone', 'letter', 'email', 'mobile message'].map((x) => mcq('Which one can we use to communicate with someone far away?', x, ['spade', 'football', 'watering pot'])));
    const f = [
      mcq('Who wrote the letter?', 'Mamun', ['Hasib', 'Tarek', 'Salma']),
      mcq('Who is the letter written to?', 'Hasib', ['Mamun', 'Salma', 'Tarek']),
      mcq('Where does Mamun live?', '44, Aftabnagar, Badda, Dhaka', ['Ramgarh, Khagrachari', 'Lalbagh, Gazipur', 'Mirpur']),
      mcq('When did Mamun write the letter?', '01 April, 2026', ['18 May, 2026', '29 December, 2016', '04 January, 2016']),
      mcq('How did Mamun greet his friend?', 'Dear Hasib,', ['Hello Hasib!', 'Yours sincerely', 'Good night']),
      mcq('What is the letter about?', 'how Mamun spends his free time in his garden', ['a trip to Nepal', 'his annual sports', 'a book fair']),
      mcq('What did Mamun sow in the soil?', 'small seeds', ['big trees', 'stones', 'flowers in tubs']),
      mcq('Which vegetables are in Mamun\'s garden?', 'tomatoes, beans and cucumbers', ['potatoes and onions', 'rice and wheat', 'mangoes and bananas']),
      mcq('How often does Mamun water the plants?', 'regularly', ['once a year', 'never', 'irregularly']),
      mcq('What will soon be ready to pick?', 'ripe red tomatoes', ['green mangoes', 'yellow bananas', 'white flowers']),
      mcq('What does Mamun ask Hasib to do?', 'visit someday and write back soon', ['send him money', 'buy him a book', 'call his teacher']),
      mcq('How did Mamun close the letter?', 'Your friend, Mamun', ['Yours sincerely, Mamun', 'Dear Mamun', 'With best wishes, Hasib']),
      mcq('Where does Hasib live, according to the envelope?', 'South Garjantali, Ramgarh, Khagrachari', ['Aftabnagar, Badda, Dhaka', 'Lalbagh, Gazipur', 'Kazipara, Rangpur']),
      mcq('“Yours sincerely” is used when —', 'you don\'t know the person very well', ['you write to your mother', 'you write to a close friend', 'you write a poem']),
      tf('Mamun is busy with his vegetable garden.', true),
      tf('Mamun has only flowers in his garden.', false),
      tf('Mamun invited Hasib to visit.', true),
      short('Who wrote the letter to whom?', 'Mamun wrote the letter to his friend Hasib.', ['mamun', 'hasib']),
      short('What is the letter about?', 'It is about how Mamun spends his free time in his vegetable garden.', ['garden', 'free time/vegetable']),
      short('How do you begin a personal letter?', 'With a greeting or salutation, like “Dear …”.', ['dear/salutation/greeting']),
      broad('Write a reply to Mamun telling him how you pass your free time.', 'Dear Mamun, I was happy to get your letter. In my free time I read story books and play football with my friends. Sometimes I help my mother in the kitchen. Please write back soon. Your friend, Hasib', ['dear', 'free time/play/read', 'friend']),
      broad('Write the rules of writing a personal letter.', 'Write the address and date at the top right. Begin with a salutation like “Dear …”. Write three paragraphs: why you are writing, the details, and asking for a reply. End with “Love”, “With best wishes” or “Yours sincerely” and your name.', ['address', 'dear/salutation', 'paragraph', 'love/sincerely/wishes']),
    ];
    C.push(ch('Unit 10: A Letter to a Friend', f, g, [{ title: "Mamun's letter", text: '44, Aftabnagar, Badda, Dhaka\n01 April, 2026\nDear Hasib,\nI am glad to hear from you after so many days. You wanted to know how I am spending my free time.\nNowadays, I have been busy in my vegetable garden. After school, I spend my free time in the garden. I sowed small seeds in the soil. They have become big now. It is really exciting to watch their growth. You will find various vegetables like tomatoes, beans, cucumbers etc. in my garden. I water the plants regularly. Soon, we will have ripe red tomatoes ready to pick from the garden.\nPlease visit us someday. We can have the fresh vegetables from the garden. Write back soon!\nYour friend,\nMamun' }]));
  }

  // ---------- Unit 11: A Holiday Trip ----------
  {
    const PP = [['collect', 'collected', 'collected'], ['see', 'saw', 'seen'], ['go', 'went', 'gone'], ['drink', 'drank', 'drunk'], ['know', 'knew', 'known'], ['visit', 'visited', 'visited'], ['write', 'wrote', 'written'], ['draw', 'drew', 'drawn'], ['take', 'took', 'taken'], ['find', 'found', 'found'], ['finish', 'finished', 'finished'], ['buy', 'bought', 'bought'], ['eat', 'ate', 'eaten'], ['do', 'did', 'done'], ['make', 'made', 'made'], ['print', 'printed', 'printed']];
    const g = [];
    PP.forEach(([b, p, pp]) => g.push(mcq(`What is the past participle of “${b}”?`, pp, uniq([b, b + 's', p === pp ? b + 'en' : p, b + 'ing']).filter((x) => x !== pp).slice(0, 3))));
    g.push(...fillQs([
      ['We have ___ the pen on the table. (find)', 'found', ['find', 'finding']],
      ['She has ___ all her friends. (invite)', 'invited', ['invite', 'invites']],
      ['He has ___ his work. (finish)', 'finished', ['finish', 'finishing']],
      ['They have ___ a toy from the fair. (buy)', 'bought', ['buyed', 'buy']],
      ['The story is interesting. I have ___ it. (enjoy)', 'enjoyed', ['enjoy', 'enjoying']],
      ['I ___ visited the zoo.', 'have', ['has', 'am']],
      ['He ___ written a letter.', 'has', ['have', 'is']],
      ['She ___ done her morning exercise.', 'has', ['have', 'are']],
      ['They ___ gone to the market.', 'have', ['has', 'is']],
    ]));
    ['I have visited the zoo.', 'He has written a letter.', 'She has done her homework.', 'We have finished our lunch.'].forEach((s) => g.push(mcq('Which sentence is in the present perfect tense?', s, ['I visit the zoo.', 'He wrote a letter yesterday.', 'She is doing her homework.'])));
    const f = [
      mcq('Who wrote the letter?', 'Tarek', ['Salma', 'Mamun', 'Hasib']),
      mcq('Who did Tarek write the letter to?', 'Salma', ['Hasib', 'his mother', 'his teacher']),
      mcq('Where did Tarek visit?', 'the Safari Park in Gazipur', ['Cox\'s Bazar', 'the Sundarbans', 'Ahsan Manzil']),
      mcq('Who went with Tarek?', 'his parents', ['his friends', 'his teacher', 'his cousins']),
      mcq('When did they start their journey?', 'early in the morning', ['at night', 'in the evening', 'at noon']),
      mcq('Where did they collect their tickets?', 'at the entry gate', ['at the bus stop', 'at school', 'at home']),
      mcq('How did they go around the park?', 'by a minibus with a fence', ['on foot', 'by boat', 'on an elephant']),
      mcq('What were the lions doing?', 'relaxing on the grass', ['swimming', 'eating fruits', 'climbing trees']),
      mcq('What were the elephants doing?', 'spraying water with their trunks', ['sleeping', 'running fast', 'eating grass']),
      mcq('What did Tarek take pictures with?', 'the birds', ['the lions', 'the bus', 'the trees']),
      mcq('What did Tarek write after the trip?', 'a short article', ['a poem', 'a song', 'an application']),
      mcq('What did Tarek\'s mother suggest?', 'to publish the article in the newspaper', ['to go home early', 'to buy a camera', 'to visit again']),
      mcq('What did Tarek make with the printed pictures?', 'a photo album', ['a poster', 'a kite', 'a card']),
      mcq('Where does Tarek live?', 'Lalbagh, Gazipur', ['Badda, Dhaka', 'Ramgarh, Khagrachari', 'Pokhara']),
      mcq('We use the present perfect tense for an action that —', 'has happened recently', ['will happen tomorrow', 'is happening now', 'happens every day']),
      mcq('Present perfect structure: Subject + have/has + ___', 'past participle', ['base form', 'verb + ing', 'past form only']),
      tf('Tarek saw lions relaxing on the grass.', true),
      tf('Tarek went to the Safari Park alone.', false),
      tf('Tarek has drawn some pictures of the trip.', true),
      tf('Tarek\'s father printed some pictures of the tour.', true),
      tf('“Seen” is the past participle of “see”.', true),
      short('Where did Tarek visit with his parents?', 'The Safari Park in Gazipur.', ['safari', 'park']),
      short('What were the elephants doing?', 'They were spraying water with their trunks.', ['spraying/water', 'trunks']),
      short('Write the past participle of “go”.', 'gone', ['gone']),
      broad('What did Tarek do after returning from the trip?', 'Tarek wrote a short article on his visit and drew some pictures. His father printed some pictures and Tarek made a photo album with them.', ['article', 'pictures/album']),
      broad('Write about a place you have visited. Use the present perfect tense.', 'I have visited Cox\'s Bazar with my family. We have seen the long sea beach. I have collected shells and I have taken many pictures.', ['have', 'visited/seen/taken/collected']),
    ];
    C.push(ch('Unit 11: A Holiday Trip', f, g, [{ title: "Tarek's letter", text: 'Lalbagh, Gazipur\n18 May, 2026\nDear Salma,\nHope you are doing fine. I am writing you to share how I have enjoyed my holiday.\nRecently, I have visited the Safari Park in Gazipur. My parents were with me. We started our journey early in the morning. After arriving there we collected our tickets at the entry gate. The park authority arranged a minibus with fence to visit around the park. As the bus was moving, we spotted the lions relaxing on the grass. We found the elephants spraying water with their trunks. We saw many colourful birds. I took pictures with the birds.\nI have enjoyed the day. I wish you could have been there with me. I have written a short article on my visit. I have drawn some pictures as well. My mother has suggested to publish it in the newspaper. My father has printed some nice pictures of the tour. I have made a photo album with them.\nI would love to share with you when you will come. See you soon!\nYour friend,\nTarek' }]));
  }

  // ---------- Unit 12: Making Friends ----------
  {
    const EX = [['Hi! / Hello!', 'Greeting'], ['What\'s your name?', 'Getting to know each other'], ['Where are you from?', 'Getting to know each other'], ['Do you have any siblings?', 'Getting to know each other'], ['Would you like to join us?', 'Making plans'], ['How about playing football?', 'Making plans'], ['Let\'s go and talk to him.', 'Making plans'], ['Sounds good!', 'Agreeing'], ['I\'d love to!', 'Agreeing'], ['Sure!', 'Agreeing'], ['Maybe next time.', 'Disagreeing politely'], ['I\'d love to, but I can\'t because…', 'Disagreeing politely'], ['That\'s great!', 'Showing positivity'], ['Wow!', 'Showing positivity'], ['See you tomorrow.', 'Ending conversations'], ['It was nice talking to you.', 'Ending conversations'], ['Bye.', 'Ending conversations'], ['This is my friend Rima.', 'Introducing'], ['I\'d like you to meet Rajib.', 'Introducing']];
    const KINDS = uniq(EX.map((x) => x[1]));
    const g = EX.map(([e, k]) => mcq(`“${e}” — what is this expression used for?`, k, others(k, KINDS)));
    g.push(...fillQs([
      ['___, Nipa. We are going to play football.', 'Hi', ['Bye', 'Sorry']],
      ['We are going to play football. Do you want to ___ us?', 'join', ['leave', 'eat']],
      ['Don\'t worry, Nipa. We will ___ you.', 'help', ['hurt', 'leave']],
      ['That\'s ___! We are so happy to have you as a friend.', 'great', ['bad', 'sad']],
      ['___ tomorrow.', 'See you', ['Good night', 'Nice to']],
      ['Nice to ___ you.', 'meet', ['eat', 'beat']],
      ['Thanks for being my ___.', 'friend', ['enemy', 'teacher']],
    ]));
    ['kind', 'helpful', 'honest', 'friendly', 'caring'].forEach((w) => g.push(mcq('Which word describes a good quality of a friend?', w, ['rude', 'selfish', 'lazy'])));
    const f = [
      mcq('Where are Rubel and Rajib?', 'in the playground', ['in the classroom', 'at the book fair', 'at home']),
      mcq('Who was sitting alone at a corner?', 'a new boy, Biplob', ['Rajib', 'Rubel', 'their teacher']),
      mcq('What did Rubel and Rajib want to do?', 'take him in their team and make him their friend', ['send him home', 'ask him for money', 'tell the teacher']),
      mcq('Why is Biplob new there?', 'His family has recently moved to this area.', ['He is a teacher.', 'He is visiting from Nepal.', 'He came for a fair.']),
      mcq('What game are Rubel and Rajib playing?', 'football', ['cricket', 'skipping', 'kabaddi']),
      mcq('What does Biplob say about football?', 'I\'m not very good at football.', ['I am the best player.', 'I hate football.', 'I play every day.']),
      mcq('What do Rubel and Rajib offer to do?', 'show him some tricks', ['buy him a ball', 'take him home', 'give him sweets']),
      mcq('When will they play a friendly match?', 'tomorrow', ['today', 'next month', 'next year']),
      mcq('What does Biplob say at the end?', 'Thanks for being my friend.', ['Go away.', 'Maybe next time.', 'I am busy.']),
      mcq('What does Rajib say when he meets Biplob?', 'Nice to meet you, Biplob.', ['Good night, Biplob.', 'Get out, Biplob.', 'Happy birthday, Biplob.']),
      mcq('By using these expressions, Rubel and Rajib showed —', 'politeness', ['anger', 'fear', 'pride']),
      mcq('“Would you like to join us?” is used for —', 'asking someone to do something with you', ['saying goodbye', 'saying sorry', 'asking the time']),
      tf('Biplob is very good at football.', false),
      tf('Rubel and Rajib made Biplob their friend.', true),
      tf('“Maybe next time” is a polite way to say no.', true),
      tf('“See you tomorrow” is used to start a conversation.', false),
      tf('Rubel introduced himself first.', true),
      short('Who was sitting alone in the playground?', 'Biplob, a new boy.', ['biplob']),
      short('What did Rubel and Rajib invite Biplob to do?', 'To join them and play football.', ['football/play', 'join']),
      short('How do you greet a new friend?', 'Hello! I\'m … What\'s your name? Nice to meet you.', ['hello/hi', 'name/meet']),
      broad('A new student has joined your class. Write a short dialogue to make friends.', 'Hi! I\'m Arni. What\'s your name? I\'m Nipa. Nice to meet you. Would you like to play with us? Sure, I\'d love to! Thanks for being my friend. See you tomorrow.', ['hi/hello', 'name', 'join/play/friend']),
      broad('What qualities make a good friend? Write a few sentences.', 'A good friend is kind, honest and helpful. A good friend shares things, helps us in danger and makes us happy.', ['kind/honest/helpful/caring/friendly', 'help/share']),
    ];
    C.push(ch('Unit 12: Making Friends', f, g, [{ title: 'Rubel, Rajib and Biplob', text: "Rubel: Rajib, have you noticed the boy sitting alone there?\nRajib: Yes, let's go and talk to him.\nRubel: Hello! I'm Rubel. What's your name?\nBiplob: I'm Biplob. We have recently moved to this area.\nRajib: Nice to meet you, Biplob. I'm Rajib.\nBiplob: Nice to meet you all.\nRubel: We are playing football. Would you like to join us?\nBiplob: Oh, I'm not very good at football.\nRajib: Don't worry, Biplob. We can show you some tricks.\nBiplob: Well, that sounds great!\nRubel: We'll be playing a friendly match tomorrow.\nRajib: I'm sure you'll enjoy.\nBiplob: Thank you. I hope it'll be a great fun. Thanks for being my friend.\nRajib: You are welcome. See you tomorrow." }]));
  }

  // ---------- Unit 13: Planning to Visit the Book Fair ----------
  {
    const SEQ = ['First', 'Next', 'Then', 'After that', 'Finally'];
    const g = [];
    SEQ.forEach((w, i) => {
      if (i < 4) g.push(mcq(`Which sequence word comes after “${w}”?`, SEQ[i + 1], others(SEQ[i + 1], SEQ, 3, (x) => x !== w)));
      if (i > 0) g.push(mcq(`Which sequence word comes before “${w}”?`, SEQ[i - 1], others(SEQ[i - 1], SEQ, 3, (x) => x !== w)));
    });
    g.push(...[
      mcq('Which word do we use for the last step?', 'Finally', ['First', 'Next', 'Then']),
      mcq('Which word do we use for the first step?', 'First', ['Finally', 'After that', 'Then']),
      mcq('In Rajib\'s plan, what will they do first?', 'meet at the park on Saturday morning', ['leave the fairground', 'have some snacks', 'find new books']),
      mcq('In Rajib\'s plan, what will they do next?', 'go straight to the fairground', ['have snacks', 'leave the fairground', 'meet at the park']),
      mcq('In Rajib\'s plan, what will they do then?', 'walk around the book stalls and find new books', ['go home', 'meet at the park', 'have snacks']),
      mcq('In Rajib\'s plan, what will they do after that?', 'sit together and have some snacks', ['meet at the park', 'go to the fairground', 'leave in the morning']),
      mcq('In Rajib\'s plan, what will they do finally?', 'leave the fairground in the evening', ['meet at the park', 'buy snacks', 'go to school']),
      mcq('Example: “___, I wake up early in the morning. Next, I brush my teeth.”', 'First', ['Finally', 'After that', 'Then']),
      mcq('Example: “___, I get ready at 8 a.m. for school.” (last step)', 'Finally', ['First', 'Next', 'Then']),
    ]);
    const FORM = [['Name', 'Biplob Barua'], ["Father's Name", 'Sajal Barua'], ["Mother's Name", 'Konica Barua'], ['Date of Birth', '04 January 2016'], ['School Name', 'Mirpur Government Primary School'], ['Class', 'Four'], ['Section', 'A'], ['Roll', '9']];
    FORM.forEach(([k, v]) => g.push(mcq(`In Biplob's library form, what is written for “${k}”?`, v, others(v, FORM.map((x) => x[1])))));
    const KZ = [['Name', 'Kaniz Fatema'], ['School Name', 'Rampura Government Primary School'], ['Section', 'A'], ['Roll', '12'], ["Father's Name", 'Abdul Karim'], ["Mother's Name", 'Sharmin Akhter'], ['Date of Birth', '29 December 2016'], ['Hobby', 'watching cartoons']];
    KZ.forEach(([k, v]) => g.push(mcq(`On Kaniz's Olympiad form, what goes in “${k}”?`, v, others(v, KZ.map((x) => x[1])))));
    const f = [
      mcq('Where did the friends plan to go?', 'to the book fair', ['to the zoo', 'to Nepal', 'to a garden']),
      mcq('When does the book fair begin?', 'this Saturday', ['this Friday', 'next month', 'today']),
      mcq('Who made the plan for the visit?', 'Rajib', ['Biplob', 'Taposi', 'Kaniz']),
      mcq('Who did not want to join at first?', 'Biplob', ['Taposi', 'Joseph', 'Rajib']),
      mcq('What did Biplob say at first?', 'Maybe next time!', ['Sounds great!', 'I\'m in.', 'Me too.']),
      mcq('What will the stalls display?', 'story books, comics and magazines', ['toys and balls', 'clothes and shoes', 'fruits and vegetables']),
      mcq('Where will they meet on Saturday morning?', 'at the park', ['at school', 'at the fairground', 'at the library']),
      mcq('What did Biplob want to do after the book fair?', 'read more books', ['play football', 'go to Nepal', 'make a garden']),
      mcq('Who can borrow books from the school library?', 'only members', ['everyone', 'only teachers', 'nobody']),
      mcq('Where did Biplob get the membership form?', 'from his class teacher', ['from the book fair', 'from his father', 'from a shop']),
      mcq('What did Biplob get finally?', 'the membership card', ['a prize', 'a new bag', 'a story book']),
      mcq('What does Kaniz want to attend?', 'the Junior English Olympiad', ['the book fair', 'the annual sports', 'a science fair']),
      mcq('Words like First, Next, Then, After that, Finally tell the —', 'sequence', ['time', 'place', 'price']),
      tf('Taposi agreed to join the book fair.', true),
      tf('They planned to leave the fairground in the morning.', false),
      tf('Biplob became a member of the school library.', true),
      tf('Kaniz Fatema is a student of class five.', false),
      short('Where did they want to visit on the weekend?', 'The book fair.', ['book', 'fair']),
      short('Who did not want to join the book fair at first?', 'Biplob.', ['biplob']),
      short('Name the five sequence words.', 'First, Next, Then, After that, Finally.', ['first', 'next', 'then', 'finally']),
      broad('Describe how you helped your mother in household chores last weekend. Use First, Next, Then, After that, Finally.', 'First, I made my bed. Next, I swept the floor. Then, I helped my mother cut vegetables. After that, I set the table. Finally, I washed the dishes.', ['first', 'next/then', 'finally']),
      broad('What did the friends plan to do at the book fair?', 'They planned to meet at the park, go to the fairground, walk around the stalls and find new books, have some snacks together and leave in the evening.', ['park', 'books/stalls', 'snacks', 'evening/leave']),
    ];
    C.push(ch('Unit 13: Planning to Visit the Book Fair', f, g, [{ title: "Rajib's plan", text: "Rajib: Great! First, we'll meet at the park on Saturday morning. Next, we'll go straight to the fairground. Then, we will walk around the book stalls and find the new books we like. After that, we will sit together and have some snacks. Finally, in the evening, we'll leave the fairground.\nJoseph: Sounds like a perfect plan, Rajib!" }, { title: "Biplob's library card", text: 'After visiting the book fair, Biplob wanted to read more books. He wanted to get books from his school library. Only members of the library can borrow books. So, Biplob wanted to become a member. First, he collected a membership form from his class teacher. Then, he wrote his information on the form. After that, he gave the membership form back to his teacher. Finally, he received the membership card. Now, he can borrow books from the library.' }]));
  }

  // ---------- Unit 14: Poem — Tears of the Earth ----------
  {
    const RH = [['clear', 'tear'], ['bright', 'daylight'], ['sore', 'before'], ['fade', 'shade'], ['pain', 'rain'], ['right', 'sight'], ['sea', 'me']];
    const g = [];
    RH.forEach(([a, b]) => {
      g.push(mcq(`Which word rhymes with “${a}”?`, b, others(b, RH.map((x) => x[1]))));
      g.push(mcq(`Which word rhymes with “${b}”?`, a, others(a, RH.map((x) => x[0]))));
    });
    g.push(...meanQs([['hide', 'keeping something secret'], ['sore', 'painful or hurting'], ['fade', 'becoming less bright'], ['heavy', 'something having a lot of weight'], ['instead', 'choosing one thing over another'], ['effort', 'trying hard to do something']]));
    const LN = [['Once the river was clear and ___,', 'bright'], ['The trees can\'t ___ just like before.', 'dance'], ['In ___ air with heavy dark shade.', 'smoky'], ['The ocean cries loud because of ___,', 'pain'], ['With a lot of waste instead of ___.', 'rain'], ['But a small ___ can make it right,', 'effort'], ['Let\'s love our earth, both land and ___,', 'sea'], ['And make it ___ for you and me.', 'safe']];
    LN.forEach(([l, w]) => g.push(mcq(`Complete the line: ${l}`, w, others(w, LN.map((x) => x[1])))));
    const f = [
      mcq('Who wrote the poem “Tears of the Earth”?', 'Abdullah Al-Mamun', ['Rabindranath Tagore', 'Kazi Nazrul Islam', 'Sukumar Ray']),
      mcq('How was the river once?', 'clear and bright', ['dirty and black', 'dry', 'frozen']),
      mcq('What does the river hide now?', 'its tears', ['its fish', 'its boats', 'its sand']),
      mcq('How does the sky seem in the poem?', 'dim', ['bright', 'blue', 'clear']),
      mcq('What can\'t the trees do like before?', 'dance', ['grow fruits', 'talk', 'walk']),
      mcq('Why does the ocean cry?', 'because of pain from a lot of waste', ['because it is happy', 'because of the moon', 'because of fish']),
      mcq('What can make the earth right again, says the poet?', 'a small effort', ['a lot of money', 'more cars', 'more smoke']),
      mcq('What does the poet ask us to love?', 'our earth, both land and sea', ['only the sea', 'only cities', 'only money']),
      mcq('Why is the earth crying?', 'because people have polluted it', ['because of rain', 'because of a festival', 'because it is night']),
      mcq('Rhyming words have the same —', 'ending sound', ['first letter', 'meaning', 'number of letters']),
      mcq('Which action makes the earth happy?', 'planting trees', ['throwing waste in rivers', 'burning plastic', 'cutting down forests']),
      mcq('Which action makes the earth sad?', 'throwing waste in the river', ['planting trees', 'keeping the area clean', 'saving water']),
      tf('In the poem, the birds are seen near.', false),
      tf('The air is smoky in the poem.', true),
      tf('A small effort can make things right, says the poem.', true),
      tf('“Pain” and “rain” are rhyming words.', true),
      tf('“Fade” means becoming brighter.', false),
      short('Who wrote “Tears of the Earth”?', 'Abdullah Al-Mamun.', ['abdullah', 'mamun']),
      short('Write two rhyming words from the poem.', 'pain and rain', ['pain/rain/clear/tear/bright/fade/shade/right/sight/sea/me/sore/before']),
      short('Make a sentence with the word “effort”.', 'We should make an effort to keep our school clean.', ['effort']),
      broad('What changes do we see in nature according to the poem?', 'The river is not clear any more, the sky is dim, the soil is sore, the trees cannot dance, the birds are not seen, the flowers fade, the air is smoky and the ocean is full of waste.', ['river', 'air/smoky/sky', 'waste/birds/trees']),
      broad('What can we do to save the earth? Write your promise to the earth.', 'I promise to plant trees, not to throw waste in rivers, to save water and electricity and to keep my area clean.', ['plant/trees', 'waste/clean', 'save/water']),
    ];
    C.push(ch('Unit 14: Poem — Tears of the Earth', f, g, [{ title: 'Tears of the Earth — Abdullah Al-Mamun', text: "Once the river was clear and bright,\nNow hides its tears from sunny daylight.\nThe sky seems dim, the soil has sore,\nThe trees can't dance just like before.\nThe birds aren't seen near, the flowers get fade,\nIn smoky air with heavy dark shade.\nThe ocean cries loud because of pain,\nWith a lot of waste instead of rain.\nBut a small effort can make it right,\nThat can give us a beautiful sight.\nLet's love our earth, both land and sea,\nAnd make it safe for you and me." }]));
  }

  // ---------- Unit 15: Environment Pollution ----------
  {
    const ING = [['pollute', 'polluting'], ['throw', 'throwing'], ['make', 'making'], ['destroy', 'destroying'], ['read', 'reading'], ['draw', 'drawing'], ['play', 'playing'], ['run', 'running'], ['write', 'writing'], ['swim', 'swimming'], ['sit', 'sitting'], ['dance', 'dancing']];
    const g = [];
    ING.forEach(([v, i]) => g.push(mcq(`What is the -ing form of “${v}”?`, i, uniq([v + 'ing', v.replace(/e$/, '') + 'ing', v + v.slice(-1) + 'ing', v + 's']).filter((x) => x !== i).slice(0, 3))));
    g.push(...fillQs([
      ['Black smoke of vehicles is ___ the air. (pollute)', 'polluting', ['pollute', 'polluted']],
      ['Some people are ___ trash on the ground. (throw)', 'throwing', ['throw', 'threw']],
      ['Careless bus drivers are ___ loud noises. (make)', 'making', ['make', 'makeing']],
      ['We are ___ our environment day by day. (destroy)', 'destroying', ['destroy', 'destroyed']],
      ['I ___ reading a book.', 'am', ['is', 'are']],
      ['She ___ drawing a picture.', 'is', ['am', 'are']],
      ['They ___ playing outside.', 'are', ['is', 'am']],
      ['We ___ polluting our environment.', 'are', ['is', 'am']],
      ['He ___ watering the plants now.', 'is', ['are', 'am']],
    ]));
    [['loud horns of buses', 'sound pollution'], ['black smoke from vehicles', 'air pollution'], ['trash thrown into the river', 'water pollution'], ['dirty water from drains in the river', 'water pollution'], ['burning plastic', 'air pollution'], ['very loud microphones', 'sound pollution']].forEach(([c, p]) => g.push(mcq(`What kind of pollution is caused by ${c}?`, p, ['air pollution', 'water pollution', 'sound pollution'].filter((x) => x !== p))));
    const f = [
      mcq('Who are Nusair and Samin?', 'two friends', ['two brothers', 'two teachers', 'two drivers']),
      mcq('Which school do they go to?', 'Armanitola Government Primary School', ['Azimia Government Primary School', 'Kazipara Government Primary School', 'Mirpur Government Primary School']),
      mcq('Where is their school?', 'in old Dhaka', ['in Chandpur', 'in Rangpur', 'in Gazipur']),
      mcq('Which river do they walk along?', 'the Buriganga', ['the Padma', 'the Meghna', 'the Jamuna']),
      mcq('What do people throw into the river?', 'trash and waste', ['flowers', 'fish food', 'clean water']),
      mcq('How does the river water look?', 'black, and it smells bad', ['clear and blue', 'green and fresh', 'white']),
      mcq('Polluted water is not safe for —', 'fish, plants and people', ['only fish', 'only cars', 'nobody at all']),
      mcq('What comes out of cars and buses?', 'black smoke', ['white flowers', 'clean water', 'fresh air']),
      mcq('What can breathing polluted air do?', 'make people sick', ['make people strong', 'make people tall', 'nothing']),
      mcq('Why do Nusair and Samin cover their ears?', 'because the vehicles honk loudly', ['because it is cold', 'because of music', 'because of rain']),
      mcq('What helps us stay healthy?', 'clean air and water', ['loud noise', 'smoke', 'dirty water']),
      mcq('What promise do Nusair and Samin make?', 'to keep their environment clean and peaceful', ['to buy a car', 'to stop going to school', 'to throw trash in the river']),
      mcq('The present continuous tense talks about actions that are —', 'happening now', ['finished long ago', 'going to happen next year', 'never happening']),
      mcq('Present continuous structure: Subject + am/is/are + ___', 'verb + ing', ['past form', 'past participle', 'base form + s']),
      tf('Loud horns cause sound pollution.', true),
      tf('People should throw waste in the water.', false),
      tf('Breathing polluted air can make us sick.', true),
      tf('Car and bus horns cause air pollution.', false),
      tf('People are responsible for environment pollution.', true),
      short('How does water pollution happen?', 'People throw trash and waste into the river and dirty water from drains flows into it.', ['trash/waste', 'river/water/drain']),
      short('What causes air pollution in the text?', 'Black smoke from cars and buses.', ['smoke']),
      short('Why do they feel uneasy on the road?', 'Because of the loud horns of the vehicles (sound pollution).', ['horn/loud/sound']),
      broad('Write a short composition on environment pollution.', 'Environment pollution means making our air, water and land dirty. Smoke from vehicles pollutes the air. Trash in rivers pollutes the water. Loud horns cause sound pollution. Pollution makes people sick. We should keep our environment clean.', ['air', 'water', 'sound/noise', 'clean']),
      broad('How can you keep our environment safe?', 'I will not throw trash in rivers or on roads. I will plant trees, use dustbins, not burn plastic and ask drivers not to honk loudly.', ['trash/dustbin/waste', 'trees/clean']),
    ];
    C.push(ch('Unit 15: Environment Pollution', f, g, [{ title: 'Nusair and Samin', text: 'Nusair and Samin are two friends. They go to Armanitola Government Primary School located in old Dhaka. Every morning, they walk to school along the river Buriganga.\nOn their way, they see people throwing trash and waste into the river. Dirty water from drains also flows into it. The river water looks black and smells bad. They know this water is polluted. It is not safe for the fish, the plants or for people.\nAs they walk, many cars and buses pass by. They see black smoke coming from the vehicles. This smoke pollutes the air. Breathing this polluted air can make people sick. The vehicles also honk their horns very loudly. It hurts their ears. They feel uneasy for this sound pollution.\nNusair and Samin know that the world around us is very important. Clean air and water help us stay healthy. They make a promise to each other. They will do their best to keep their environment clean and peaceful for everyone.' }]));
  }

  // ---------- Unit 16: Talking with a Nepalese Boy ----------
  {
    const g = [];
    const ADJ = [['Nepal is a beautiful country.', 'beautiful'], ['Kathmandu is a big city.', 'big'], ['There are many high mountains in Nepal.', 'high'], ['Nepal has old temples.', 'old'], ['Dashain is a famous festival.', 'famous'], ['The river was clear.', 'clear'], ['She has a red pen.', 'red'], ['It is a large temple.', 'large']];
    ADJ.forEach(([s, a]) => g.push(mcq(`Which word is an adjective? “${s}”`, a, s.replace('.', '').split(' ').filter((w) => w !== a && w.length > 2 && !['There', 'The'].includes(w)).slice(0, 3))));
    const YN = ['Is Nepal a small country?', 'Do you love travelling?', 'Are you visiting Nepal?', 'Is Mount Everest the highest mountain?', 'Can you swim?'];
    const WH = ['Where are you from?', 'What did your teacher say?', 'When is your birthday?', 'Who do you play with?', 'How old are you?', 'Why do you like football?', 'Which food do you like?'];
    YN.forEach((q) => g.push(mcq(`“${q}” — what type of question is it?`, 'Yes/No question', ['Wh-question'], { keepOrder: true })));
    WH.forEach((q) => g.push(mcq(`“${q}” — what type of question is it?`, 'Wh-question', ['Yes/No question'], { keepOrder: true })));
    [['Razib comes from Dhaka.', 'Where does Razib come from?'], ['I arrive at school at 9 a.m.', 'When do you arrive at school?'], ['I like eating khichuri.', 'What do you like eating?'], ['Yes, Kathmandu is the capital of Nepal.', 'Is Kathmandu the capital of Nepal?'], ['Yes, I love mountains.', 'Do you love mountains?'], ['My mother tells me to bring water.', 'Who tells you to bring water?']].forEach(([r, q], i, a) => g.push(mcq(`Response: “${r}” Which is the right question?`, q, others(q, a.map((x) => x[1])))));
    g.push(...[['to climb', 'to go up'], ['visit', 'to go to see someone or something'], ['tourist', 'a person who visits a place'], ['festival', 'a day of celebration']].map(([w, m]) => mcq(`What is the meaning of “${w}”?`, m, ['to go below', 'to live in a place', 'a person who stays at home', 'a day of sadness'].slice(0, 3))));
    const f = [
      mcq('Which country did Zarin visit?', 'Nepal', ['India', 'Bhutan', 'China']),
      mcq('Who did Zarin go with?', 'her parents', ['her friends', 'her teacher', 'her cousins']),
      mcq('Where did Zarin meet Biraj?', 'at the airport', ['at a temple', 'at school', 'at a lake']),
      mcq('What is Biraj\'s full name?', 'Biraj Thapa', ['Biraj Barua', 'Biraj Ahmed', 'Biraj Saha']),
      mcq('Who told Zarin about Nepal?', 'her English teacher', ['her father', 'Biraj', 'a tourist']),
      mcq('How many mountains are there in Nepal, said the teacher?', '1310', ['131', '13', '310']),
      mcq('What is the highest mountain in the world?', 'Mount Everest', ['Mount Annapurna', 'Mount Manaslu', 'Mount Daulagiri']),
      mcq('What is the capital of Nepal?', 'Kathmandu', ['Pokhara', 'Chitwan', 'Dhaka']),
      mcq('What can you see in Kathmandu?', 'many old and large temples', ['a long sea beach', 'the Sundarbans', 'a jute factory']),
      mcq('What is Biraj\'s favourite festival?', 'Dashain', ['Eid', 'Durga Puja', 'Pohela Boishakh']),
      mcq('How long does Dashain last?', '15 days', ['3 days', '7 days', '30 days']),
      mcq('What do people do during Dashain?', 'sing, dance, eat, fly kites and put on tika', ['only sleep', 'go to school', 'plant trees']),
      mcq('Why do many foreign tourists visit Nepal?', 'to see and climb Mount Everest', ['to see the sea', 'to buy jute', 'to see the Sundarbans']),
      mcq('An adjective is a ___ word.', 'describing', ['naming', 'doing', 'joining']),
      mcq('A Wh-question usually starts with —', 'what, where, when, why, who, which or how', ['is, are or do', 'yes or no', 'a or an']),
      tf('Zarin lives in Nepal.', false),
      tf('Mount Everest is the highest mountain in the world.', true),
      tf('Dashain lasts for 15 days.', true),
      tf('We answer a Wh-question with only “Yes” or “No”.', false),
      tf('“Beautiful” is an adjective.', true),
      short('Where did Zarin go with her parents?', 'Zarin went to Nepal with her parents.', ['nepal']),
      short('What is the highest mountain in the world?', 'Mount Everest.', ['everest']),
      short('What is the most popular festival in Nepal?', 'Dashain.', ['dashain']),
      broad('If you had a chance to visit Nepal, what would you love to do?', 'I would love to see Mount Everest, ride a boat on Phewa Lake, visit the old temples in Kathmandu and enjoy the Dashain festival.', ['everest/mountain', 'temple/lake/festival/dashain']),
      broad('Write five sentences about Nepal using adjectives.', 'Nepal is a beautiful country. It has high mountains. Kathmandu is a big city. It has old and colourful temples. Dashain is a famous festival.', ['beautiful/high/big/old/famous/colourful', 'nepal']),
    ];
    C.push(ch('Unit 16: Talking with a Nepalese Boy', f, g, [{ title: 'Zarin and Biraj', text: "Biraj: Hello, I'm Biraj. What's your name?\nZarin: My name is Zarin. Are you visiting Nepal?\nBiraj: No, I live in Nepal. Where're you from?\nZarin: I'm from Bangladesh. I came to know about Nepal from my English teacher.\nBiraj: Really! What did your teacher say?\nZarin: He said that Nepal is a beautiful country. There are 1310 mountains in Nepal.\nBiraj: Yes. Besides, Nepal has the highest mountain in the world. It's Mount Everest. A lot of foreign tourists visit Nepal each year to see it.\nZarin: I also learnt about Kathmandu. It's the capital of Nepal, isn't it?\nBiraj: Yes. You can see many old and large temples in Kathmandu. I visit them during different festivals.\nZarin: What's your favourite festival?\nBiraj: It's called Dashain. It lasts for 15 days. We sing, dance and eat a lot. We also fly kites, put on tika on our foreheads. We visit family and friends." }]));
  }

  // ---------- Unit 17: The Land of Mountains ----------
  {
    const g = [];
    const PU = [['my name is masud', 'My name is Masud.'], ['i want to buy apple orange and banana', 'I want to buy apple, orange and banana.'], ['shanta do you like coconuts', 'Shanta, do you like coconuts?'], ['i am from sylhet', 'I am from Sylhet.'], ['i like green red and blue dresses', 'I like green, red and blue dresses.'], ['where are you coming from', 'Where are you coming from?'], ['yes she is a wonderful teacher', 'Yes, she is a wonderful teacher.']];
    PU.forEach(([w, r]) => {
      const bad = [w.charAt(0).toUpperCase() + w.slice(1) + '.', r.replace(/[?.]$/, r.endsWith('?') ? '.' : '?'), r.replace(/,/g, '').toLowerCase()].filter((x) => x !== r);
      g.push(mcq(`Which is written correctly? (${w})`, r, bad));
    });
    [['Where do you live', '?'], ['My name is Udoy', '.'], ['Do you like it', '?'], ['I am from Jashore', '.'], ['Is Nepal a beautiful country', '?'], ['Nepal has lovely lakes', '.']].forEach(([s, p]) => g.push(mcq(`Which mark goes at the end? “${s} __”`, p, ['.', '?', ','].filter((x) => x !== p))));
    [['Things to see: mountains', 'Mount Everest, Mount Daulagiri'], ['Things to see: lakes', 'Phewa Lake in Pokhara'], ['Things to see: forest', 'Chitwan National Park'], ['Things to see: temples', 'old temples in Kathmandu']].forEach(([k, v], i, a) => g.push(mcq(`${k} — which information is right?`, v, others(v, a.map((x) => x[1])))));
    [['Ahsan Manzil', 'Dhaka'], ["Cox's Bazar", 'the longest sea beach'], ['The Sundarbans', 'the Royal Bengal Tiger']].forEach(([p, v]) => g.push(mcq(`Which goes with “${p}”?`, v, ['Dhaka', 'the longest sea beach', 'the Royal Bengal Tiger'].filter((x) => x !== v))));
    g.push(mcq('Who lived in Ahsan Manzil?', 'Nawab Sir Salimullah', ['Sir Edmund Hillary', 'Tenzing Norgay', 'Biraj Thapa']));
    ['Nepal', 'Kathmandu', 'Pokhara', 'Everest', 'Udoy', 'Jashore'].forEach((w) => g.push(mcq('Which word must start with a capital letter?', w, ['mountain', 'lake', 'temple'])));
    const f = [
      mcq('Nepal is called the land of —', 'mountains', ['rivers', 'deserts', 'islands']),
      mcq('Which is NOT a mountain of Nepal named in the text?', 'Mount Fuji', ['Mount Everest', 'Mount Annapurna', 'Mount Manaslu']),
      mcq('Who first reached the top of Everest?', 'Sir Edmund Hillary and Tenzing Norgay', ['Biraj Thapa and Zarin', 'Nawab Salimullah', 'Rahat and Ripa']),
      mcq('In which year did they first reach the summit of Everest?', '1953', ['1971', '1910', '2026']),
      mcq('Which is one of the most famous lakes in Nepal?', 'Phewa Lake', ['Kaptai Lake', 'Dal Lake', 'Chitwan Lake']),
      mcq('Where is Phewa Lake?', 'in Pokhara', ['in Kathmandu', 'in Chitwan', 'in Dhaka']),
      mcq('What can you do on Phewa Lake?', 'ride on boats', ['climb mountains', 'see tigers', 'visit temples']),
      mcq('What makes Phewa Lake attractive?', 'the reflection of the mountains in the clear water', ['its black water', 'loud horns', 'jute factories']),
      mcq('What animals can you see in Chitwan National Park?', 'elephants, rhinos and tigers', ['lions and giraffes', 'kangaroos', 'penguins']),
      mcq('What can you find in Kathmandu?', 'old buildings, palaces and temples', ['a sea beach', 'a desert', 'tea gardens only']),
      mcq('What do Nepalese like to do in festivals?', 'dance and enjoy music', ['stay silent', 'sleep all day', 'study']),
      mcq('A sentence always starts with a —', 'capital letter', ['small letter', 'comma', 'number']),
      mcq('We use a comma when we write —', 'a list of different items', ['the end of a statement', 'a question', 'a name']),
      mcq('We use a question mark at the end of a —', 'question', ['statement', 'name', 'list']),
      tf('Mount Everest is the highest mountain in the world.', true),
      tf('Phewa Lake is in Kathmandu.', false),
      tf('There are tigers in Chitwan National Park.', true),
      tf('Names of persons and places start with a small letter.', false),
      tf('We use a full stop to end a statement.', true),
      short('What animals can be seen in Chitwan National Park?', 'Elephants, rhinos and tigers.', ['elephant', 'rhino', 'tiger']),
      short('Why is Phewa Lake attractive to tourists?', 'You can ride boats and see the mountains reflected in its clear water.', ['boat/reflection/mountain']),
      short('Who first reached the summit of Everest?', 'Sir Edmund Hillary and Tenzing Norgay.', ['hillary', 'tenzing']),
      broad('Why should one go to visit Nepal?', 'Nepal is a land of beauty. It has high mountains like Mount Everest, lovely lakes like Phewa Lake, green forests with animals, and old colourful temples in Kathmandu.', ['mountain/everest', 'lake/forest/temple']),
      broad('Write a short composition on your favourite tourist spot in Bangladesh.', "My favourite tourist spot is Cox's Bazar. It has the longest sea beach in the world. People enjoy the waves and the sunset there. I want to visit it again with my family.", ['beach/sea/forest/sundarbans/cox', 'visit/enjoy']),
    ];
    C.push(ch('Unit 17: The Land of Mountains', f, g, [{ title: 'Nepal, the land of mountains', text: 'Nepal is a land of beauty. It is a country of mountains, hills, lakes, forests, and temples. It is famous for its high mountains such as Mount Everest, Mount Annapurna, Mount Manaslu, Mount Daulagiri etc. Mount Everest is the highest mountain in the world. Sir Edmund Hillary and Tenzing Norgay were the first to successfully reach the summit of Everest in 1953.\nBesides mountains, Nepal has lovely lakes. One of the most famous lakes is Phewa Lake in Pokhara. You can ride on boats on the lake. The reflection of the mountains in the clear water will make you happy.\nNepal also has green forests filled with trees, animals and colorful birds. In Chitwan National Park, you can see elephants, rhinos and even tigers.\nIn the capital city, Kathmandu, there are many old buildings, palaces and temples. They are very colourful. Nepalese like to dance and enjoy music in most of their festivals. Nepal is truly a wonderful country.' }]));
  }

  // ---------- Unit 18: Caring for Others ----------
  {
    const g = [];
    g.push(...meanQs([['woods', 'a large area covered with trees'], ['spring', 'a place where water flows out from the ground'], ['sparkling', 'shining brightly with flashes of light'], ['gem', 'precious stones'], ['kindness', 'caring for others'], ['quench', 'to fulfil thirst']]));
    g.push(...fillQs([
      ['The boy ___ helping his mother. (help)', 'was', ['were', 'is']],
      ['Lily and her father ___ reading a book at 9 o\'clock.', 'were', ['was', 'is']],
      ['The boy was ___ to his mother. (talk)', 'talking', ['talk', 'talked']],
      ['She was ___ at the library. (study)', 'studying', ['study', 'studied']],
      ['They ___ having breakfast together.', 'were', ['was', 'is']],
      ['It ___ raining all day.', 'was', ['were', 'are']],
      ['The old woman was ___ for cold water. (beg)', 'begging', ['beging', 'begged']],
      ['She was ___ very fast. (walk)', 'walking', ['walk', 'walked']],
    ]));
    [['should for something we do them', 'We should do something for them.'], ['poor saw I people some', 'I saw some poor people.'], ['difference a can kindness make', 'Kindness can make a difference.'], ['can do what we', 'What can we do?']].forEach(([j, r], i, a) => g.push(mcq(`Rearrange: “${j}”`, r, others(r, a.map((x) => x[1])).slice(0, 2).concat([j.charAt(0).toUpperCase() + j.slice(1) + '.']))));
    ['She was walking very fast.', 'The old woman was begging for water.', 'They were playing football.', 'It was raining all day.'].forEach((s) => g.push(mcq('Which sentence is in the past continuous tense?', s, ['She walks very fast.', 'They have played football.', 'It rains every day.'])));
    const f = [
      mcq('Who are talking in the dialogue?', 'Abid and Neelima', ['Rubel and Rajib', 'Zarin and Biraj', 'Mitu and Jerin']),
      mcq('Why is Abid feeling sad?', 'He saw some people in need living on the streets.', ['He lost his ball.', 'He failed an exam.', 'He is sick.']),
      mcq('What do the people in need have a shortage of?', 'food and clothes', ['toys and games', 'books and pens', 'cars and phones']),
      mcq('What does Neelima suggest first?', 'collecting clothes and food for them', ['going home', 'buying toys', 'playing football']),
      mcq('Who else can help, according to Abid?', 'friends and relatives', ['only teachers', 'nobody', 'tourists']),
      mcq('Why will they make posters?', 'to encourage others to help', ['to sell them', 'to decorate their room', 'for an exam']),
      mcq('Where did the little girl live?', 'with her mother in a little house in the woods', ['in a big city', 'in a palace', 'near the sea']),
      mcq('Why did the little girl go to the spring?', 'to bring water for her sick mother', ['to swim', 'to catch fish', 'to play']),
      mcq('What did the girl take with her?', 'a glass and a jar', ['a bucket and rope', 'a bag of rice', 'a lamp']),
      mcq('Who did the little girl help first?', 'a thirsty dog', ['an old woman', 'her mother', 'a boy']),
      mcq('What happened to the jar after she helped the dog?', 'It became a silver jar with more water.', ['It broke.', 'It became empty.', 'It became a gold jar.']),
      mcq('Who did she meet next?', 'an old woman begging for cold water', ['a tiger', 'her teacher', 'a tourist']),
      mcq('What happened to the jar after she helped the old woman?', 'It turned into a gold jar with sparkling water.', ['It became a silver jar.', 'It broke into pieces.', 'It became a diamond jar.']),
      mcq('Why did the girl not drink the water herself?', 'Her mother would need the rest of the water.', ['She was not thirsty.', 'The water was dirty.', 'She did not like water.']),
      mcq('How did the jar look at the end of the story?', 'a diamond jar full of shining gems', ['a broken clay jar', 'an empty glass', 'a silver jar']),
      mcq('What does the story teach us?', 'to be kind to helpless people', ['to keep everything for ourselves', 'to be afraid of dogs', 'never to help others']),
      mcq('We use the past continuous to talk about actions happening —', 'at a specific time in the past', ['now', 'every day', 'in the future']),
      tf('The mother was very ill and thirsty.', true),
      tf('The girl drank all the water on the way.', false),
      tf('The jar turned into a diamond jar at the end.', true),
      tf('Abid and Neelima want to help people in need.', true),
      tf('“Was walking” is in the present continuous tense.', false),
      short('Why did the little girl go to the spring?', 'To bring water for her sick mother.', ['water', 'mother']),
      short('Who did the little girl help first?', 'A thirsty dog.', ['dog']),
      short('What do people in need lack, according to Neelima?', 'Food and clothes.', ['food', 'clothes']),
      broad('What happened to the jar after the girl helped the dog and the old woman?', 'After she gave water to the thirsty dog, the jar became a silver jar with more water. After she gave water to the old woman, it turned into a gold jar with sparkling water. At home it became a diamond jar full of shining gems.', ['silver', 'gold', 'diamond']),
      broad('How can we help people in need? Write a few sentences.', 'We can collect food and clothes for them, ask friends and relatives to help, make posters to encourage others and talk kindly to them so they feel cared for.', ['food/clothes', 'help/kind/care']),
    ];
    C.push(ch('Unit 18: Caring for Others', f, g, [{ title: 'The little girl and the jar', text: 'Once upon a time, there was a little girl. She lived with her mother in a little house in the woods. One day, the mother grew very ill. “I must drink clean and cold water,” the mother cried. It was a dark night and there was no one near to ask for water. So, the little girl took a glass and a jar. Then, she went to a spring to bring water for her sick mother. She filled her jar at the spring and started coming back home.\nAll of a sudden, she felt a warm touch on her hand. It was a dog. It was dying of thirst. She gave water to the thirsty dog to drink. At that time, the jar was changed to a silver jar with more water in it than before.\nSuddenly, she met an old woman. She was begging for cold water. The girl\'s mother once told her to be kind to the helpless people. So, she gave water to the old woman. The jar was turned into a gold jar with sparkling water.\nShe was tired and she became very weak. She needed water, but she did not drink. Her mother would need the rest of the water. The girl reached home and gave the water to her mother. Her mother drank water and quenched her thirst. Then, the gold jar was turned into a diamond jar full of shining gems. It reminds the little children how a little girl showed kindness to help others.' }]));
  }

  S.c4en.chapters = [S.c4en.chapters[0], ...C];
})();
