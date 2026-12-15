// Class 1 (Borno) English: Units 2–5 from the NCTB book "English for Today, Class One"
(function () {
  const S = window.SUBJECTS;
  let seed = 37;
  const rnd = (a, b) => { seed = (seed * 9301 + 49297) % 233280; return a + Math.floor((seed / 233280) * (b - a + 1)); };
  const shuf = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = rnd(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const uniq = (a) => a.filter((x, i) => a.indexOf(x) === i);
  const others = (ans, pool, n, ok) => shuf(uniq(pool).filter((x) => x !== ans && (!ok || ok(x)))).slice(0, n || 3);
  const mcq = (q, ans, opts, x) => Object.assign({ type: 'mcq', q, ans, opts: uniq([ans, ...opts]) }, x || {});
  const tf = (q, ans, x) => Object.assign({ type: 'tf', q, ans }, x || {});
  const short = (q, model, keys, x) => Object.assign({ type: 'short', q, model, keys }, x || {});
  const broad = (q, model, keys, x) => Object.assign({ type: 'broad', q, model, keys }, x || {});
  const ch = (title, fixed, gen, reading, n) => ({ title, q: fixed.concat(shuf(gen).slice(0, Math.max(0, (n || 55) - fixed.length))), reading });
  const AB = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const pair = (l) => l.toUpperCase() + ' ' + l;
  const art = (w) => ('aeiou'.includes(w[0]) ? 'an ' : 'a ') + w;
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

  function letterQs(W, letters) {
    const g = []; const words = W.map((w) => w[0]);
    W.forEach(([w, e], i) => {
      const l = w[0];
      if (e) g.push(mcq('Look at the picture. What is it?', w, others(w, words, 3, (x) => x[0] !== l || x === w), { emoji: e }));
      g.push(mcq(`Which letter does “${w}” start with?`, pair(l), others(l, letters).map(pair), e ? { emoji: e } : {}));
      g.push(mcq('Listen, then tap the word you hear.', w, others(w, words), { say: w, noSayOpts: true }));
      const bad = others(l, letters, 1)[0];
      g.push(i % 2 ? tf(`“${w}” starts with the letter ${l.toUpperCase()}.`, true) : tf(`“${w}” starts with the letter ${bad.toUpperCase()}.`, false));
      g.push(mcq(`Fill in the missing letter: “__${w.slice(1)}”`, l, others(l, letters), e ? { emoji: e } : {}));
    });
    letters.forEach((l, i) => {
      g.push(mcq(`Which is the capital letter of “${l}”?`, l.toUpperCase(), others(l, AB).map((x) => x.toUpperCase())));
      g.push(mcq(`Which is the small letter of “${l.toUpperCase()}”?`, l, others(l, AB)));
      const k = AB.indexOf(l);
      if (k > 0) g.push(mcq(`Which letter comes after “${AB[k - 1]}”?`, l, others(l, AB, 3, (x) => x !== AB[k - 1])));
      if (k > 0 && k < 25) g.push(mcq(`Fill in: ${AB[k - 1]}  __  ${AB[k + 1]}`, l, others(l, AB, 3, (x) => x !== AB[k - 1] && x !== AB[k + 1])));
    });
    return g;
  }
  function numQs(lo, hi, things) {
    const g = [];
    for (let n = lo; n <= hi; n++) {
      const [e] = things[n % things.length];
      const pool = []; for (let k = Math.max(1, n - 3); k <= Math.min(10, n + 3); k++) pool.push(String(k));
      g.push(mcq('How many? Count them.', String(n), others(String(n), pool), { emoji: e.repeat(n) }));
      g.push(mcq(`Which number is “${NUM[n]}”?`, String(n), others(String(n), pool)));
      g.push(mcq(`How do we write ${n} in words?`, NUM[n], others(NUM[n], pool.map((x) => NUM[+x]))));
      g.push(mcq('Listen, then tap the number you hear.', String(n), others(String(n), pool), { say: NUM[n], noSayOpts: true }));
    }
    return g;
  }
  const C = [];

  // ---------- Unit 2, Lessons 1–9: a to h, numbers 1 to 4 ----------
  {
    const L = 'abcdefgh'.split('');
    const W = [['ant', '🐜'], ['apple', '🍎'], ['bat', '🏏'], ['ball', '⚽'], ['cat', '🐱'], ['cow', '🐄'], ['dog', '🐶'], ['duck', '🦆'], ['egg', '🥚'], ['eagle', '🦅'], ['fish', '🐟'], ['frog', '🐸'], ['goat', '🐐'], ['girl', '👧'], ['hen', '🐔'], ['home', '🏠']];
    const f = [
      mcq('“The Alphabet Song”: a b c d e f ___', 'g', ['h', 'i', 'k']),
      mcq('“x y z, oh, dear me! When shall I learn my ___?”', 'a b c', ['1 2 3', 'name', 'song']),
      mcq('“Two little hands to clap, clap, ___.”', 'clap', ['tap', 'wide', 'side']),
      mcq('“Two little legs go tap, tap, ___.”', 'tap', ['clap', 'jump', 'run']),
      mcq('“Two little eyes are open ___.”', 'wide', ['side', 'clap', 'tap'], { emoji: '👀' }),
      mcq('“One little head goes side to ___.”', 'side', ['wide', 'tap', 'clap']),
      mcq('In “Two Little Hands”, what do the hands do?', 'Clap', ['Tap', 'Run', 'Sleep'], { emoji: '👏' }),
      mcq('“Counting Cats”: 1 cat, 2 cats. Brown cat, ___ cat.', 'white', ['black', 'red', 'big']),
      mcq('“3 cats, 4 cats. Black cat, ___ cat.”', 'red', ['white', 'brown', 'small']),
      mcq('Count the cats: 🐱🐱🐱🐱', '4', ['2', '3', '5']),
      tf('“apple” and “ant” start with the same letter.', true),
      tf('“dog” starts with the letter B.', false),
      tf('In the rhyme, one little head goes side to side.', true),
      short('Look at the picture and say its name.', 'apple', ['apple'], { emoji: '🍎' }),
      short('Look at the picture and say its name.', 'duck', ['duck'], { emoji: '🦆' }),
      short('Look at the picture and say its name.', 'fish', ['fish'], { emoji: '🐟' }),
      short('Say a word that starts with “h”.', 'hen, home', ['hen/home/hat/hand/horse/house/head']),
      short('Count from one to four.', 'one, two, three, four', ['one/1', 'two/2', 'three/3', 'four/4']),
      broad('Say the letters from a to h.', 'a b c d e f g h', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']),
      broad('Say the rhyme “Two Little Hands”.', 'Two little hands to clap, clap, clap. Two little legs go tap, tap, tap. Two little eyes are open wide. One little head goes side to side.', ['hands', 'clap', 'legs', 'tap', 'eyes', 'head'])];
    const g = letterQs(W, L).concat(numQs(1, 4, [['🐟'], ['🦜'], ['⚽'], ['🇧🇩'], ['🪷']]));
    C.push(ch('Unit 2 (Lessons 1–9): a to h, numbers 1 to 4', f, g, [
      { title: 'The Alphabet Song', text: 'a b c d e f g\nh i j k l m n o p\nq r s t\nu v w x y z\nx y z, oh, dear me!\nWhen shall I learn my a b c?' },
      { title: 'Two Little Hands', text: 'Two little hands to\nClap, clap, clap\nTwo little legs go\nTap, tap, tap\nTwo little eyes are\nOpen wide\nOne little head goes\nSide to side.' },
      { title: 'Counting Cats', text: '1 cat, 2 cats.\nBrown cat, white cat.\n3 cats, 4 cats.\nBlack cat, red cat.\nCount the cats in front of the door.\n1 2 3 4' },
      { title: 'Words', text: W.map(([w, e]) => `${w[0].toUpperCase()} ${w[0]} — ${w} ${e}`).join('\n') }]));
  }

  // ---------- Unit 2, Lessons 10–21: i to z, numbers 5 to 10 ----------
  {
    const L = 'ijklmnopqrstuvwxyz'.split('');
    const W = [['insects', '🐞'], ['ice', '🧊'], ['jug', '🫗'], ['jeep', '🚙'], ['kite', '🪁'], ['kingfisher', ''], ['lotus', '🪷'], ['leaf', '🍃'], ['moon', '🌙'], ['mango', '🥭'], ['net', ''], ['nest', '🪺'],
      ['ox', '🐂'], ['oil', ''], ['pen', '🖊️'], ['pot', ''], ['quilt', ''], ['queen', '👸'], ['ruler', '📏'], ['rat', '🐀'], ['sun', '☀️'], ['sky', ''], ['tomato', '🍅'], ['turtle', '🐢'],
      ['umbrella', '☂️'], ['van', '🚐'], ['water', '💧'], ['x-ray', ''], ['yoke', ''], ['zebra', '🦓']];
    const f = [
      mcq('“One, two, three, four, five, once I caught a fish ___.”', 'alive', ['again', 'today', 'away'], { emoji: '🎣' }),
      mcq('“Six, seven, eight, nine, ten, then I let it go ___.”', 'again', ['alive', 'home', 'away']),
      mcq('In the rhyme, what did the boy catch?', 'A fish', ['A bird', 'A cat', 'A frog'], { emoji: '🐟' }),
      mcq('Which number comes after 9?', '10', ['8', '11', '6']),
      mcq('Which number comes before 6?', '5', ['7', '4', '8']),
      mcq('Which is the last letter of the alphabet?', 'z', ['y', 'x', 'a']),
      mcq('How many letters are in the English alphabet?', '26', ['24', '10', '30']),
      mcq('Which letters are together in “Look, listen and say”: u, v and ___?', 'w', ['x', 'z', 'y']),
      mcq('A zebra has ___.', 'stripes', ['wings', 'a shell', 'leaves'], { emoji: '🦓' }),
      mcq('A turtle has a hard ___ on its back.', 'shell', ['tail', 'wing', 'leaf'], { emoji: '🐢' }),
      mcq('We use an umbrella when it ___.', 'rains', ['is night', 'is cold', 'is windy'], { emoji: '☂️' }),
      mcq('A bird lives in a ___.', 'nest', ['net', 'jug', 'van'], { emoji: '🪺' }),
      tf('“queen” starts with the letter Q.', true),
      tf('“zebra” starts with the letter S.', false),
      tf('The numbers 6, 7, 8 come after 5.', true),
      short('Look at the picture and say its name.', 'moon', ['moon'], { emoji: '🌙' }),
      short('Look at the picture and say its name.', 'umbrella', ['umbrella'], { emoji: '☂️' }),
      short('Look at the picture and say its name.', 'zebra', ['zebra'], { emoji: '🦓' }),
      short('Count from six to ten.', 'six, seven, eight, nine, ten', ['six/6', 'seven/7', 'eight/8', 'nine/9', 'ten/10']),
      broad('Say the rhyme “One, Two, Three, Four, Five”.', 'One, two, three, four, five. Once I caught a fish alive. Six, seven, eight, nine, ten. Then I let it go again.', ['five', 'fish', 'alive', 'ten', 'again']),
      broad('Say the letters from s to z.', 's t u v w x y z', ['s', 't', 'u', 'v', 'w', 'x', 'y', 'z'])];
    const g = letterQs(W, L).concat(numQs(5, 10, [['🐦'], ['🚃'], ['🌳'], ['🌼'], ['🕊️'], ['🐔']]));
    C.push(ch('Unit 2 (Lessons 10–21): i to z, numbers 5 to 10', f, g, [
      { title: 'One, Two, Three, Four, Five', text: 'One, two, three, four, five,\nOnce I caught a fish alive.\nSix, seven, eight, nine, ten,\nThen I let it go again.' },
      { title: 'Words', text: W.map(([w, e]) => `${w[0].toUpperCase()} ${w[0]} — ${w} ${e}`).join('\n') },
      { title: 'a A to z Z', text: 'aA bB cC dD eE\nfF gG hH iI jJ kK\nlL mM nN oO pP\nqQ rR sS tT uU\nvV wW xX yY zZ' }], 60));
  }

  // ---------- Unit 3: Classroom Instructions ----------
  {
    const I = [['Sit down, please.', '🪑'], ['Stand up, please.', '🧍'], ['Come in, please.', '🚪'], ['Listen, please.', '👂'], ['Come here, please.', '👋'], ['Go to your seat.', '🪑'], ['Show me your book, please.', '📖'], ['Open your book, please.', '📖'], ['Open your bag, please.', '🎒'], ['Go to the door, please.', '🚪'], ['Look at the board.', '🧑‍🏫'], ['Look at the picture.', '🖼️'], ['Say ‘A’ with me.', '🗣️'], ['Write ‘A’, please.', '✏️']];
    const B = [['head', '🙂'], ['eye', '👁️'], ['ear', '👂'], ['nose', '👃'], ['mouth', '👄'], ['hand', '✋'], ['leg', '🦵'], ['hair', '💇'], ['finger', '☝️'], ['toes', '🦶'], ['knee', '🦵'], ['arm', '💪']];
    const g = [];
    I.forEach(([s]) => g.push(mcq('Listen to the teacher. What does the teacher say?', s, others(s, I.map((x) => x[0])), { say: s, noSayOpts: true })));
    B.forEach(([w, e]) => { if (!['knee', 'leg'].includes(w)) g.push(mcq('Which part of the body is this?', w, others(w, B.map((x) => x[0])), { emoji: e })); g.push(mcq('Listen, then tap the body part you hear.', w, others(w, B.map((x) => x[0])), { say: w, noSayOpts: true })); });
    const f = [
      mcq('The teacher comes in. The students say:', 'Good morning, teacher.', ['Goodbye, teacher.', 'Sit down, please.', 'Open your bag.']),
      mcq('The teacher wants you to sit. She says:', 'Sit down, please.', ['Stand up, please.', 'Come here, please.', 'Go to the door, please.'], { emoji: '🪑' }),
      mcq('The teacher wants you to stand. She says:', 'Stand up, please.', ['Sit down, please.', 'Open your book, please.', 'Listen, please.'], { emoji: '🧍' }),
      mcq('The teacher says, “Mouri, stand up, please. Now, come here.” Mouri says:', 'Sure, teacher.', ['Good night.', 'Goodbye.', 'I am fine.']),
      mcq('The teacher wants to see your book. She says:', 'Show me your book, please.', ['Open your bag, please.', 'Go to your seat.', 'Look at the board.'], { emoji: '📖' }),
      mcq('The teacher wants you to read. She says:', 'Open your book, please.', ['Open your bag, please.', 'Sit down, please.', 'Go to the door, please.']),
      mcq('The teacher points to the board. She says:', 'Look at the board.', ['Look at the picture.', 'Write ‘A’, please.', 'Come in, please.']),
      mcq('The teacher wants you to write. She says:', 'Write ‘A’, please.', ['Say ‘A’ with me.', 'Listen, please.', 'Stand up, please.'], { emoji: '✏️' }),
      mcq('Someone knocks at the door. The teacher says:', 'Come in, please.', ['Go to your seat.', 'Sit down, please.', 'Look at the picture.'], { emoji: '🚪' }),
      mcq('“Game: Simon says.” Student A says “Simon says, stand up.” What does Student B do?', 'Stands up', ['Sits down', 'Does nothing', 'Goes home']),
      mcq('Student A says “Show me your book, please.” (without “Simon says”). What does Student B do?', 'Does not show the book', ['Shows the book', 'Opens the bag', 'Stands up']),
      mcq('“Head, shoulders, knees and ___.”', 'toes', ['nose', 'eyes', 'hands']),
      mcq('“And eyes and ears and mouth and ___.”', 'nose', ['toes', 'knees', 'head'], { emoji: '👃' }),
      mcq('We see with our ___.', 'eyes', ['ears', 'nose', 'legs'], { emoji: '👀' }),
      mcq('We hear with our ___.', 'ears', ['eyes', 'hands', 'toes'], { emoji: '👂' }),
      mcq('We smell with our ___.', 'nose', ['mouth', 'knee', 'hair']),
      mcq('We walk with our ___.', 'legs', ['hands', 'ears', 'eyes'], { emoji: '🚶' }),
      mcq('How many fingers are on one hand?', '5', ['4', '6', '10'], { emoji: '🖐️' }),
      tf('We say “Thank you, teacher.” after the teacher says “Sit down, please.”', true),
      tf('“Stand up, please.” means sit on the chair.', false),
      tf('In the song, we touch our head, shoulders, knees and toes.', true),
      tf('We hear with our nose.', false),
      short('Say what the teacher says when she wants you to sit.', 'Sit down, please.', ['sit', 'down']),
      short('Say what the teacher says when she wants you to open your book.', 'Open your book, please.', ['open', 'book']),
      short('Say what you say when the teacher calls you.', 'Sure, teacher.', ['sure/yes/okay/ok', 'teacher/miss/sir']),
      short('Point to your nose and say its name.', 'nose', ['nose']),
      short('Name two parts of your body.', 'head, hand', ['head/hand/eye/ear/nose/mouth/leg/arm/hair/finger/toe/knee/neck/chest']),
      broad('Sing the first part of “The Song”.', 'Head, shoulders, knees and toes, knees and toes. Head, shoulders, knees and toes, knees and toes.', ['head', 'shoulders', 'knees', 'toes']),
      broad('Play “Simon says”: give your friend two instructions.', 'Simon says, stand up. Simon says, sit down.', ['simon', 'stand/sit/open/show/go/come']),
      broad('Act out the role play: the teacher says good morning. What do the students say and do?', 'Good morning, teacher. How are you? Thank you, teacher.', ['good morning', 'how are you', 'thank'])];
    C.push(ch('Unit 3: Classroom Instructions', f, g, [
      { title: 'Classroom Instructions', text: I.map((x) => x[0]).join('\n') },
      { title: 'Role play', text: 'Teacher: Good morning, students.\nStudents: Good morning, teacher. How are you?\nTeacher: I am fine. Thank you. Sit down, please.\nStudents: Thank you, teacher.\nTeacher: Kazi, stand up please.\nKazi: Yes, teacher.\nTeacher: Now, come here.\nKazi: Sure, teacher.' },
      { title: 'The Song', text: 'Head,\nShoulders, knees and toes\nKnees and toes\nHead,\nShoulders, knees and toes\nKnees and toes\nAnd eyes\nAnd ears\nAnd mouth and nose\nHead,\nShoulders, knees and toes\nKnees and toes.' }], 55));
  }

  // ---------- Unit 4: Questions and Answers ----------
  {
    const T = [['a river', '🏞️'], ['a house', '🏠'], ['a boat', '⛵'], ['a tree', '🌳'], ['a kite', '🪁'], ['a bus', '🚌'], ['a car', '🚗'], ['a zebra crossing', '🚸'], ['a footpath', '🚶'], ['a building', '🏢'], ['a mat', ''], ['a hen', '🐔'], ['a goat', '🐐'], ['a duck', '🦆'], ['a cow', '🐄'],
      ['a table', ''], ['a book', '📖'], ['a pen', '🖊️'], ['a clock', '🕰️'], ['a chair', '🪑'], ['a fan', ''], ['a bag', '🎒']];
    const g = [];
    T.forEach(([w, e]) => { if (e) g.push(mcq('What’s this?', w, others(w, T.map((x) => x[0])), { emoji: e })); g.push(mcq('Listen, then tap what you hear.', w, others(w, T.map((x) => x[0])), { say: w, noSayOpts: true })); });
    const f = [
      mcq('The teacher says, “Hi! I’m your English teacher. What’s your name?” Rita says:', 'Hi, I’m Rita.', ['Goodbye, Rita.', 'What’s this?', 'I’m fine.']),
      mcq('Nue Ching says, “Hi! I’m Nue Ching. What’s your name?” Nafis says:', 'Hi, Nue Ching. I’m Nafis.', ['Good night.', 'It’s a boat.', 'Sit down, please.']),
      mcq('How do you ask a friend’s name?', 'What’s your name?', ['What’s this?', 'How old are you?', 'Where is it?']),
      mcq('How do you ask about a thing?', 'What’s this?', ['What’s your name?', 'How are you?', 'Who are you?']),
      mcq('Fill in: “Hi, I’m ___.” (your own name)', 'Borno', ['a boat', 'a house', 'teacher']),
      mcq('What’s this? It moves on water.', 'a boat', ['a bus', 'a car', 'a house'], { emoji: '⛵' }),
      mcq('What’s this? We cross the road on it.', 'a zebra crossing', ['a river', 'a footpath', 'a mat']),
      mcq('What’s this? People walk on it beside the road.', 'a footpath', ['a river', 'a zebra crossing', 'a boat'], { emoji: '🚶' }),
      mcq('What’s this? It shows the time.', 'a clock', ['a table', 'a book', 'a pen'], { emoji: '🕰️' }),
      mcq('What’s this? We write with it.', 'a pen', ['a book', 'a clock', 'a table'], { emoji: '🖊️' }),
      mcq('What’s this? We read it.', 'a book', ['a pen', 'a mat', 'a fan'], { emoji: '📖' }),
      mcq('Which one do we see in a village?', 'a river', ['a zebra crossing', 'a building', 'a bus stop'], { emoji: '🏞️' }),
      mcq('Which one do we see in a city?', 'a zebra crossing', ['a river', 'a cowshed', 'a paddy field'], { emoji: '🚸' }),
      mcq('Which one do we find in a classroom?', 'a table', ['a cow', 'a boat', 'a river']),
      mcq('Which animal is at a village home?', 'a cow', ['a zebra', 'a lion', 'a whale'], { emoji: '🐄' }),
      mcq('Choose the right answer: “What’s this?” 🚌', 'It’s a bus.', ['I’m a bus.', 'My name is bus.', 'Goodbye, bus.']),
      tf('We ask “What’s this?” to know the name of a thing.', true),
      tf('We see many tall buildings in a village.', false),
      tf('A clock shows the time.', true),
      tf('“What’s your name?” asks about a thing.', false),
      short('Say your name in English.', 'Hi, I’m Borno.', ["i'm/i am/my name"]),
      short('Ask your friend’s name.', 'What’s your name?', ['what', 'name']),
      short('What’s this? Say it.', 'a boat', ['boat'], { emoji: '⛵' }),
      short('What’s this? Say it.', 'a bus', ['bus'], { emoji: '🚌' }),
      short('What’s this? Say it.', 'a book', ['book'], { emoji: '📖' }),
      short('Name a thing in your classroom.', 'a table', ['table/chair/book/pen/clock/board/fan/bag/bench/door/window/desk']),
      broad('Name three things you find at your home.', 'a bed, a table, a chair', ['bed/table/chair/fan/door/window/tv/clock/mat/cup/plate/book', 'bed/table/chair/fan/door/window/tv/clock/mat/cup/plate/book']),
      broad('Introduce yourself and ask your friend’s name.', 'Hi, I’m Borno. What’s your name?', ["i'm/i am/my name", 'what', 'name']),
      broad('Say three things you see in a village.', 'a river, a boat, a tree', ['river/boat/tree/house/cow/hen/duck/goat/field/kite', 'river/boat/tree/house/cow/hen/duck/goat/field/kite'])];
    C.push(ch('Unit 4: Questions and Answers', f, g, [
      { title: 'Self-introduction', text: 'Hi! I’m your English teacher. What’s your name?\nHi, I’m Rita.\n\nHi! I’m Nue Ching. What’s your name?\nHi, Nue Ching. I’m Nafis.' },
      { title: 'What’s this?', text: 'In the village: a river, a house, a boat\nIn the city: a zebra crossing, a footpath, a bus\nAt village home: a mat, a hen, a cow, a duck, a goat\nIn the classroom: a table, a book, a pen, a clock' }], 55));
  }

  // ---------- Unit 5: Rhymes and Sounds ----------
  {
    const A = [['dog', '🐶', 'woof'], ['cat', '🐱', 'meow'], ['duck', '🦆', 'quack'], ['hen', '🐔', 'cluck'], ['mouse', '🐭', 'squeak'], ['cow', '🐄', 'moo']];
    const H = [['rabbit', '🐰', 'a burrow'], ['cow', '🐄', 'a cowshed'], ['lion', '🦁', 'a den'], ['parrot', '🦜', 'a nest'], ['spider', '🕷️', 'my web'], ['friend', '🧒', 'our house']];
    const F = [['Grandmother', '👵'], ['Grandfather', '👴'], ['Father', '👨'], ['Mother', '👩'], ['Brother', '👦'], ['Sister', '👧']];
    const g = [];
    A.forEach(([a, e, s]) => {
      g.push(mcq(`What does the ${a} say?`, `${s}, ${s}, ${s}`, others(`${s}, ${s}, ${s}`, A.map((x) => `${x[2]}, ${x[2]}, ${x[2]}`)), { emoji: e }));
      g.push(mcq('Listen. Which animal makes this sound?', a, others(a, A.map((x) => x[0])), { say: `${s}, ${s}, ${s}`, noSayOpts: true }));
      g.push(mcq('What’s this animal?', a, others(a, A.map((x) => x[0]).concat(['lion', 'rabbit'])), { emoji: e }));
    });
    H.forEach(([a, e, h]) => { g.push(mcq(`Where does the ${a} live?`, h, others(h, H.map((x) => x[2])), { emoji: e })); });
    F.forEach(([w, e]) => g.push(mcq('Who is this in the family tree?', w, others(w, F.map((x) => x[0])), { emoji: e })));
    const f = [
      mcq('“The dog says woof, woof, woof, woof. The cat says ___.”', 'meow', ['moo', 'quack', 'cluck']),
      mcq('“The cow says ___, moo, moo, moo.”', 'moo', ['woof', 'squeak', 'meow'], { emoji: '🐄' }),
      mcq('Which animal says “squeak, squeak, squeak”?', 'mouse', ['duck', 'dog', 'hen'], { emoji: '🐭' }),
      mcq('Which animal says “quack, quack, quack”?', 'duck', ['hen', 'cow', 'cat']),
      mcq('“Father Rabbit, Father Rabbit, where are you?” The rabbit says:', 'Here I am.', ['Goodbye.', 'Sit down.', 'I am fine.']),
      mcq('“Where do you live?” The rabbit says:', 'I live in a burrow.', ['I live in a nest.', 'I live in a den.', 'I live in a cowshed.'], { emoji: '🐰' }),
      mcq('“Mummy Cow, where do you live?”', 'I live in a cowshed.', ['I live in a web.', 'I live in a den.', 'I live in a burrow.'], { emoji: '🐄' }),
      mcq('“Brother Lion, where do you live?”', 'I live in a den.', ['I live in a nest.', 'I live in a house.', 'I live in a web.'], { emoji: '🦁' }),
      mcq('“Sister Parrot, where do you live?”', 'I live in a nest.', ['I live in a den.', 'I live in a cowshed.', 'I live in a burrow.'], { emoji: '🦜' }),
      mcq('“Baby Spider, where do you live?”', 'I live in my web.', ['I live in a nest.', 'I live in a den.', 'I live in our house.'], { emoji: '🕷️' }),
      mcq('“Dear Friend, where do you live?”', 'I live in our house.', ['I live in a web.', 'I live in a den.', 'I live in a burrow.'], { emoji: '🏠' }),
      mcq('Your father’s mother is your ___.', 'Grandmother', ['Sister', 'Mother', 'Brother']),
      mcq('Your father’s father is your ___.', 'Grandfather', ['Brother', 'Father', 'Sister']),
      mcq('Teacher: “Who is this?” (👨) Students:', 'Father', ['Mother', 'Sister', 'Grandmother']),
      tf('The cat says meow, meow, meow.', true),
      tf('The hen says moo, moo, moo.', false),
      tf('The spider lives in a web.', true),
      tf('The lion lives in a nest.', false),
      short('What does the dog say?', 'Woof, woof, woof.', ['woof']),
      short('What does the cow say?', 'Moo, moo, moo.', ['moo']),
      short('What’s this animal? Say it.', 'a rabbit', ['rabbit'], { emoji: '🐰' }),
      short('Where do you live? Answer like the rhyme.', 'I live in our house.', ['live', 'house/home/flat/village/dhaka']),
      short('Who is this? Say it.', 'Mother', ['mother/mum/mom/ma'], { emoji: '👩' }),
      broad('Sing “Animal Sounds”: say what the dog, cat and duck say.', 'The dog says woof, woof, woof. The cat says meow, meow, meow. The duck says quack, quack, quack.', ['woof', 'meow', 'quack']),
      broad('Say the rhyme about Father Rabbit.', 'Father Rabbit, Father Rabbit, where are you? Here I am. Where do you live? I live in a burrow.', ['rabbit', 'where are you', 'here i am', 'burrow']),
      broad('Talk about your family tree: name four people in your family.', 'Father, mother, sister, brother.', ['father/baba/dad', 'mother/ma/mum/mom', 'sister/brother/grandmother/grandfather'])];
    C.push(ch('Unit 5: Rhymes and Sounds', f, g, [
      { title: 'Animal Sounds', text: 'The dog says woof,\nWoof, woof, woof.\nThe cat says meow,\nMeow, meow, meow.\nThe duck says quack,\nQuack, quack, quack.\n\nThe hen says cluck,\nCluck, cluck, cluck.\nThe mouse says squeak,\nSqueak, squeak, squeak.\nThe cow says moo,\nMoo, moo, moo.' },
      { title: 'Where Do You Live?', text: 'Father Rabbit, Father Rabbit, where are you?\nHere I am.\nWhere do you live?\nI live in a burrow.\n\nMummy Cow, Mummy Cow, where are you?\nHere I am.\nWhere do you live?\nI live in a cowshed.\n\nBrother Lion … I live in a den.\nSister Parrot … I live in a nest.\nBaby Spider … I live in my web.\nDear Friend … I live in our house.' },
      { title: 'A Family Tree', text: 'Grandfather, Grandmother\nFather, Mother\nBrother, Sister' }], 55));
  }

  S.c1en.chapters = [S.c1en.chapters[0], ...C];
})();
