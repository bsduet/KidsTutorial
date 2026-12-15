// Class 1 question banks (Borno). Chapter 1 of each subject.
// Format: ['tf', question, true|false] · ['mcq', question, correct, wrong1, wrong2, wrong3]
//         ['short'|'broad', question, model answer, 'keyword/alternative', ...]
window.SUBJECTS = window.SUBJECTS || {};
(function () {
  const S = window.SUBJECTS;
  const BN = '০১২৩৪৫৬৭৮৯';
  const bn = (n) => String(n).replace(/[0-9]/g, (d) => BN[d]);
  const pick = (arr, not, n) => { const out = []; const pool = arr.filter((x) => !not.includes(x)); while (out.length < n && pool.length) out.push(pool.splice((out.length * 7 + 3) % pool.length, 1)[0]); return out; };

  const Q = (o) => o; // object-form question
  const rot = (arr, i, n) => { const out = []; for (let k = 1; out.length < n; k++) { const x = arr[(i + k * 3) % arr.length]; if (!out.includes(x) && x !== arr[i]) out.push(x); } return out; };

  /* ---------- Bangla: আমার বাংলা বই, পাঠ ১–১৬ (আমার পরিচয় থেকে স্বরবর্ণ) ---------- */
  const V = [['অ', 'অশোক', '🌺'], ['আ', 'আম', '🥭'], ['ই', 'ইট', '🧱'], ['ঈ', 'ঈগল', '🦅'], ['উ', 'উট', '🐫'], ['ঊ', 'ঊর্মি', '🌊'], ['ঋ', 'ঋতু', '🌸'], ['এ', 'একতারা', '🪕'], ['ঐ', 'ঐরাবত', '🐘'], ['ও', 'ওলকপি', '🥬'], ['ঔ', 'ঔষধ', '💊']];
  const L = V.map((v) => v[0]);
  const bq = [];
  V.forEach(([l, w, e], i) => {
    bq.push(Q({ type: 'mcq', q: `ছবিটি হলো “${w}”। “${w}” কোন বর্ণ দিয়ে শুরু?`, emoji: e, ans: l, opts: [l, ...rot(L, i, 3)] }));
    bq.push(Q({ type: 'mcq', q: `“${l}” দিয়ে কোন ছবির নাম শুরু? ছবিতে চাপ দাও।`, ans: e + ' ' + w, opts: [e + ' ' + w, ...rot(V, i, 3).map((x) => x[2] + ' ' + x[1])] }));
    bq.push(Q({ type: 'mcq', q: 'শোনো, তারপর যে বর্ণটি বলা হলো সেটিতে চাপ দাও।', say: `শোনো। ${l}। ${l} যেমন ${w}। কোনটি ${l}?`, noSayOpts: true, ans: l, opts: [l, ...rot(L, i, 3)] }));
  });
  [1, 3, 5, 7, 9].forEach((i) => bq.push(Q({ type: 'mcq', q: `ফাঁকা ঘরে কোন বর্ণ বসবে?  ${L[i - 1]}  ___  ${L[i + 1]}`, say: `${L[i - 1]}, তারপর কী, তারপর ${L[i + 1]}। ফাঁকা ঘরে কোন বর্ণ বসবে?`, noSayOpts: true, ans: L[i], opts: [L[i], ...L.filter((x) => x !== L[i] && x !== L[i - 1] && x !== L[i + 1]).slice(i % 4, i % 4 + 3)] })));
  // বইয়ের বাক্য থেকে (পাঠ ১০–১৫)
  bq.push(['mcq', 'অশোক একটি কিসের নাম?', 'ফুলের', 'ফলের', 'পাখির', 'পশুর']);
  bq.push(['mcq', 'আম একটি কিসের নাম?', 'ফলের', 'ফুলের', 'পাখির', 'নদীর']);
  bq.push(['mcq', 'ইট দিয়ে আমরা কী বানাই?', 'ঘর', 'জামা', 'খাবার', 'বই']);
  bq.push(['mcq', 'উর্মি মানে কী?', 'ঢেউ', 'হাতি', 'ফুল', 'পাখি']);
  bq.push(['mcq', 'ঐরাবত মানে কী?', 'হাতি', 'ঘোড়া', 'উট', 'বাঘ']);
  bq.push(['mcq', 'বাংলাদেশে কয়টি ঋতু?', 'ছয়টি', 'চারটি', 'দুইটি', 'দশটি']);
  bq.push(['mcq', 'কারা একতারা বাজায়?', 'বাউলেরা', 'ডাক্তাররা', 'পাখিরা', 'কৃষকেরা']);
  bq.push(['tf', 'উট একটা পশুর নাম।', true]);
  bq.push(['tf', 'ঈগল পাখি অনেক ছোট।', false]);
  bq.push(['tf', 'অসুখ হলে ঔষধ খেতে হয়।', true]);
  bq.push(['mcq', 'বাংলা বর্ণমালায় স্বরবর্ণ কয়টি?', '১১টি', '৩৯টি', '১০টি', '৫টি']);
  bq.push(['tf', '“ক” একটি স্বরবর্ণ।', false]);
  // পাঠ ৬: আমরা কী কী করি
  bq.push(['mcq', 'সকালে ঘুম থেকে উঠে আমরা কী করি?', 'দাঁত মাজি', 'ঘুমাতে যাই', 'রাতের খাবার খাই', 'বাতি নেভাই']);
  bq.push(['mcq', 'খাবার খাওয়ার আগে আমরা কী করি?', 'হাত ধুই', 'খেলতে যাই', 'ঘুমাই', 'জুতা পরি']);
  bq.push(['tf', 'খেলা শেষে আমরা খেলনা গুছিয়ে রাখি।', true]);
  // পাঠ ৮: ছড়া
  bq.push(['mcq', '“আতা গাছে ___ পাখি” ফাঁকা ঘরে কী বসবে?', 'তোতা', 'দোয়েল', 'কাক', 'চড়ুই']);
  bq.push(['mcq', '“ডালিম গাছে ___” ফাঁকা ঘরে কী বসবে?', 'মউ', 'বউ', 'পাখি', 'ফুল']);
  bq.push(['mcq', 'টগর একটি কী?', 'ফুল', 'ফল', 'পাখি', 'মাছ']);
  bq.push(['tf', 'দোয়েল একটি পাখি।', true]);
  // পাঠ ৯: বাঘ ও রাখাল
  bq.push(['mcq', 'রাখাল মাঠে কী চরাত?', 'গরু', 'হাঁস', 'মুরগি', 'মাছ']);
  bq.push(['mcq', 'গরু চরানোর সময় রাখাল কী বাজাত?', 'বাঁশি', 'ঢোল', 'একতারা', 'ঘণ্টা']);
  bq.push(['mcq', 'রাখাল মজা করে কী বলে চিৎকার করত?', 'বাঘ এসেছে', 'আগুন লেগেছে', 'বৃষ্টি এসেছে', 'ভাত খাব']);
  bq.push(['tf', 'বার বার বোকা বানানোয় গ্রামবাসীরা রাগ করল।', true]);
  bq.push(['tf', 'একদিন সত্যি বাঘ এলে গ্রামবাসীরা দৌড়ে এল।', false]);
  // মুখে বলি (ভয়েস)
  bq.push(['short', 'তুমি কোন শ্রেণিতে পড়ো?', 'আমি প্রথম শ্রেণিতে পড়ি।', 'প্রথম/১/এক/ওয়ান/one/first']);
  ['অ', 'আ', 'ই', 'উ', 'এ'].forEach((l) => bq.push(Q({ type: 'short', q: `“${l}” দিয়ে শুরু হয় এমন একটি শব্দ বলো।`, model: `যেমন: ${V.find((v) => v[0] === l)[1]}`, start: l, keys: [] })));
  bq.push(['short', '“আতা গাছে তোতা পাখি” ছড়াটি বলো।', 'আতা গাছে তোতা পাখি, ডালিম গাছে মউ। এত ডাকি তবু কথা কও না কেন বউ।', 'আতা', 'তোতা', 'ডালিম', 'বউ']);
  bq.push(['broad', 'বাঘ ও রাখাল গল্প থেকে আমরা কী শিখি?', 'মিথ্যা কথা বলা ঠিক না। মিথ্যা বললে বিপদের সময় কেউ বিশ্বাস করে না, সাহায্য করতে আসে না।', 'মিথ্যা', 'বিশ্বাস/সত্য/সাহায্য']);
  S.c1bn = { cls: 1, bn: 'বাংলা', en: 'Bangla', mark: 'অআ', color: '#15803D', soft: '#BBF7D0', lang: 'bn',
    chapters: [{ title: 'পাঠ ১–১৬: আমার পরিচয় থেকে স্বরবর্ণ', q: bq, reading: [
      { title: 'ছড়া (পাঠ ৮)', text: 'আতা গাছে তোতা পাখি\nডালিম গাছে মউ।\nএত ডাকি তবু কথা\nকও না কেন বউ।' },
      { title: 'বাঘ ও রাখাল (পাঠ ৯)', text: 'এক দেশে ছিল এক রাখাল। সে মাঠে গরু চরাত। গরু চরাত আর বাঁশি বাজাত। তবু তার সময় কাটত না। একদিন সে মজা করল। সে গাছের আড়ালে লুকাল। তারপর বলল, বাঘ এসেছে, বাঘ এসেছে। গ্রামবাসীরা দৌড়ে এল। তাদের বোকা বানিয়ে সে খুব মজা পেল। এ রকম সে অনেক দিন করল। গ্রামবাসীরা খুব রাগ করল। একদিন সত্যিই বাঘ এল। রাখাল চিৎকার করল, বাঘ, বাঘ, বাঘ! এবার আর কেউ এল না। বাঘ রাখালকে ধরে নিয়ে গেল।' },
      { title: 'স্বরবর্ণ (পাঠ ১০–১৬)', text: V.map(([l, w, e]) => `${l} — ${w} ${e}`).join('\n') }] }] };

  /* ---------- English: English for Today, Unit 1 Greetings and Farewells (+ Unit 2 alphabet) ---------- */
  const eu = [];
  const RE = (q, a, ...w) => eu.push(['mcq', q, a, ...w]);
  RE('Your teacher says, “Good morning, students.” What do you say?', 'Good morning, teacher.', 'Goodbye, teacher.', 'Good night, teacher.', 'Thank you, teacher.');
  RE('Your friend Raju says, “Good morning.” What do you say?', 'Good morning.', 'Good night.', 'Goodbye.', 'I am sorry.');
  RE('Someone asks, “How are you?” What do you say?', 'I am fine. Thank you.', 'Good morning.', 'My name is Borno.', 'Goodbye.');
  RE('Rita says, “I am fine. Thank you. And you?” What do you say?', 'I am fine too. Thanks.', 'Goodbye, Rita.', 'Good night.', 'Hello, teacher.');
  RE('Sheela says, “Hello, Raju.” What does Raju say?', 'Hello, Sheela.', 'Goodbye, Sheela.', 'Thank you, Sheela.', 'Sorry, Sheela.');
  RE('“Goodbye, students. It\'s time to go.” What do the students say?', 'Goodbye, teacher.', 'Good morning, teacher.', 'How are you?', 'Hello, teacher.');
  RE('What do we say when we meet someone in the morning?', 'Good morning.', 'Goodbye.', 'Good night.', 'Bye bye.');
  RE('What do we say when we leave?', 'Goodbye.', 'Good morning.', 'Hello.', 'How are you?');
  RE('Ranu says, “Bye, Robi.” What does Robi say?', 'Bye bye, Ranu.', 'Good morning, Ranu.', 'How are you, Ranu?', 'I am fine, Ranu.');
  RE('Fill in: “Good morning, teacher. How ___ you?”', 'are', 'is', 'am', 'do');
  RE('Fill in: “I am fine. Thank ___.”', 'you', 'me', 'he', 'teacher');
  RE('Fill in: “I am fine ___. Thanks.”', 'too', 'two', 'to', 'tea');
  RE('Fill in: “Hello, Shihab. How are ___?”', 'you', 'I', 'we', 'they');
  RE('Fill in: “Good ___, teacher.”', 'morning', 'apple', 'ball', 'cat');
  RE('Fill in: “Fine, ___.”', 'thanks', 'goodbye', 'morning', 'hello');
  RE('Which one is a greeting?', 'Hello!', 'Goodbye!', 'Sit down.', 'Fly away.');
  RE('Which one is a farewell (said when leaving)?', 'Goodbye!', 'Good morning!', 'Hello!', 'How are you?');
  eu.push(Q({ type: 'mcq', q: 'Listen, then tap what you hear.', say: 'Good morning, teacher.', noSayOpts: true, ans: 'Good morning, teacher.', opts: ['Good morning, teacher.', 'Goodbye, teacher.', 'Hello, teacher.', 'Thank you, teacher.'] }));
  eu.push(Q({ type: 'mcq', q: 'Listen, then tap what you hear.', say: 'How are you?', noSayOpts: true, ans: 'How are you?', opts: ['How are you?', 'Who are you?', 'I am fine.', 'Goodbye.'] }));
  eu.push(Q({ type: 'mcq', q: 'Listen, then tap what you hear.', say: 'I am fine. Thank you.', noSayOpts: true, ans: 'I am fine. Thank you.', opts: ['I am fine. Thank you.', 'I am fine too.', 'Good morning.', 'Goodbye, teacher.'] }));
  eu.push(Q({ type: 'mcq', q: 'Listen, then tap what you hear.', say: 'Goodbye, students. It is time to go.', noSayOpts: true, ans: 'Goodbye, students.', opts: ['Goodbye, students.', 'Good morning, students.', 'Hello, students.', 'Sit down, students.'] }));
  eu.push(Q({ type: 'mcq', q: 'The sun is up. It is morning. What do you say to your mother?', emoji: '🌅', ans: 'Good morning, Ma.', opts: ['Good morning, Ma.', 'Good night, Ma.', 'Goodbye, Ma.', 'Sorry, Ma.'] }));
  eu.push(Q({ type: 'mcq', q: 'You are going home from school. What do you say to your friend?', emoji: '👋', ans: 'Bye bye.', opts: ['Bye bye.', 'Good morning.', 'How are you?', 'Hello.'] }));
  // Lesson 6: Two Little Blackbirds
  RE('How many blackbirds are in the rhyme?', 'Two', 'One', 'Three', 'Four');
  RE('Where are the two little blackbirds sitting?', 'On a wall', 'On a tree', 'On a boat', 'On a house');
  RE('“One called Peter, one called ___.”', 'Paul', 'Raju', 'Tom', 'Rita');
  RE('“Fly away, Peter. Fly away, ___.”', 'Paul', 'Peter', 'Sara', 'Robi');
  RE('What colour are the blackbirds?', 'Black', 'Red', 'White', 'Green');
  eu.push(Q({ type: 'mcq', q: 'Which picture shows a bird?', ans: '🐦 bird', opts: ['🐦 bird', '🐱 cat', '🐟 fish', '🐄 cow'] }));
  // True / false
  [['We say “Good morning” in the morning.', true], ['We say “Goodbye” when we meet someone.', false], ['“I am fine. Thank you.” answers “How are you?”', true], ['We say “Hello” to greet a friend.', true], ['In the rhyme, the blackbirds sit on a boat.', false], ['In the rhyme, one blackbird is called Peter.', true], ['“Bye” and “Goodbye” mean the same.', true], ['We say “Good morning” when we go to bed at night.', false]].forEach(([q, a]) => eu.push(['tf', q, a]));
  // Speak (voice)
  eu.push(['short', 'Your teacher comes into the class. Say good morning to your teacher.', 'Good morning, teacher.', 'good morning', 'teacher/miss/sir']);
  eu.push(['short', 'Your friend asks, “How are you?” Answer.', 'I am fine. Thank you.', 'fine/good/well', 'thank/thanks']);
  eu.push(['short', 'Ask your friend how he or she is.', 'How are you?', 'how', 'are you']);
  eu.push(['short', 'Say goodbye to your teacher.', 'Goodbye, teacher.', 'goodbye/bye', 'teacher/miss/sir']);
  eu.push(['short', 'Say hello to your friend Sara.', 'Hello, Sara.', 'hello/hi', 'sara']);
  eu.push(['short', 'Say the first two lines of “Two Little Blackbirds”.', 'Two little blackbirds sitting on a wall.', 'two', 'blackbird', 'wall']);
  eu.push(['broad', 'Say the whole rhyme “Two Little Blackbirds”.', 'Two little blackbirds sitting on a wall. One called Peter, one called Paul. Fly away, Peter. Fly away, Paul. Goodbye, Peter. Goodbye, Paul.', 'blackbird', 'wall', 'peter', 'paul', 'fly away', 'goodbye']);
  eu.push(['broad', 'Say a short talk: greet your teacher, ask how he or she is, and answer.', 'Good morning, teacher. How are you? I am fine. Thank you.', 'good morning', 'how are you', 'fine', 'thank']);
  // Unit 2 words from the book
  [['ant', '🐜'], ['apple', '🍎'], ['bat', '🏏'], ['ball', '⚽'], ['cat', '🐱'], ['cow', '🐄'], ['dog', '🐶'], ['duck', '🦆'], ['egg', '🥚'], ['eagle', '🦅'], ['fish', '🐟'], ['frog', '🐸']].forEach(([w, e], i) => {
    if (i % 2 === 0) eu.push(Q({ type: 'mcq', q: `This is ${'aeiou'.includes(w[0]) ? 'an' : 'a'} ${w}. Which letter does “${w}” start with?`, emoji: e, ans: w[0].toUpperCase() + ' ' + w[0], opts: [w[0].toUpperCase() + ' ' + w[0], ...['A a', 'B b', 'C c', 'D d', 'E e', 'F f'].filter((x) => x[2] !== w[0]).slice(i % 3, i % 3 + 3)] }));
  });
  const EU1 = { title: 'Unit 1: Greetings and Farewells', q: eu, reading: [
      { title: 'Good morning (Lesson 1–2)', text: 'Good morning, good morning.\nHow are you? How are you?\nI am fine. Thank you.\nI am fine. Thank you.' },
      { title: 'How are you? (Lesson 3–4)', text: 'Hello, Rita. How are you?\nI am fine. Thank you. And you?\nI am fine too. Thanks.' },
      { title: 'Goodbye (Lesson 5)', text: 'Goodbye, students. It\'s time to go.\nGoodbye, teacher.\nBye, Ranu. Bye bye, Robi.' },
      { title: 'Two Little Blackbirds (Lesson 6)', text: 'Two little blackbirds\nSitting on a wall.\nOne called Peter,\nOne called Paul.\n\nFly away, Peter,\nFly away, Paul.\nGoodbye, Peter,\nGoodbye, Paul.' }] };

  /* ---------- English: Alphabet ---------- */
  const W = [['Apple', '🍎'], ['Ball', '⚽'], ['Cat', '🐱'], ['Dog', '🐶'], ['Egg', '🥚'], ['Fish', '🐟'], ['Goat', '🐐'], ['Hen', '🐔'], ['Ice cream', '🍦'], ['Juice', '🧃'], ['Kite', '🪁'], ['Lion', '🦁'], ['Mango', '🥭'], ['Nose', '👃'], ['Orange', '🍊'], ['Pen', '🖊️'], ['Queen', '👸'], ['Rabbit', '🐰'], ['Sun', '☀️'], ['Tiger', '🐯'], ['Umbrella', '☂️'], ['Van', '🚐'], ['Watch', '⌚'], ['Box', '📦'], ['Yo-yo', '🪀'], ['Zebra', '🦓']];
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const eq = [];
  W.forEach(([w, e], i) => {
    if (i === 23) return; // X: no picture word
    if (i % 2 === 0) eq.push(Q({ type: 'mcq', q: `This is a ${w.toLowerCase()}. Which letter does “${w}” start with?`, emoji: e, ans: A[i], opts: [A[i], ...rot(A, i, 3)] }));
    else eq.push(Q({ type: 'mcq', q: `Which picture starts with “${A[i]}”?`, ans: e + ' ' + w, opts: [e + ' ' + w, ...rot(W.filter((x, j) => j !== 23), i, 3).filter((x) => x[0] !== w).slice(0, 3).map((x) => x[1] + ' ' + x[0])] }));
  });
  [1, 4, 7, 10, 13, 16, 19, 22, 25].forEach((i) => eq.push(Q({ type: 'mcq', q: 'Listen, then tap the letter you hear.', say: `Listen. ${A[i]}. Which one is ${A[i]}?`, noSayOpts: true, ans: A[i], opts: [A[i], ...rot(A, i, 3)] })));
  [2, 5, 8, 11, 14, 17, 20, 23].forEach((i) => eq.push(Q({ type: 'mcq', q: `Which letter is missing?  ${A[i - 1]}  ___  ${A[i + 1]}`, say: `${A[i - 1]}, what comes next, then ${A[i + 1]}. Which letter is missing?`, noSayOpts: true, ans: A[i], opts: [A[i], ...rot(A, i + 4, 3)] })));
  [0, 6, 12, 18, 21].forEach((i) => eq.push(Q({ type: 'mcq', q: `Find the small letter of “${A[i]}”.`, ans: A[i].toLowerCase(), opts: [A[i].toLowerCase(), ...rot(A, i, 3).map((x) => x.toLowerCase())] })));
  [[2, true], [3, false], [11, true], [19, false], [12, true], [7, false]].forEach(([i, t]) => eq.push(Q({ type: 'tf', q: `This is a ${(t ? W[i][0] : W[(i + 4) % 26][0]).toLowerCase()}.`, emoji: W[i][1], ans: t })));
  eq.push(['mcq', 'How many letters are in the English alphabet?', '26', '24', '11', '39']);
  eq.push(Q({ type: 'short', q: 'Say a word that starts with B.', model: 'For example: Ball, Bat, Book, Boy.', keys: ['ball/bat/book/boy/bag/banana/bird/box/bus/bed/baby/bell'] }));
  eq.push(Q({ type: 'short', q: 'Say a word that starts with C.', model: 'For example: Cat, Cup, Car, Cow.', keys: ['cat/cup/car/cow/cake/cap/coat/cock'] }));
  eq.push(Q({ type: 'short', q: 'Look at the picture and say its name.', emoji: '🐶', model: 'Dog', keys: ['dog/puppy'] }));
  eq.push(Q({ type: 'short', q: 'Look at the picture and say its name.', emoji: '🍎', model: 'Apple', keys: ['apple'] }));
  S.c1en = { cls: 1, bn: 'English', en: 'ইংরেজি', mark: 'Aa', color: '#1D4ED8', soft: '#BFDBFE', lang: 'en',
    chapters: [EU1, { title: 'Unit 2: The Alphabet (A to Z)', q: eq, reading: [{ title: 'A to Z', text: W.map(([w, e], i) => `${A[i]} ${A[i].toLowerCase()} — ${i === 23 ? 'X-ray' : w} ${i === 23 ? '' : e}`).join('\n') }] }] };

  /* ---------- Math: প্রাথমিক গণিত অধ্যায় ১ — তুলনা করি ---------- */
  const tq = [];
  const PAIR = (q, a, b, ans, emoji) => tq.push(Q({ type: 'mcq', q, emoji, ans, opts: [a, b], keepOrder: true }));
  // কম-বেশি (গুনে দেখি)
  [['🍎', 3, 1], ['🥭', 2, 5], ['🍌', 4, 2], ['🐟', 1, 4], ['🌸', 5, 3], ['⚽', 2, 6]].forEach(([e, a, b], i) => {
    const A = e.repeat(a), B = e.repeat(b);
    if (i % 2 === 0) PAIR('কোন পাশে বেশি আছে? সেটিতে চাপ দাও।', A, B, a > b ? A : B);
    else PAIR('কোন পাশে কম আছে? সেটিতে চাপ দাও।', A, B, a < b ? A : B);
  });
  PAIR('একটি গ্লাসে পানি অল্প, অন্যটিতে অনেক। কোনটিতে পানি কম?', '🥛 অল্প পানি', '🥛 অনেক পানি', '🥛 অল্প পানি');
  PAIR('একটি বাটিতে অল্প ভাত, অন্যটিতে অনেক ভাত। কোনটিতে বেশি ভাত?', '🍚 অল্প ভাত', '🍚 অনেক ভাত', '🍚 অনেক ভাত');
  PAIR('তুলি ৩টি চকলেট পেল, রাফি ৫টি। কে বেশি পেল?', 'তুলি', 'রাফি', 'রাফি', '🍫🍫🍫  🍫🍫🍫🍫🍫');
  // ছোট-বড়
  [['🐘 হাতি', '🐜 পিঁপড়া', 'বড়'], ['⚽ ফুটবল', '🔴 মার্বেল', 'ছোট'], ['🚌 বাস', '🚗 গাড়ি', 'ছোট'], ['🍉 তরমুজ', '🍒 চেরি', 'বড়'], ['🐭 ইঁদুর', '🐄 গরু', 'বড়'], ['🏠 বাড়ি', '📦 বাক্স', 'ছোট']].forEach(([a, b, w]) => {
    const big = /হাতি|ফুটবল|বাস|তরমুজ|গরু|বাড়ি/.test(a) ? a : b; const small = big === a ? b : a;
    PAIR(`কোনটি ${w}?`, a, b, w === 'বড়' ? big : small);
  });
  // খাটো-লম্বা
  [['🌴 নারকেল গাছ', '🌱 চারা গাছ', 'লম্বা'], ['🦒 জিরাফ', '🦆 হাঁস', 'খাটো'], ['🪜 বড় মই', '🪜 ছোট মই', 'লম্বা'], ['✏️ নতুন পেন্সিল', '✏️ ক্ষয়ে যাওয়া পেন্সিল', 'খাটো'], ['📏 ছোট স্কেল', '📏 লম্বা স্কেল', 'লম্বা']].forEach(([a, b, w]) => {
    const tall = /নারকেল|জিরাফ|বড় মই|নতুন|লম্বা স্কেল/.test(a) ? a : b; const short = tall === a ? b : a;
    PAIR(`কোনটি ${w}?`, a, b, w === 'লম্বা' ? tall : short);
  });
  // কাছে-দূরে
  tq.push(Q({ type: 'mcq', q: 'ল্যাম্পপোস্ট থেকে কোনটি কাছে?', emoji: '🏮 🚲 · · · · · · 🚗', ans: '🚲 সাইকেল', opts: ['🚲 সাইকেল', '🚗 গাড়ি'], keepOrder: true }));
  tq.push(Q({ type: 'mcq', q: 'ল্যাম্পপোস্ট থেকে কোনটি দূরে?', emoji: '🏮 🚲 · · · · · · 🚗', ans: '🚗 গাড়ি', opts: ['🚲 সাইকেল', '🚗 গাড়ি'], keepOrder: true }));
  tq.push(Q({ type: 'mcq', q: 'বিড়াল থেকে কোনটি কাছে?', emoji: '🐱 🐭 · · · · · · 🐶', ans: '🐭 ইঁদুর', opts: ['🐭 ইঁদুর', '🐶 কুকুর'], keepOrder: true }));
  tq.push(Q({ type: 'mcq', q: 'বাড়ি থেকে কোনটি দূরে?', emoji: '🏠 🌳 · · · · · · ⛰️', ans: '⛰️ পাহাড়', opts: ['🌳 গাছ', '⛰️ পাহাড়'], keepOrder: true }));
  tq.push(['mcq', 'আকাশের চাঁদ আমাদের থেকে কাছে না দূরে?', 'দূরে', 'কাছে']);
  // হালকা-ভারী
  [['🪶 পালক', '🍈 কাঁঠাল', 'ভারী'], ['✏️ পেন্সিল', '📕 বই', 'হালকা'], ['🌻 ফুল', '🥭 আম', 'হালকা'], ['🍈 কাঁঠাল', '🍆 বেগুন', 'ভারী'], ['🎈 বেলুন', '🧱 ইট', 'ভারী'], ['🍃 পাতা', '🪨 পাথর', 'হালকা']].forEach(([a, b, w]) => {
    const heavy = /কাঁঠাল|বই|আম|ইট|পাথর/.test(a) ? a : b; const light = heavy === a ? b : a;
    PAIR(`কোনটি ${w}?`, a, b, w === 'ভারী' ? heavy : light);
  });
  // উল্টো শব্দ (জোড়া মনে রাখি)
  [['কম', 'বেশি'], ['ছোট', 'বড়'], ['খাটো', 'লম্বা'], ['কাছে', 'দূরে'], ['হালকা', 'ভারী']].forEach(([a, b], i) => {
    const all = ['কম', 'বেশি', 'ছোট', 'বড়', 'খাটো', 'লম্বা', 'কাছে', 'দূরে', 'হালকা', 'ভারী'];
    tq.push(['mcq', `“${a}” এর উল্টো কোনটি?`, b, ...all.filter((x) => x !== a && x !== b).slice(i, i + 3)]);
  });
  // সত্য/মিথ্যা
  [['হাতি পিঁপড়ার চেয়ে বড়।', true], ['পালক কাঁঠালের চেয়ে ভারী।', false], ['নারকেল গাছ চারা গাছের চেয়ে লম্বা।', true], ['🍎🍎 তে 🍎🍎🍎🍎 এর চেয়ে বেশি আপেল।', false], ['বই পেন্সিলের চেয়ে ভারী।', true], ['বাস গাড়ির চেয়ে ছোট।', false]].forEach(([q, a]) => tq.push(['tf', q, a]));
  tq.push(['tf', 'রিকশা থেকে বাস বড়।', true]);
  tq.push(['tf', 'বেলুন ইটের চেয়ে ভারী।', false]);
  // মুখে বলি (ভয়েস)
  tq.push(['short', '“বড়” এর উল্টো শব্দ বলো।', 'ছোট', 'ছোট']);
  tq.push(['short', '“লম্বা” এর উল্টো শব্দ বলো।', 'খাটো', 'খাটো/বেঁটে']);
  tq.push(['short', '“ভারী” এর উল্টো শব্দ বলো।', 'হালকা', 'হালকা']);
  tq.push(['short', 'তোমার ঘরের একটি ভারী জিনিসের নাম বলো।', 'যেমন: আলমারি, খাট, টেবিল।', 'আলমারি/খাট/টেবিল/চেয়ার/ফ্রিজ/টিভি/বিছানা/সোফা/কলসি/ইট/বালতি/তোষক']);
  tq.push(['short', 'তোমার ঘরের একটি হালকা জিনিসের নাম বলো।', 'যেমন: কাগজ, পালক, কলম।', 'কাগজ/পালক/কলম/পেন্সিল/বেলুন/রুমাল/পাতা/চামচ/ঝাড়ু/ফুল/খাতা']);
  tq.push(['broad', 'তুলনার শব্দগুলো জোড়ায় জোড়ায় বলো।', 'কম-বেশি, ছোট-বড়, খাটো-লম্বা, কাছে-দূরে, হালকা-ভারী।', 'কম', 'বেশি', 'ছোট', 'বড়', 'খাটো', 'লম্বা', 'কাছে', 'দূরে', 'হালকা', 'ভারী']);
  const MC1 = { title: 'অধ্যায় ১: তুলনা করি', q: tq, reading: [{ title: 'তুলনার শব্দ মনে রাখি', text: 'কম — বেশি\nছোট — বড়\nখাটো — লম্বা\nকাছে — দূরে\nহালকা — ভারী' }] };

  /* ---------- Math: ১ থেকে ১০ গণনা ---------- */
  const NW = ['শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ'];
  const FR = ['🍎', '🥭', '🍌', '⭐', '🐟', '🎈', '🌸', '🐥', '⚽', '🍊'];
  const mq = [];
  const four = (n) => { const o = [n]; for (const x of [n + 1, n - 1, n + 2, n - 2, n + 3, 5]) if (x >= 1 && x <= 10 && !o.includes(x)) o.push(x); return o.slice(0, 4).map(bn); };
  for (let n = 1; n <= 10; n++) mq.push(Q({ type: 'mcq', q: 'ছবিতে কয়টি আছে? আঙুল দিয়ে গুনে বলো।', emoji: FR[n - 1].repeat(n), ans: bn(n), opts: four(n) }));
  [3, 6, 8, 2, 9, 5].forEach((n) => mq.push(Q({ type: 'mcq', q: 'শোনো, তারপর সংখ্যাটিতে চাপ দাও।', say: `শোনো। ${NW[n]}। কোনটি ${NW[n]}?`, noSayOpts: true, ans: bn(n), opts: four(n) })));
  [4, 7, 1, 10, 6].forEach((n) => mq.push(['mcq', `“${NW[n]}” কোন সংখ্যা?`, ...four(n)]));
  [1, 3, 5, 6, 8].forEach((n) => mq.push(Q({ type: 'mcq', q: `ফাঁকা ঘরে কোন সংখ্যা বসবে?  ${bn(n)}  ___  ${bn(n + 2)}`, say: `${NW[n]}, তারপর কী, তারপর ${NW[n + 2]}?`, noSayOpts: true, ans: bn(n + 1), opts: four(n + 1) })));
  [[5, 3], [2, 6], [7, 4], [1, 3], [8, 9]].forEach(([a, b]) => mq.push(Q({ type: 'mcq', q: 'কোন দিকে বেশি আছে?', ans: (a > b ? '🍎'.repeat(a) : '🍎'.repeat(b)), opts: ['🍎'.repeat(a), '🍎'.repeat(b)], keepOrder: true, noSayOpts: true })));
  [[3, 7], [8, 5], [2, 9], [10, 4]].forEach(([a, b]) => mq.push(['mcq', `কোনটি বড়: ${bn(a)} না ${bn(b)}?`, bn(Math.max(a, b)), bn(Math.min(a, b))]));
  [[2, 1], [3, 2], [4, 1], [2, 2], [5, 3]].forEach(([a, b]) => mq.push(Q({ type: 'mcq', q: `${bn(a)}টি বল আর ${bn(b)}টি বল। মোট কয়টি বল?`, emoji: '⚽'.repeat(a) + ' + ' + '⚽'.repeat(b), ans: bn(a + b), opts: four(a + b) })));
  [[5, '🖐️', true], [2, '👀', true], [3, '🐱🐱', false], [4, '🦆🦆🦆🦆', true], [6, '🍌🍌🍌🍌🍌', false]].forEach(([n, e, t]) => mq.push(Q({ type: 'tf', q: `ছবিতে ${bn(n)}টি আছে।`, emoji: e, ans: t })));
  [[7, '🐥🐥🐥🐥🐥🐥🐥'], [9, '🌸🌸🌸🌸🌸🌸🌸🌸🌸']].forEach(([n, e]) => mq.push(Q({ type: 'mcq', q: 'ছবিতে কয়টি আছে? কথায় কী হবে?', emoji: e, ans: NW[n], opts: [NW[n], NW[n - 1], NW[n + 1], NW[n - 2]] })));
  mq.push(['short', '১ থেকে ৫ পর্যন্ত গুনে বলো।', '১, ২, ৩, ৪, ৫ (এক, দুই, তিন, চার, পাঁচ)', '1/এক', '2/দুই', '3/তিন', '4/চার', '5/পাঁচ']);
  mq.push(['short', 'তোমার এক হাতে কয়টি আঙুল?', 'এক হাতে ৫টি আঙুল।', '5/পাঁচ']);
  mq.push(Q({ type: 'short', q: 'ছবিতে কয়টি মাছ? বলো।', emoji: '🐟🐟🐟🐟🐟🐟🐟', model: '৭টি মাছ (সাত)', keys: ['7/সাত'] }));
  S.c1math = { cls: 1, bn: 'গণিত', en: 'Math', mark: '১২৩', color: '#C2410C', soft: '#FED7AA', lang: 'bn',
    chapters: [MC1, { title: 'অধ্যায় ২–৩: গণনা ও সংখ্যা (১ থেকে ১০)', q: mq }] };

  /* ---------- Rhymes and poems ---------- */
  const rhymes = [
    { title: 'আয় আয় চাঁদ মামা (ছড়া)', text: 'আয় আয় চাঁদ মামা\nটিপ দিয়ে যা,\nচাঁদের কপালে চাঁদ\nটিপ দিয়ে যা।' },
    { title: 'আতা গাছে তোতা পাখি (ছড়া)', text: 'আতা গাছে তোতা পাখি\nডালিম গাছে মৌ,\nএত ডাকি তবু কথা\nকও না কেন বউ?' },
    { title: 'নোটন নোটন পায়রাগুলি (ছড়া)', text: 'নোটন নোটন পায়রাগুলি\nঝোটন বেঁধেছে,\nওপারেতে ছেলেমেয়ে\nনাইতে নেমেছে।' },
    { title: 'Twinkle, twinkle (rhyme)', text: 'Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.' },
    { title: 'Rain, rain (rhyme)', text: 'Rain, rain, go away,\nCome again another day,\nLittle children want to play.' },
    { title: 'Baa, baa, black sheep (rhyme)', text: 'Baa, baa, black sheep,\nHave you any wool?\nYes sir, yes sir,\nThree bags full.' }
  ];
  const rq = [
    ['mcq', 'আয় আয় চাঁদ মামা, ____ দিয়ে যা।', 'টিপ', '🌸 ফুল', '🍚 ভাত', '📖 বই'],
    ['mcq', '“আয় আয় চাঁদ মামা” ছড়ায় কাকে ডাকা হয়েছে?', 'চাঁদ মামাকে', 'সূর্যকে', 'পাখিকে', 'বিড়ালকে'],
    ['mcq', 'চাঁদের কপালে ____ টিপ দিয়ে যা।', 'চাঁদ', 'তারা', 'ফুল', 'মেঘ'],
    ['tf', '“আয় আয় চাঁদ মামা” ছড়ায় চাঁদকে মামা বলা হয়েছে।', true],
    ['tf', '“আয় আয় চাঁদ মামা” ছড়ায় সূর্যকে ডাকা হয়েছে।', false],
    ['mcq', 'আতা গাছে কোন পাখি?', '🦜 তোতা পাখি', '🐦‍⬛ কাক', '🦉 পেঁচা', '🦆 হাঁস'],
    ['mcq', 'ডালিম গাছে কী আছে?', 'মৌ', 'আম', 'পাখি', 'ফুল'],
    ['mcq', 'আতা গাছে তোতা পাখি, ডালিম গাছে ____।', 'মৌ', 'কাক', 'বউ', 'ফল'],
    ['tf', 'তোতা পাখি আতা গাছে বসে আছে।', true],
    ['tf', 'তোতা পাখি আম গাছে বসে আছে।', false],
    ['mcq', 'এত ডাকি তবু কথা, কও না কেন ____?', 'বউ', 'মৌ', 'মা', 'ভাই'],
    ['mcq', 'নোটন নোটন ____ ঝোটন বেঁধেছে।', '🕊️ পায়রাগুলি', '🦜 টিয়াগুলি', '🦆 হাঁসগুলি', '🐟 মাছগুলি'],
    ['mcq', 'ওপারেতে ছেলেমেয়ে কী করতে নেমেছে?', 'নাইতে', 'খেলতে', 'পড়তে', 'খেতে'],
    ['tf', '“নোটন নোটন” ছড়ায় পায়রার কথা আছে।', true],
    ['tf', '“নোটন নোটন” ছড়ায় বাঘের কথা আছে।', false],
    ['mcq', 'Twinkle, twinkle, little ____.', '⭐ star', '🚗 car', '🐱 cat', '🌳 tree'],
    ['mcq', 'Like a ____ in the sky.', 'diamond', 'bird', 'kite', 'ball'],
    ['mcq', 'Up above the world so ____.', 'high', 'low', 'big', 'small'],
    ['tf', 'In “Twinkle, twinkle”, the star is in the sky.', true],
    ['tf', 'In “Twinkle, twinkle”, the star is in the river.', false],
    ['mcq', 'Rain, rain, go ____.', 'away', 'home', 'up', 'down'],
    { type: 'mcq', q: 'Which rhyme is about this?', emoji: '🌧️', ans: 'Rain, rain, go away', opts: ['Rain, rain, go away', 'Twinkle, twinkle', 'Baa, baa, black sheep', 'আতা গাছে তোতা পাখি'] },
    { type: 'mcq', q: 'কোন ছড়ার ছবি এটি?', emoji: '🌙', ans: 'আয় আয় চাঁদ মামা', opts: ['আয় আয় চাঁদ মামা', 'নোটন নোটন পায়রাগুলি', 'Rain, rain', 'Baa, baa, black sheep'] },
    ['mcq', 'Come again another ____.', 'day', 'night', 'year', 'week'],
    ['mcq', 'Little children want to ____.', 'play', 'sleep', 'eat', 'cry'],
    ['tf', 'In the rhyme, the children want to play.', true],
    ['tf', 'In the rhyme, the children want the rain to stay.', false],
    ['mcq', 'Baa, baa, black ____.', '🐑 sheep', '🐄 cow', '🐐 goat', '🐱 cat'],
    ['mcq', 'Have you any ____?', 'wool', 'milk', 'eggs', 'toys'],
    ['mcq', 'How many bags full?', 'Three', 'Two', 'Five', 'One'],
    ['tf', 'The sheep in the rhyme is black.', true],
    ['tf', 'The sheep has one bag of wool.', false],
    ['mcq', 'চাঁদ আমরা কখন দেখি?', 'রাতে', 'দুপুরে', 'সকালে', 'কখনো না'],
    ['mcq', 'তারা কোথায় থাকে?', 'আকাশে', 'নদীতে', 'গাছে', 'মাটিতে'],
    ['mcq', 'পায়রা কী?', 'একটি পাখি', 'একটি মাছ', 'একটি ফল', 'একটি ফুল'],
    ['mcq', 'Which one twinkles in the night sky?', '⭐ A star', '🐟 A fish', '🌳 A tree', '🏠 A house'],
    ['mcq', '“মামা” শব্দের সাথে মিল আছে কোনটির? (ছন্দ)', 'জামা', 'বই', 'পাখি', 'গাছ'],
    ['mcq', '“পাখি” শব্দের সাথে ছন্দ মেলে কোনটি?', 'আঁখি', 'মাছ', 'বই', 'দুধ'],
    ['mcq', 'Which word rhymes with “star”?', 'car', 'sun', 'dog', 'pen'],
    ['mcq', 'Which word rhymes with “day”?', 'play', 'cat', 'bed', 'sun'],
    ['mcq', 'Which word rhymes with “high”?', 'sky', 'dog', 'cup', 'hen'],
    ['tf', '“star” and “car” rhyme.', true],
    ['tf', '“sun” and “cat” rhyme.', false],
    ['tf', '“মামা” আর “জামা” শব্দে ছন্দ মেলে।', true],
    ['mcq', 'ছড়া কীভাবে পড়তে মজা?', 'সুর করে', 'চুপ করে', 'উল্টো করে', 'ঘুমিয়ে'],
    ['short', '“আয় আয় চাঁদ মামা” ছড়ার প্রথম লাইন বলো।', 'আয় আয় চাঁদ মামা, টিপ দিয়ে যা।', 'চাঁদ মামা', 'টিপ'],
    ['short', '“আতা গাছে তোতা পাখি” ছড়ার প্রথম দুই লাইন বলো।', 'আতা গাছে তোতা পাখি, ডালিম গাছে মৌ।', 'আতা', 'তোতা', 'ডালিম', 'মৌ'],
    ['short', 'Say the first line of “Twinkle, twinkle”.', 'Twinkle, twinkle, little star.', 'twinkle', 'little star/star'],
    ['short', 'Say the first line of “Rain, rain”.', 'Rain, rain, go away.', 'rain', 'go away/away'],
    ['short', '“নোটন নোটন” ছড়ার প্রথম লাইন বলো।', 'নোটন নোটন পায়রাগুলি ঝোটন বেঁধেছে।', 'নোটন', 'পায়রা'],
    ['short', 'Say “Baa, baa, black sheep” first two lines.', 'Baa, baa, black sheep, have you any wool?', 'black sheep/sheep', 'wool'],
    ['mcq', 'তোতা পাখির রং সাধারণত কী?', 'সবুজ', 'কালো', 'সাদা', 'নীল']
  ];
  S.c1rhyme = { cls: 1, bn: 'ছড়া ও কবিতা', en: 'Rhymes and poems', mark: '♪', color: '#7C3AED', soft: '#DDD6FE', lang: 'bn',
    chapters: [{ title: 'প্রিয় ছড়া · Favourite rhymes', q: rq, reading: rhymes }] };

  /* ---------- General knowledge ---------- */
  const gq = [
    ['mcq', 'আমাদের দেশের নাম কী?', 'বাংলাদেশ', 'ভারত', 'নেপাল', 'চীন'],
    ['mcq', 'বাংলাদেশের রাজধানী কোনটি?', 'ঢাকা', 'চট্টগ্রাম', 'খুলনা', 'সিলেট'],
    ['mcq', 'আমাদের জাতীয় ফুল কোনটি?', 'শাপলা', 'গোলাপ', 'জবা', 'বেলি'],
    ['mcq', 'আমাদের জাতীয় ফল কোনটি?', 'কাঁঠাল', 'আম', 'কলা', 'লিচু'],
    ['mcq', 'আমাদের জাতীয় পাখি কোনটি?', 'দোয়েল', 'কাক', 'ময়না', 'টিয়া'],
    ['mcq', 'আমাদের জাতীয় পশু কোনটি?', 'রয়েল বেঙ্গল টাইগার', 'হাতি', 'সিংহ', 'গরু'],
    ['mcq', 'আমাদের জাতীয় মাছ কোনটি?', 'ইলিশ', 'রুই', 'কাতলা', 'চিংড়ি'],
    ['mcq', 'আমাদের জাতীয় পতাকার রং কী কী?', 'সবুজ ও লাল', 'নীল ও সাদা', 'হলুদ ও কালো', 'লাল ও সাদা'],
    ['mcq', 'আমাদের মাতৃভাষা কী?', 'বাংলা', 'ইংরেজি', 'হিন্দি', 'আরবি'],
    ['tf', 'শাপলা আমাদের জাতীয় ফুল।', true],
    ['tf', 'আম আমাদের জাতীয় ফল।', false],
    ['tf', 'দোয়েল আমাদের জাতীয় পাখি।', true],
    ['tf', 'জাতীয় পতাকায় নীল রং আছে।', false],
    ['mcq', 'এক সপ্তাহে কয়দিন?', '৭ দিন', '৫ দিন', '১০ দিন', '৩০ দিন'],
    ['mcq', 'এক বছরে কয় মাস?', '১২ মাস', '১০ মাস', '৭ মাস', '৬ মাস'],
    ['mcq', 'কোন দিন সাপ্তাহিক ছুটি?', 'শুক্রবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার'],
    ['mcq', 'সূর্য কখন ওঠে?', 'সকালে', 'রাতে', 'সন্ধ্যায়', 'দুপুরে'],
    ['mcq', 'আমরা কী দিয়ে দেখি?', 'চোখ', 'কান', 'নাক', 'হাত'],
    ['mcq', 'আমরা কী দিয়ে শুনি?', 'কান', 'চোখ', 'জিভ', 'পা'],
    ['mcq', 'আমরা কী দিয়ে গন্ধ পাই?', 'নাক', 'কান', 'চোখ', 'হাত'],
    ['mcq', 'আমাদের এক হাতে কয়টি আঙুল?', '৫টি', '৪টি', '১০টি', '৩টি'],
    ['tf', 'আমরা কান দিয়ে শুনি।', true],
    ['tf', 'আমরা নাক দিয়ে দেখি।', false],
    ['mcq', 'কোনটি একটি ফল?', 'কলা', 'আলু', 'বেগুন', 'পটল'],
    ['mcq', 'কোনটি একটি সবজি?', 'লাউ', 'আম', 'কলা', 'লিচু'],
    ['mcq', 'গরু আমাদের কী দেয়?', 'দুধ', 'ডিম', 'মধু', 'উল'],
    ['mcq', 'মুরগি আমাদের কী দেয়?', 'ডিম', 'দুধ', 'মধু', 'পশম'],
    ['mcq', 'মৌমাছি আমাদের কী দেয়?', 'মধু', 'দুধ', 'ডিম', 'ফল'],
    ['mcq', 'কোনটি পানিতে থাকে?', 'মাছ', 'বিড়াল', 'গরু', 'পাখি'],
    ['mcq', 'কোন প্রাণী “মিউ মিউ” করে?', 'বিড়াল', 'কুকুর', 'গরু', 'ছাগল'],
    ['mcq', 'কোন প্রাণী “ঘেউ ঘেউ” করে?', 'কুকুর', 'বিড়াল', 'হাঁস', 'ঘোড়া'],
    ['tf', 'মাছ পানিতে বাস করে।', true],
    ['tf', 'গরু আকাশে ওড়ে।', false],
    ['mcq', 'আকাশের রং কী?', 'নীল', 'লাল', 'সবুজ', 'কালো'],
    ['mcq', 'ঘাসের রং কী?', 'সবুজ', 'লাল', 'নীল', 'সাদা'],
    ['mcq', 'দুধের রং কী?', 'সাদা', 'কালো', 'হলুদ', 'লাল'],
    ['mcq', 'পাকা আমের রং সাধারণত কী?', 'হলুদ', 'নীল', 'কালো', 'বেগুনি'],
    ['tf', 'কলার রং হলুদ হয়।', true],
    ['mcq', 'আমরা দাঁত মাজি কখন?', 'সকালে ও রাতে ঘুমানোর আগে', 'শুধু দুপুরে', 'কখনো না', 'সপ্তাহে একবার'],
    ['mcq', 'খাওয়ার আগে কী করা উচিত?', 'সাবান দিয়ে হাত ধোয়া', 'খেলা', 'ঘুমানো', 'দৌড়ানো'],
    ['tf', 'খাওয়ার আগে হাত ধোয়া ভালো অভ্যাস।', true],
    ['tf', 'রাস্তা পার হওয়ার সময় দৌড়ানো উচিত।', false],
    ['mcq', 'বড়দের সাথে দেখা হলে আমরা কী করি?', 'সালাম বা নমস্কার দিই', 'চুপ থাকি', 'চলে যাই', 'হাসাহাসি করি'],
    ['mcq', '২১শে ফেব্রুয়ারি কী দিবস?', 'শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস', 'বিজয় দিবস', 'স্বাধীনতা দিবস', 'নববর্ষ'],
    ['mcq', 'বিজয় দিবস কবে?', '১৬ই ডিসেম্বর', '২৬শে মার্চ', '২১শে ফেব্রুয়ারি', '১লা বৈশাখ'],
    ['mcq', 'স্বাধীনতা দিবস কবে?', '২৬শে মার্চ', '১৬ই ডিসেম্বর', '১লা বৈশাখ', '২১শে ফেব্রুয়ারি'],
    ['short', 'আমাদের জাতীয় ফুলের নাম কী?', 'আমাদের জাতীয় ফুল শাপলা।', 'শাপলা'],
    ['short', 'তোমার দেশের নাম কী?', 'আমার দেশের নাম বাংলাদেশ।', 'বাংলাদেশ'],
    ['short', 'দুটি ফলের নাম বলো।', 'যেমন: আম, কাঁঠাল, কলা, লিচু।', 'আম/কাঁঠাল/কলা/লিচু/পেয়ারা/আনারস/জাম/পেঁপে/তরমুজ/কমলা', 'কাঁঠাল/কলা/লিচু/পেয়ারা/আনারস/জাম/পেঁপে/তরমুজ/কমলা/আম'],
    ['short', 'আমাদের জাতীয় পাখির নাম বলো।', 'আমাদের জাতীয় পাখি দোয়েল।', 'দোয়েল']
  ];
  const EM = { 'বিড়াল': '🐱', 'কুকুর': '🐶', 'গরু': '🐄', 'ছাগল': '🐐', 'হাঁস': '🦆', 'ঘোড়া': '🐴', 'মাছ': '🐟', 'পাখি': '🐦', 'কলা': '🍌', 'আলু': '🥔', 'বেগুন': '🍆', 'লাউ': '🥒', 'আম': '🥭', 'লিচু': '🍒', 'দুধ': '🥛', 'ডিম': '🥚', 'মধু': '🍯', 'চোখ': '👁️', 'কান': '👂', 'নাক': '👃', 'হাত': '✋', 'জিভ': '👅', 'পা': '🦶', 'দোয়েল': '🐦', 'কাক': '🐦‍⬛', 'রয়েল বেঙ্গল টাইগার': '🐯', 'হাতি': '🐘', 'সিংহ': '🦁', 'ইলিশ': '🐟', 'শাপলা': '🪷', 'গোলাপ': '🌹', 'সকালে': '🌅', 'রাতে': '🌙', 'সন্ধ্যায়': '🌇', 'দুপুরে': '☀️', 'নীল': '🟦', 'লাল': '🟥', 'সবুজ': '🟩', 'কালো': '⬛', 'সাদা': '⬜', 'হলুদ': '🟨', 'বেগুনি': '🟪', 'কাঁঠাল': '🍈' };
  gq.forEach((q) => { if (Array.isArray(q) && q[0] === 'mcq') for (let j = 2; j < q.length; j++) if (EM[q[j]]) q[j] = EM[q[j]] + ' ' + q[j]; });
  S.c1gk = { cls: 1, bn: 'সাধারণ জ্ঞান', en: 'General knowledge', mark: 'GK', color: '#0F766E', soft: '#99F6E4', lang: 'bn',
    chapters: [{ title: 'আমার দেশ ও আমার চারপাশ', q: gq }] };
})();
