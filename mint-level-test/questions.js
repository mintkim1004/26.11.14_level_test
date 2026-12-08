/* =====================================================================
   🌿 Ms. Mint's English Garden — 문제은행 (questions.js)
   ---------------------------------------------------------------------
   ✏️ 문제 고치는 방법 (원장님용)
   1) 아래에서 고치고 싶은 문장을 찾아 글자만 바꾸고 저장하세요.
   2) 보기(choices)는 항상 "정답을 맨 앞"에 씁니다.
      → 학생 화면에서는 보기 순서가 자동으로 섞여 나옵니다.
   3) 레벨 숫자 = Journeys 단계 (문제은행 3판, 2026-12)
        0 = Kindergarten
        1 = Journeys 1.1–1.3 (Grade 1, Lesson 1–15)
        2 = Journeys 1.4–1.6 (Grade 1, Lesson 16–30)
        3 = Journeys 2.1     (Grade 2, Lesson 1–15)
        4 = Journeys 2.2     (Grade 2, Lesson 16–30)
        5 = Journeys 3.1     (Grade 3, Lesson 1–15)
        6 = Journeys 3.2     (Grade 3, Lesson 16–30)
        7 = Grade 4 이상
      skill 앞의 [J1.4] 같은 표시는 그 내용을 배우는 Journeys 교재 권입니다.
   4) 한 줄이 한 문제입니다. 문제를 추가하려면 비슷한 줄을 복사해 붙여넣으세요.
      (문제 번호 id는 자동으로 붙습니다: 예) voc-L2-03)
   5) 따옴표(" ")와 쉼표(,)를 지우지 않도록 조심하세요.
      고친 뒤 index.html?test=1 을 열어 "문제은행 점검"이 통과하는지 확인하면 안전합니다.

   ※ 단계 배치는 원장님이 주신 Journeys 교재·Reader's Notebook의 Lesson별 학습 내용
     (파닉스 규칙, 사이트워드, 문법 주제)을 참고했습니다.
   ※ 모든 문장·지문은 이 공부방을 위해 새로 창작했습니다.
     (Journeys 본문이나 워크북 문제, AR/Lexile 공식 지문을 옮기지 않았습니다)
   ※ 지문의 lexile / ar 값은 작성자가 추정한 참고값입니다.
   ===================================================================== */
(function () {
  const bank = [];
  const counters = {};
  const AREA_CODE = { phonics: "pho", vocabulary: "voc", grammar: "gra", reading: "rea" };

  // 문제 한 개를 문제은행에 넣고 번호(id)를 자동으로 붙입니다.
  function add(area, level, item) {
    const key = area + level;
    counters[key] = (counters[key] || 0) + 1;
    const id = `${AREA_CODE[area]}-L${level}-${String(counters[key]).padStart(2, "0")}`;
    bank.push({ id, area, level, ...item });
  }

  /* ---------- 문제 만드는 도우미 ---------- */
  // 파닉스: 화면에 크게 보여 줄 글자/단어 (학생이 소리 내어 읽고, 원장님이 ✅/❌ 클릭)
  function phonics(level, skill, word, prompt = "Read this word out loud.") {
    add("phonics", level, { type: "read-aloud", prompt, word, skill });
  }
  // 어휘: 그림(이모지) 보고 단어 고르기
  function vocabPic(level, skill, picture, choices) {
    add("vocabulary", level, { type: "picture-mcq", prompt: "Which word matches the picture?", picture, choices, answer: 0, skill });
  }
  // 어휘: 🔊 소리를 듣고 단어 고르기 (사이트워드)
  function vocabListen(level, skill, sayWord, choices) {
    add("vocabulary", level, { type: "mcq", prompt: "Listen and choose the word.", tts: sayWord, choices, answer: 0, skill });
  }
  // 어휘: 일반 객관식
  function vocab(level, skill, prompt, choices, picture) {
    add("vocabulary", level, { type: picture ? "picture-mcq" : "mcq", prompt, picture, choices, answer: 0, skill });
  }
  // 문법: 빈칸(___)에 알맞은 말 고르기
  function grammar(level, skill, prompt, choices, picture) {
    add("grammar", level, { type: picture ? "picture-mcq" : "mcq", prompt, picture, choices, answer: 0, skill });
  }
  // 독해: 지문 1개 + 문항 여러 개. questions = [ [세부기술, 질문, [정답, 오답, 오답]], ... ]
  let passageNo = 0;
  function passage(level, title, lexile, ar, text, questions) {
    passageNo += 1;
    const p = { id: "P" + String(passageNo).padStart(2, "0"), title, text, lexile, ar };
    for (const [skill, prompt, choices] of questions) {
      add("reading", level, { type: "passage", prompt, choices, answer: 0, skill, passage: p });
    }
  }

  /* =====================================================================
     🔤 PHONICS (소리 내어 읽기)
     레벨 = Journeys 단계. skill 앞의 [J1.4] 같은 표시는 그 소리를 배우는 교재 권입니다.
     ===================================================================== */
  const LETTER = "What sound does this letter make?";
  // L0 · Kindergarten: 알파벳 소리, 짧은 CVC
  phonics(0, "[K] letter sound m", "m", LETTER);
  phonics(0, "[K] letter sound s", "s", LETTER);
  phonics(0, "[K] letter sound t", "t", LETTER);
  phonics(0, "[K] letter sound b", "b", LETTER);
  phonics(0, "[K] letter sound f", "f", LETTER);
  phonics(0, "[K] letter sound p", "p", LETTER);
  phonics(0, "[K] CVC short a", "sat");
  phonics(0, "[K] CVC short a", "map");
  // L1 · Journeys 1.1–1.3 (Lesson 1–15): 단모음, 자음 블렌드, sh/ch/th, CVCe(a, i)
  phonics(1, "[J1.1] short a", "fan");
  phonics(1, "[J1.1] short i", "sit");
  phonics(1, "[J1.1] short e", "web");
  phonics(1, "[J1.1] short u", "bug");
  phonics(1, "[J1.2] blends with r", "crab");
  phonics(1, "[J1.2] blends with l", "flag");
  phonics(1, "[J1.3] digraph ch", "chin");
  phonics(1, "[J1.3] digraph sh", "ship");
  phonics(1, "[J1.3] long a (a_e)", "cake");
  phonics(1, "[J1.3] long i (i_e)", "bike");
  // L2 · Journeys 1.4–1.6 (Lesson 16–30): 장모음 o_e/u_e, ee/ea, ai/ay, oa/ow, 복합어, r-통제모음, oo
  phonics(2, "[J1.4] long o (o_e)", "home");
  phonics(2, "[J1.4] long u (u_e)", "cute");
  phonics(2, "[J1.4] long e (ee)", "feet");
  phonics(2, "[J1.4] vowel pair ai", "rain");
  phonics(2, "[J1.4] vowel pair oa", "boat");
  phonics(2, "[J1.4] compound word", "sunset");
  phonics(2, "[J1.4] short e spelled ea", "bread");
  phonics(2, "[J1.5] r-controlled ar", "park");
  phonics(2, "[J1.5] r-controlled ir", "bird");
  phonics(2, "[J1.6] vowel sound oo", "moon");
  // L3 · Journeys 2.1 (Lesson 1–15): 끝 블렌드, 겹자음, 이중자음, -ed/-ing, 축약형, -es, ee/ea, 장모음 o
  phonics(3, "[J2.1] final blend mp", "stamp");
  phonics(3, "[J2.1] blend + long i", "glide");
  phonics(3, "[J2.1] double consonants", "dress");
  phonics(3, "[J2.1] digraph wh + long i", "white");
  phonics(3, "[J2.1] base word + -ing (drop e)", "hoping");
  phonics(3, "[J2.1] contraction", "didn't");
  phonics(3, "[J2.1] plural -es", "dishes");
  phonics(3, "[J2.1] vowel team ee", "sneeze");
  phonics(3, "[J2.1] vowel pair ai", "stain");
  phonics(3, "[J2.1] long o (ow)", "throw");
  // L4 · Journeys 2.2 (Lesson 16–30): 자음 겹치기 -ed/-ing, igh, y, ar, or/ore, er/ir/ur, ou, 접미사·접두사
  phonics(4, "[J2.2] double consonant + -ing", "hopping");
  phonics(4, "[J2.2] double consonant + -ed", "clapped");
  phonics(4, "[J2.2] long i (igh)", "night");
  phonics(4, "[J2.2] long e spelled y", "sunny");
  phonics(4, "[J2.2] r-controlled ar", "party");
  phonics(4, "[J2.2] r-controlled or", "morning");
  phonics(4, "[J2.2] r-controlled ur", "nurse");
  phonics(4, "[J2.2] vowel sound ou", "cloud");
  phonics(4, "[J2.2] suffix -ful", "helpful");
  phonics(4, "[J2.2] prefix un-", "unlock");
  // L5 · Journeys 3.1 (Lesson 1–15): 2음절, 3자 자음 묶음, kn/wr, ow/ou, aw/al, oi/oy
  phonics(5, "[J3.1] VCCV two syllables", "pumpkin");
  phonics(5, "[J3.1] long i (i_e) two syllables", "invite");
  phonics(5, "[J3.1] long i (igh)", "midnight");
  phonics(5, "[J3.1] three-letter cluster scr", "scratch");
  phonics(5, "[J3.1] silent k (kn)", "knock");
  phonics(5, "[J3.1] silent w (wr)", "wrong");
  phonics(5, "[J3.1] vowel sound ou", "thousand");
  phonics(5, "[J3.1] vowel sound aw", "crawl");
  phonics(5, "[J3.1] vowel sound oi", "choice");
  // L6 · Journeys 3.2 (Lesson 16–30): air/ear, soft g/c, qu, oo, 복합어, 접두사·접미사
  phonics(6, "[J3.2] vowel + r (air)", "stairs");
  phonics(6, "[J3.2] /kw/ qu", "squeeze");
  phonics(6, "[J3.2] soft g", "giant");
  phonics(6, "[J3.2] soft c", "bounce");
  phonics(6, "[J3.2] vowel sound oo (wood)", "crooked");
  phonics(6, "[J3.2] compound word", "homework");
  phonics(6, "[J3.2] suffix -less", "careless");
  phonics(6, "[J3.2] prefix pre-", "preview");
  // L7 · Grade 4 이상: 다음절 학습 어휘
  phonics(7, "[G4] multisyllabic", "adventure");
  phonics(7, "[G4] multisyllabic", "dangerous");
  phonics(7, "[G4] prefix in- + suffix -ible", "invisible");
  phonics(7, "[G4] multisyllabic", "temperature");
  phonics(7, "[G4] multisyllabic", "imagination");
  phonics(7, "[G4] prefix un- + suffix -able", "unbelievable");
  phonics(7, "[G4] ph = /f/", "photograph");
  phonics(7, "[G4] multisyllabic", "electricity");

  /* =====================================================================
     🌼 VOCABULARY (어휘)
     L0~L2는 Journeys 사이트워드(High-Frequency Words) 순서를 따릅니다.
     ===================================================================== */
  // L0 · Kindergarten: 그림 단어, 기초 사이트워드
  vocabPic(0, "[K] picture word: food", "🍎", ["apple", "ball", "egg"]);
  vocabPic(0, "[K] picture word: nature", "☀️", ["sun", "bed", "hat"]);
  vocabPic(0, "[K] picture word: animal", "🐟", ["fish", "cup", "bus"]);
  vocabPic(0, "[K] picture word: vehicle", "🚗", ["car", "cat", "cup"]);
  vocabListen(0, "[K] sight word: the", "the", ["the", "and", "is"]);
  vocabListen(0, "[K] sight word: like", "like", ["like", "look", "little"]);
  vocabListen(0, "[K] sight word: see", "see", ["see", "we", "me"]);
  vocabListen(0, "[K] sight word: my", "my", ["my", "me", "we"]);
  // L1 · Journeys 1.1–1.3 사이트워드 (help, they, friend, said, would, water, know, open …)
  vocabListen(1, "[J1.1] sight word: they", "they", ["they", "then", "the"]);
  vocabListen(1, "[J1.1] sight word: friend", "friend", ["friend", "find", "fried"]);
  vocabListen(1, "[J1.2] sight word: said", "said", ["said", "sad", "sand"]);
  vocabListen(1, "[J1.2] sight word: would", "would", ["would", "world", "wild"]);
  vocab(1, "[J1.1] sight word in context: help", "Can you ___ me carry this bag?", ["help", "sing", "funny"]);
  vocab(1, "[J1.1] sight word in context: many", "I have ___ toys in my box.", ["many", "who", "pull"]);
  vocab(1, "[J1.3] sight word in context: water", "Fish swim in the ___.", ["water", "brown", "never"]);
  vocab(1, "[J1.3] sight word in context: cold", "Put on your hat. It is ___ outside!", ["cold", "blue", "where"]);
  vocab(1, "[J1.3] sight word in context: know", "I ___ how to ride a bike.", ["know", "out", "been"]);
  vocab(1, "[J1.3] sight word in context: open", "Please ___ the door for me.", ["open", "grow", "yellow"]);
  // L2 · Journeys 1.4–1.6 사이트워드 (because, laugh, before, young, together, surprised, enough …)
  vocab(2, "[J1.4] sight word in context: because", "I wore my coat ___ it was cold.", ["because", "around", "light"]);
  vocab(2, "[J1.4] sight word in context: laugh", "The clown was so funny. We all began to ___.", ["laugh", "wash", "carry"]);
  vocab(2, "[J1.4] sight word in context: before", "Wash your hands ___ you eat.", ["before", "under", "maybe"]);
  vocab(2, "[J1.4] sight word in context: mother", "My ___ reads me a story at night.", ["mother", "paper", "ground"]);
  vocab(2, "[J1.5] sight word in context: young", "A puppy is a ___ dog.", ["young", "loudly", "eight"]);
  vocab(2, "[J1.5] sight word in context: together", "We built the tower ___. It was fun to work as a team.", ["together", "nothing", "along"]);
  vocab(2, "[J1.5] sight word in context: night", "The stars come out at ___.", ["night", "noise", "world"]);
  vocab(2, "[J1.6] sight word in context: surprised", "Mia opened the box and saw a puppy! She was so ___.", ["surprised", "studied", "pushed"]);
  vocab(2, "[J1.6] sight word in context: enough", "There is ___ cake for everyone. We each get a piece.", ["enough", "always", "toward"]);
  vocab(2, "[J1.6] sight word in context: above", "The sun is high ___ the trees.", ["above", "near", "once"]);
  // L3 · Journeys 2.1: 반의어·동의어, 접두사 un-/re-, 관용어, 주제어
  vocab(3, "[J2.1] antonyms", "The opposite of 'quiet' is ___.", ["loud", "calm", "slow"]);
  vocab(3, "[J2.1] synonyms (feelings)", "Which word means 'scared'?", ["afraid", "angry", "proud"]);
  vocab(3, "[J2.1] categories", "Rain, snow, and wind are kinds of ___.", ["weather", "food", "clothes"]);
  vocab(3, "[J2.1] antonyms", "The opposite of 'empty' is ___.", ["full", "open", "clean"]);
  vocab(3, "[J2.1] prefix un-", "'Unlock' means ___.", ["to open a lock", "to lock again", "to lock tight"]);
  vocab(3, "[J2.1] prefix re-", "'Redo' means ___.", ["to do again", "to not do", "to do slowly"]);
  vocab(3, "[J2.1] idioms", "Dad said, \"It's raining cats and dogs!\" He means ___.", ["it is raining very hard", "pets are falling from the sky", "it is a sunny day"]);
  vocab(3, "[J2.1] context clues", "Tom was lost, so he used a ___ to find his way.", ["map", "spoon", "pillow"]);
  vocab(3, "[J2.1] science words", "Plants need water and ___ to grow.", ["sunlight", "sugar", "paper"]);
  vocab(3, "[J2.1] word meaning", "Ana felt ___ when her team won. She smiled and cheered.", ["proud", "lonely", "bored"]);
  // L4 · Journeys 2.2: 동형이의어, 접두사 over-, 접미사 -ful, 뜻의 정도(shades of meaning), 주제어
  vocab(4, "[J2.2] people words", "An ___ is a person who writes books.", ["author", "pilot", "coach"]);
  vocab(4, "[J2.2] verb meaning", "Which word means 'to look for'?", ["search", "shout", "share"]);
  vocab(4, "[J2.2] homographs", "In which sentence is 'bat' an animal?", ["The bat flew out of the cave.", "He hit the ball with a bat.", "It is my turn to bat."]);
  vocab(4, "[J2.2] prefix over-", "If a cup 'overflows', the water ___.", ["goes over the top", "stays at the bottom", "freezes into ice"]);
  vocab(4, "[J2.2] suffix -ful", "A 'helpful' friend is ___.", ["full of help", "without help", "helped again"]);
  vocab(4, "[J2.2] shades of meaning", "Which word is the LOUDEST way to speak?", ["shout", "talk", "whisper"]);
  vocab(4, "[J2.2] science words", "A baby frog is called a ___.", ["tadpole", "cub", "chick"]);
  vocab(4, "[J2.2] science words", "A plant takes in water through its ___.", ["roots", "petals", "seeds"]);
  vocab(4, "[J2.2] context clues", "Dex was a loyal dog. He always stayed by his owner's side. 'Loyal' means ___.", ["faithful", "noisy", "sleepy"]);
  vocab(4, "[J2.2] antonyms", "The opposite of 'ancient' is ___.", ["new", "old", "large"]);
  // L5 · Journeys 3.1: 동의어, 문맥 속 뜻 추론
  vocab(5, "[J3.1] synonyms", "Which word means the same as 'enormous'?", ["huge", "tiny", "thin"]);
  vocab(5, "[J3.1] context clues", "Mia was exhausted after the long race. She wanted to sleep. 'Exhausted' means ___.", ["very tired", "very happy", "very hungry"]);
  vocab(5, "[J3.1] synonyms", "Which word means the same as 'begin'?", ["start", "finish", "stay"]);
  vocab(5, "[J3.1] context clues", "The path was so narrow that only one person could walk on it. 'Narrow' means ___.", ["not wide", "very long", "very dark"]);
  vocab(5, "[J3.1] science words", "A scientist does an ___ to test an idea.", ["experiment", "excuse", "envelope"]);
  vocab(5, "[J3.1] antonyms", "Which word means the opposite of 'generous'?", ["selfish", "kind", "brave"]);
  vocab(5, "[J3.1] context clues", "Ben was curious about the box. He wanted to know what was inside. 'Curious' means ___.", ["wanting to know", "feeling sleepy", "feeling angry"]);
  vocab(5, "[J3.1] synonyms", "Which word means the same as 'repair'?", ["fix", "break", "carry"]);
  // L6 · Journeys 3.2: 접두사 pre-/re-/bi-/un-, 접미사 -less/-ly/-er, 학습 어휘
  vocab(6, "[J3.2] prefix pre-", "'Preheat the oven' means to heat it ___.", ["before cooking", "after cooking", "two times"]);
  vocab(6, "[J3.2] prefix bi-", "A 'bicycle' has ___ wheels.", ["two", "three", "four"]);
  vocab(6, "[J3.2] prefix re-", "'Reread' means ___.", ["read again", "not read", "read slowly"]);
  vocab(6, "[J3.2] suffix -less", "A 'careless' person is ___.", ["not careful", "very careful", "careful again"]);
  vocab(6, "[J3.2] suffix -ly", "In 'She smiled happily,' the word 'happily' tells ___.", ["how she smiled", "when she smiled", "where she smiled"]);
  vocab(6, "[J3.2] suffix -er", "teach + ___ = a person who teaches", ["-er", "-ful", "-ly"]);
  vocab(6, "[J3.2] academic word", "An animal's 'habitat' is ___.", ["the place where it lives", "the food it eats", "the sound it makes"]);
  vocab(6, "[J3.2] academic word", "To 'predict' means to ___.", ["guess what will happen", "remember what happened", "explain a word"]);
  // L7 · Grade 4 이상
  vocab(7, "[G4] root vis", "Which word means 'able to be seen'?", ["visible", "invisible", "visitor"]);
  vocab(7, "[G4] academic word", "To 'compare' two things means to ___.", ["find how they are alike and different", "put them away", "make them bigger"]);
  vocab(7, "[G4] context clues", "The desert is so arid that few plants can grow there. 'Arid' means ___.", ["very dry", "very cold", "very crowded"]);
  vocab(7, "[G4] academic word", "A 'biography' is a book about ___.", ["a real person's life", "an imaginary world", "how to cook food"]);
  vocab(7, "[G4] word forms", "The noun form of 'decide' is ___.", ["decision", "decided", "decisive"]);
  vocab(7, "[G4] academic word", "To 'transport' something means to ___.", ["carry it from one place to another", "build it again", "break it into pieces"]);
  vocab(7, "[G4] antonyms", "Which word means the opposite of 'scarce'?", ["plentiful", "rare", "tiny"]);
  vocab(7, "[G4] context clues", "Scientists observed the volcano for many years. 'Observed' means ___.", ["watched carefully", "climbed quickly", "ignored"]);

  /* =====================================================================
     🌿 GRAMMAR (문법) — Journeys 문법 순서를 따릅니다.
     ===================================================================== */
  // L0 · Kindergarten
  grammar(0, "[K] article an", "This is ___ apple.", ["an", "a", "two"], "🍎");
  grammar(0, "[K] article a", "This is ___ dog.", ["a", "an", "two"], "🐶");
  grammar(0, "[K] this (singular)", "___ is a cat.", ["This", "These", "Those"], "🐱");
  grammar(0, "[K] be verb: you are", "You ___ my friend.", ["are", "am", "is"]);
  grammar(0, "[K] be verb: it is", "It ___ red.", ["is", "am", "are"], "🔴");
  grammar(0, "[K] article an", "I have ___ egg.", ["an", "a", "two"], "🥚");
  grammar(0, "[K] possessive my", "Hello! ___ name is Mia.", ["My", "I", "Me"]);
  grammar(0, "[K] plural -s", "I see two ___.", ["dogs", "dog", "a dog"], "🐶🐶");
  // L1 · Journeys 1.1–1.3: 명사, 소유격 's, 동작 동사, 형용사, 동사 -s, 문장 부호, 고유명사, 명령문
  grammar(1, "[J1.1] possessive noun 's", "This is the ___ bone.", ["dog's", "dogs", "dog"], "🐶🦴");
  grammar(1, "[J1.1] action verbs", "Which word is an action?", ["jump", "blue", "hat"]);
  grammar(1, "[J1.1] adjectives (size)", "An elephant is very ___.", ["big", "run", "sing"], "🐘");
  grammar(1, "[J1.2] verbs with -s", "The cat ___ milk.", ["drinks", "drink", "drinking"], "🐱🥛");
  grammar(1, "[J1.2] verbs without -s", "The ducks ___ in the pond.", ["swim", "swims", "swimming"], "🦆🦆");
  grammar(1, "[J1.2] nouns (places)", "Which word names a place?", ["park", "run", "happy"]);
  grammar(1, "[J1.2] plural -es", "There are three ___.", ["boxes", "boxs", "box"], "📦📦📦");
  grammar(1, "[J1.3] proper nouns", "Which one is written correctly?", ["I live on Oak Street.", "i live on oak street.", "I live on oak street."]);
  grammar(1, "[J1.3] commands", "Which sentence is a command?", ["Pick up your toys.", "I like my toys.", "Do you like toys?"]);
  grammar(1, "[J1.3] be verb: they are", "They ___ my friends.", ["are", "is", "am"]);
  // L2 · Journeys 1.4–1.6: 의문문, 복합문, 날짜 대문자, 미래(will/going to), 전치사, 대명사, I/me, 과거, was/were
  grammar(2, "[J1.4] question words", "___ do you live? I live in Seoul.", ["Where", "What", "Who"]);
  grammar(2, "[J1.4] questions", "Which sentence is a question?", ["Can you swim?", "I can swim.", "Swim to me."]);
  grammar(2, "[J1.4] compound sentences", "I wanted to play outside, ___ it was raining.", ["but", "and", "or"]);
  grammar(2, "[J1.4] months and days", "Which one is written correctly?", ["My birthday is in May.", "my birthday is in may.", "My birthday is in may."]);
  grammar(2, "[J1.4] future with will", "Tomorrow, we ___ go to the zoo.", ["will", "were", "did"]);
  grammar(2, "[J1.4] future with going to", "Look at the dark clouds! It is going to ___.", ["rain", "rains", "rained"]);
  grammar(2, "[J1.4] prepositions", "I put my books ___ my bag.", ["in", "at", "of"]);
  grammar(2, "[J1.5] subject pronouns", "Lily likes to paint. ___ paints every day.", ["She", "He", "They"]);
  grammar(2, "[J1.5] pronouns I and me", "Mom gave the cookies to Tom and ___.", ["me", "I", "my"]);
  grammar(2, "[J1.5] past tense -ed", "Yesterday, I ___ soccer with my friends.", ["played", "play", "playing"]);
  grammar(2, "[J1.6] was / were", "The kids ___ at the park yesterday.", ["were", "was", "is"]);
  // L3 · Journeys 2.1: 주어·서술어, 문장 종류, 단수·복수, 집합명사, 고유명사, 동사 시제, 복합문, 따옴표
  grammar(3, "[J2.1] subjects", "What is the subject? \"My brother reads a book.\"", ["My brother", "reads", "a book"]);
  grammar(3, "[J2.1] plural -es", "After dinner, we washed all the ___.", ["dishes", "dishs", "dish"]);
  grammar(3, "[J2.1] irregular plurals", "I saw three ___ in the barn.", ["mice", "mouses", "mouse"]);
  grammar(3, "[J2.1] collective nouns", "A ___ of birds flew over the lake.", ["flock", "pack", "bunch"]);
  grammar(3, "[J2.1] proper nouns", "Which one is written correctly?", ["We visited Busan in July.", "we visited busan in july.", "We visited busan in July."]);
  grammar(3, "[J2.1] verbs in the present", "My dad ___ to work every day.", ["drives", "drive", "driving"]);
  grammar(3, "[J2.1] verbs in the future", "Next week, Ana ___ her grandma.", ["will visit", "visited", "visits"]);
  grammar(3, "[J2.1] compound sentences", "Which one is a compound sentence?", ["I ran fast, and I won the race.", "I ran fast.", "Running very fast."]);
  grammar(3, "[J2.1] quotation marks", "Which one is written correctly?", ["\"I like pie,\" said Max.", "\"I like pie, said Max.\"", "I like pie,\" said Max."]);
  grammar(3, "[J2.1] future will", "Tomorrow, I ___ visit my grandma.", ["will", "was", "did"]);
  // L4 · Journeys 2.2: 대명사, 비교급·최상급, 불규칙 과거, has/have, 부사, 줄임말, 접속사
  grammar(4, "[J2.2] comparative -er", "An elephant is ___ than a dog.", ["bigger", "big", "biggest"]);
  grammar(4, "[J2.2] superlative -est", "She is the ___ runner in our class.", ["fastest", "faster", "fast"]);
  grammar(4, "[J2.2] irregular past", "Yesterday we ___ a rainbow.", ["saw", "seed", "see"]);
  grammar(4, "[J2.2] irregular past", "Max ___ to school late this morning.", ["came", "comed", "come"]);
  grammar(4, "[J2.2] has / have", "She ___ two brothers.", ["has", "have", "having"]);
  grammar(4, "[J2.2] adverbs", "The turtle walked ___.", ["slowly", "slow", "slower"], "🐢");
  grammar(4, "[J2.2] object pronouns", "Grandpa called Tom and Ana. He called ___.", ["them", "they", "their"]);
  grammar(4, "[J2.2] abbreviations", "What is the short way to write 'Doctor'?", ["Dr.", "Do.", "Dc."]);
  grammar(4, "[J2.2] conjunction so", "It was raining, ___ we stayed inside.", ["so", "but", "or"]);
  grammar(4, "[J2.2] conjunction or", "Do you want milk ___ juice?", ["or", "but", "so"]);
  // L5 · Journeys 3.1
  grammar(5, "[J3.1] comparative -ier", "My bag is ___ than yours.", ["heavier", "heavy", "heaviest"]);
  grammar(5, "[J3.1] superlative -est", "This is the ___ day of the year.", ["hottest", "hotter", "hot"]);
  grammar(5, "[J3.1] conjunction because", "I wore a coat ___ it was cold.", ["because", "but", "or"]);
  grammar(5, "[J3.1] conjunction when", "___ I got home, I ate a snack.", ["When", "But", "Or"]);
  grammar(5, "[J3.1] possessive pronoun hers", "This book is not mine. It is ___.", ["hers", "her", "she"]);
  grammar(5, "[J3.1] possessive pronoun ours", "That red bike is ___. We bought it yesterday.", ["ours", "our", "us"]);
  grammar(5, "[J3.1] abstract nouns", "Which word names a feeling or an idea?", ["friendship", "table", "river"]);
  grammar(5, "[J3.1] subject-verb agreement", "The girls in my class ___ soccer after school.", ["play", "plays", "playing"]);
  // L6 · Journeys 3.2: 불규칙 비교, 조동사, 소유격 복수, 불규칙 과거, 접속사, 쉼표
  grammar(6, "[J3.2] irregular comparison", "This pizza is ___ than the one we had last week.", ["better", "gooder", "best"]);
  grammar(6, "[J3.2] plural possessive", "The ___ coats are on the hooks. (more than one student)", ["students'", "student's", "students"]);
  grammar(6, "[J3.2] irregular past", "Sam ___ his lunch to school.", ["brought", "bringed", "brung"]);
  grammar(6, "[J3.2] modal should", "You ___ wear a helmet when you ride a bike.", ["should", "are", "does"]);
  grammar(6, "[J3.2] modal must", "We ___ be quiet in the library. It's a rule.", ["must", "did", "were"]);
  grammar(6, "[J3.2] conjunction while", "I read a book ___ I waited for the bus.", ["while", "because", "or"]);
  grammar(6, "[J3.2] commas in addresses", "Which one is written correctly?", ["Seoul, Korea", "Seoul Korea,", "Seoul; Korea"]);
  grammar(6, "[J3.2] adverbs that compare", "Jin runs ___ than his brother.", ["faster", "fastest", "more fast"]);
  // L7 · Grade 4 이상
  grammar(7, "[G4] present perfect", "I have ___ this book three times.", ["read", "reading", "reads"]);
  grammar(7, "[G4] present perfect", "She has ___ in Seoul since 2020.", ["lived", "live", "living"]);
  grammar(7, "[G4] relative pronoun who", "The boy ___ won the race is my brother.", ["who", "which", "where"]);
  grammar(7, "[G4] relative pronoun which", "This is the book ___ I told you about.", ["which", "who", "where"]);
  grammar(7, "[G4] present perfect question", "___ you ever seen a whale?", ["Have", "Did", "Are"]);
  grammar(7, "[G4] first conditional", "If it ___ tomorrow, we will stay home.", ["rains", "will rain", "rained"]);
  grammar(7, "[G4] passive voice", "This letter ___ by my grandmother long ago.", ["was written", "wrote", "is writing"]);
  grammar(7, "[G4] conjunction although", "___ it was raining, we played outside.", ["Although", "Because", "So"]);

  /* =====================================================================
     📖 READING — 레벨당 지문 2개 이상 × 3문항 (모두 창작 지문)
     ===================================================================== */
  // ---------- L1 · Journeys 1.1–1.3 (BR, AR 약 0.6~0.8): 단모음·블렌드 위주의 짧은 글 ----------
  passage(1, "Pam and the Bug", "BR80L", 0.6,
    "Pam sat on a mat. A bug sat on the mat, too. The bug was red with black spots. " +
    "Pam said, \"Hop, bug, hop!\" The bug did not hop. It ran up a big log. " +
    "Pam ran to the log. \"Come back, bug!\" she said. The bug did not come back. It went to its nest.",
    [
      ["literal detail", "What color was the bug?", ["red with black spots", "blue with white spots", "all black", "green"]],
      ["literal detail", "Where did the bug go first?", ["up a big log", "into a cup", "under a rock", "on a hat"]],
      ["sequence", "What did Pam say first?", ["\"Hop, bug, hop!\"", "\"Come back, bug!\"", "\"I like you, bug!\"", "\"Go to bed, bug!\""]]
    ]);
  passage(1, "Ted's Ship", "BR20L", 0.8,
    "Ted has a toy ship. He takes it to the pond with Dad. The ship is red and white. " +
    "Ted sets it on the water. Then a big wind comes. The ship goes far, far away! " +
    "Dad gets a long stick. He helps Ted get the ship back. Ted is glad.",
    [
      ["literal detail", "Who goes to the pond with Ted?", ["Dad", "Mom", "his friend", "his dog"]],
      ["cause and effect", "What makes the ship go far away?", ["a big wind", "a fish", "a duck", "a long stick"]],
      ["character feeling", "How does Ted feel at the end?", ["glad", "sad", "mad", "sleepy"]]
    ]);

  // ---------- L4 · Journeys 2.2 (약 450L, AR 약 2.5) ----------
  passage(4, "Kai's Kite", "460L", 2.5,
    "Kai and his grandpa made a kite out of paper and thin sticks. They painted a bright orange fish on it. " +
    "On Saturday, they took the kite to the hill near the river. At first, the wind was too weak, " +
    "and the kite kept falling to the ground. Kai felt like giving up. " +
    "\"Let's wait a little,\" said Grandpa. \"The wind usually gets stronger in the afternoon.\" " +
    "They ate their sandwiches and waited. Soon the grass began to bend, and the trees started to sway. " +
    "Kai ran down the hill, and the orange fish rose high into the sky. " +
    "\"It looks like it's swimming in the clouds!\" Kai shouted.",
    [
      ["cause and effect", "Why did the kite keep falling at first?", ["The wind was too weak.", "The kite was broken.", "Kai let go of the string.", "It started to rain."]],
      ["inference", "Which clue showed that the wind was getting stronger?", ["The grass began to bend.", "Kai ate a sandwich.", "Grandpa sat down.", "The kite was orange."]],
      ["theme", "What lesson can we learn from this story?", ["Sometimes you need to be patient.", "Kites are easy to make.", "Fish can swim in the sky.", "It is better to fly kites alone."]]
    ]);
  passage(4, "How Do Penguins Stay Warm?", "480L", 2.6,
    "Emperor penguins live in Antarctica, one of the coldest places on Earth. How do they stay warm? " +
    "First, penguins have a thick layer of fat under their skin. The fat works like a warm blanket. " +
    "Second, their feathers are packed close together, so cold wind cannot get through. " +
    "When storms come, penguins also huddle. Hundreds of them stand close together in a big group. " +
    "The penguins take turns standing in the middle, where it is warmest. " +
    "Then they move to the outside so others can warm up. By working together, the whole group survives the winter.",
    [
      ["main idea", "What is this text mainly about?", ["How penguins stay warm in the cold", "What penguins like to eat", "How to travel to Antarctica", "Why penguins cannot fly"]],
      ["vocabulary in context", "What does 'huddle' mean in this text?", ["stand close together in a group", "swim very fast", "dig a hole in the snow", "sleep alone"]],
      ["inference", "Why do the penguins take turns in the middle?", ["So every penguin can get warm", "To find more food", "To play a game", "To hide from people"]]
    ]);

  // ---------- L6 · Journeys 3.2 (약 650L, AR 약 3.5) ----------
  passage(6, "Hana's Volcano", "640L", 3.5,
    "For weeks, Hana had worked on her science fair project: a model volcano that would erupt with foamy red \"lava.\" " +
    "She had tested the mixture of baking soda and vinegar at home, and it had worked every time. " +
    "On the morning of the fair, however, Hana discovered that her little brother had used the last of the vinegar to clean his paintbrushes. " +
    "Her stomach sank. The judges would arrive in two hours. " +
    "Instead of panicking, Hana made a list of other liquids that might react with baking soda. " +
    "Lemon juice is sour and acidic, like vinegar, so she asked the cafeteria cook if she could borrow some. " +
    "When the judges came by, the volcano bubbled over just as she had hoped. " +
    "Hana explained what had gone wrong and how she had solved it. " +
    "The judges were impressed, not only by the volcano but also by her quick thinking.",
    [
      ["problem and solution", "What problem did Hana have on the morning of the fair?", ["The vinegar was all gone.", "Her volcano was broken.", "The judges came too early.", "She forgot the baking soda."]],
      ["inference", "Why did Hana choose lemon juice?", ["It is acidic, like vinegar.", "It smells nice.", "It is red like lava.", "The cook told her to use it."]],
      ["theme", "Why were the judges impressed?", ["Hana solved a problem by thinking calmly.", "Her volcano was the biggest one.", "She used the most vinegar.", "Her brother helped her."]]
    ]);
  passage(6, "Seeing with Sound", "680L", 3.7,
    "Most bats hunt at night, when it is too dark to see well. So how do they find tiny insects in the air? " +
    "Many bats use a special skill called echolocation. As a bat flies, it makes high squeaking sounds, " +
    "most of them too high for people to hear. These sounds travel through the air until they hit an object, " +
    "such as a moth or a tree branch. Then the sounds bounce back to the bat as echoes. " +
    "By listening carefully to the echoes, the bat can tell how far away the object is, how big it is, " +
    "and even which way it is moving. Echolocation is so exact that some bats can sense an object as thin as a human hair. " +
    "Scientists have studied bats to design tools, such as special canes that help people who are blind sense what is ahead of them.",
    [
      ["main idea", "What is this text mainly about?", ["How bats use sound to find things in the dark", "Why bats sleep during the day", "What moths like to eat", "How people hear high sounds"]],
      ["vocabulary in context", "What are 'echoes' in this text?", ["sounds that bounce back", "very bright lights", "small flying insects", "high tree branches"]],
      ["author's purpose", "Why does the author mention canes for people who are blind?", ["To show how studying bats can help people", "To explain what bats eat", "To describe how a moth flies", "To prove that bats cannot see"]]
    ]);

  // ---------- L0 (BR, AR 약 0.3) ----------
  passage(0, "My Cat", "BR100L", 0.3,
    "I have a cat. My cat is big. My cat is gray. My cat can jump. My cat likes to nap in the sun.",
    [
      ["literal detail", "What color is the cat?", ["gray", "black", "white", "brown"]],
      ["literal detail", "What can the cat do?", ["jump", "swim", "read", "sing"]],
      ["literal detail", "Where does the cat nap?", ["in the sun", "in a box", "in the bus", "in the bed"]]
    ]);
  passage(0, "At the Park", "BR50L", 0.4,
    "Sam goes to the park. He sees a red ball. He kicks the ball. The ball goes up, up, up! Sam is happy.",
    [
      ["literal detail", "What color is the ball?", ["red", "blue", "green", "yellow"]],
      ["literal detail", "What does Sam do with the ball?", ["He kicks it.", "He eats it.", "He hides it.", "He throws it."]],
      ["character feeling", "How does Sam feel?", ["happy", "sad", "angry", "sleepy"]]
    ]);

  // ---------- L2 (약 150L, AR 약 1.0) ----------
  passage(2, "The Little Seed", "160L", 1.0,
    "Lily put a little seed in a pot. She gave it water every day. The pot sat by the window in the sun. " +
    "One day, Lily saw a tiny green leaf. \"My seed is growing!\" she said. " +
    "Soon the plant had a yellow flower. Lily was very proud.",
    [
      ["literal detail", "What did Lily give the seed every day?", ["water", "milk", "juice", "sun"]],
      ["literal detail", "Where was the pot?", ["by the window", "under the bed", "in the car", "in the garden"]],
      ["sequence", "What grew at the end of the story?", ["a yellow flower", "a red apple", "a tall tree", "a tiny green leaf"]]
    ]);
  passage(2, "A Rainy Day", "140L", 1.1,
    "It was a rainy day. Ben could not play outside. He was sad. Then Mom had an idea. " +
    "\"Let's build a fort!\" she said. They used chairs and blankets. " +
    "Ben and Mom read books inside the fort. \"Rainy days are fun!\" said Ben.",
    [
      ["cause and effect", "Why couldn't Ben play outside?", ["It was raining.", "He was sick.", "It was night.", "Mom said no."]],
      ["literal detail", "What did they use to build the fort?", ["chairs and blankets", "boxes and tape", "sticks and rocks", "books and pillows"]],
      ["character change", "How did Ben feel at the end?", ["He had fun.", "He was still sad.", "He was angry.", "He was scared."]]
    ]);

  // ---------- L3 (약 350L, AR 약 2.0) ----------
  passage(3, "The Lost Mitten", "340L", 2.0,
    "Mina had a pair of blue mittens. Her grandma made them for her birthday. " +
    "One cold afternoon, Mina came home from school with only one mitten. " +
    "She looked in her backpack. She looked in her coat pockets. The other mitten was gone. " +
    "The next morning, Mina walked to school slowly. She looked at the ground the whole way. " +
    "Near the school gate, she saw something blue on a bench. It was her mitten! " +
    "Someone had found it and put it there so she could see it. " +
    "Mina smiled. She decided to help others find lost things, too.",
    [
      ["literal detail", "Who made Mina's mittens?", ["her grandma", "her teacher", "her friend", "her mom"]],
      ["sequence", "What did Mina do first when she got home?", ["She looked in her backpack.", "She walked to school.", "She sat on a bench.", "She looked in her coat pockets."]],
      ["inference", "Why did someone put the mitten on the bench?", ["So Mina could find it", "Because it was dirty", "To keep it for themselves", "Because Mina left it there"]]
    ]);
  passage(3, "Busy Bees", "380L", 2.2,
    "Bees are small, but they do a big job. Bees fly from flower to flower. " +
    "They drink a sweet juice called nectar. When a bee visits a flower, yellow powder sticks to its legs. " +
    "This powder is called pollen. The bee carries the pollen to the next flower. " +
    "This helps plants make seeds and fruit. Without bees, we would have fewer apples and berries. " +
    "Bees also use nectar to make honey. They keep the honey in their hive to eat in winter.",
    [
      ["main idea", "What is this text mostly about?", ["How bees help plants and make honey", "How to build a hive", "Why apples are red", "What flowers smell like"]],
      ["vocabulary in context", "What is pollen?", ["a yellow powder on flowers", "a sweet drink", "a kind of fruit", "a bee's home"]],
      ["cause and effect", "What would happen without bees?", ["We would have fewer apples and berries.", "Flowers would grow bigger.", "It would rain more.", "Bees would make more honey."]]
    ]);

  // ---------- L5 (약 550L, AR 약 3.0) ----------
  passage(5, "The Class Garden", "540L", 3.0,
    "In the spring, Ms. Park's class planted a garden behind the school. " +
    "Each student chose one vegetable to take care of. Jun picked tomatoes because they were his favorite. " +
    "Every morning before class, Jun checked his plants. He pulled out weeds and gave the soil a drink. " +
    "In the middle of June, a heavy storm hit the town. The wind blew so hard that two tomato plants fell over. " +
    "Jun felt terrible when he saw them. Instead of giving up, he found some wooden sticks and soft string. " +
    "He tied each plant to a stick so it could stand tall again. " +
    "By July, the plants were full of bright red tomatoes. Jun shared them with the whole class, " +
    "and Ms. Park said his patience had paid off.",
    [
      ["literal detail", "Why did Jun choose tomatoes?", ["They were his favorite.", "Ms. Park told him to.", "They grow the fastest.", "He wanted to win a prize."]],
      ["problem and solution", "How did Jun fix the plants after the storm?", ["He tied them to sticks.", "He planted new seeds.", "He moved them inside.", "He pulled out the weeds."]],
      ["character trait", "Which word best describes Jun?", ["patient", "lazy", "careless", "bossy"]]
    ]);
  passage(5, "Owls: Hunters of the Night", "580L", 3.2,
    "Most birds sleep at night, but owls are wide awake. Owls are nocturnal, which means they are active at night. " +
    "They have special body parts that help them hunt in the dark. " +
    "First, owls have very large eyes that let in a lot of light. They can see well even when it is almost dark. " +
    "Second, owls have excellent hearing. Some owls can hear a mouse moving under the snow! " +
    "Third, an owl's feathers are soft at the edges, so it can fly almost silently. " +
    "Its prey does not hear it coming. Because of these amazing features, owls are some of the best hunters in the animal world.",
    [
      ["vocabulary in context", "What does 'nocturnal' mean?", ["active at night", "living in snow", "flying very fast", "having large eyes"]],
      ["text structure", "How many special features does the author explain?", ["three", "two", "five", "four"]],
      ["cause and effect", "Why can owls fly almost silently?", ["Their feathers are soft at the edges.", "They have large eyes.", "They only fly in snow.", "They can hear very well."]]
    ]);

  // ---------- L7 (약 720L, AR 약 4.0) ----------
  passage(7, "The Bridge Builders", "700L", 4.0,
    "Every year, Maple Elementary held a contest to build the strongest bridge using only paper and tape. " +
    "Hana and her partner, Leo, had very different ideas. Leo wanted to make a long, flat bridge that looked impressive. " +
    "Hana wanted to roll the paper into tight tubes, because she had read that tubes are stronger than flat sheets. " +
    "At first, they argued, and neither of them would listen. " +
    "Finally, their teacher suggested that they test both ideas before deciding. " +
    "Leo's flat bridge looked beautiful, but it bent under the weight of just three coins. " +
    "Hana's tube bridge held twenty coins, but it was too short to cross the gap between the desks. " +
    "Then Leo had an idea: \"What if we use your tubes, but make the bridge as long as mine?\" " +
    "Together, they built a long bridge made of rolled tubes. On contest day, it held forty-two coins and won first place. " +
    "Hana realized that their argument had actually helped them, because combining their ideas made something better than either one alone.",
    [
      ["literal detail", "Why did Hana want to use paper tubes?", ["She read that tubes are stronger.", "Tubes are easier to tape.", "Leo asked her to.", "Tubes look more beautiful."]],
      ["sequence", "What happened right after they tested both ideas?", ["Leo suggested combining them.", "They won the contest.", "They stopped working together.", "Hana's bridge bent under three coins."]],
      ["theme", "What is the main lesson of the story?", ["Working together can create better ideas.", "Paper is a weak material.", "Winning is the most important thing.", "Always trust only your own idea."]]
    ]);
  passage(7, "Why Do Leaves Change Color?", "750L", 4.2,
    "In the fall, many trees turn bright red, orange, and yellow. But where do these colors come from? " +
    "During spring and summer, leaves are filled with a green substance called chlorophyll. " +
    "Chlorophyll helps the tree use sunlight to make food. It is so plentiful that its green color hides other colors in the leaf. " +
    "As fall arrives, the days become shorter and there is less sunlight. Trees begin to stop making food and prepare to rest for the winter. " +
    "As the chlorophyll breaks down, the green fades away. Now the yellow and orange colors, which were there all along, can finally be seen. " +
    "Some trees, such as maples, also make new red colors in the fall. " +
    "Eventually the leaves dry out and drop to the ground, and the tree waits for spring.",
    [
      ["main idea", "What is the main idea of this text?", ["Leaves change color when chlorophyll breaks down in fall.", "Maple trees are the most beautiful trees.", "Trees need water in the winter.", "Leaves fall because the wind blows."]],
      ["vocabulary in context", "In this text, 'plentiful' means ___.", ["there is a lot of it", "it is very colorful", "it is hard to find", "it is very old"]],
      ["inference", "Why can we see yellow and orange only in the fall?", ["The green color no longer hides them.", "Trees paint new colors every fall.", "The sun turns leaves yellow.", "Yellow leaves grow only in fall."]]
    ]);

  // ---------- L7 (약 850L, AR 약 4.8) ----------
  passage(7, "The Night of the Comet", "840L", 4.8,
    "For weeks, the news had been talking about a comet that would pass close to Earth for the first time in seventy years. " +
    "Daniel had marked the date on his calendar with a giant star. His grandfather had seen the same comet as a boy, " +
    "and he often described its glowing tail stretching across the sky like a brushstroke of silver paint. " +
    "On the big night, however, thick clouds rolled in from the west. Daniel stared out the window, disappointed, " +
    "as the sky grew darker and darker without a single star. " +
    "Around midnight, his grandfather knocked softly on his door. \"Get your jacket,\" he whispered. \"I checked the weather map. " +
    "The clouds are clearer near the lake.\" They drove twenty minutes in silence. When they reached the shore, " +
    "a narrow gap had opened in the clouds. There, just above the water, was the comet, its tail shimmering exactly as Grandpa had described. " +
    "Daniel didn't say anything for a long time. Finally, he turned to his grandfather and said, " +
    "\"Now we've both seen it.\" Grandpa smiled and squeezed his shoulder. " +
    "Daniel understood that the memory they shared was even more special than the comet itself.",
    [
      ["literal detail", "Why was Daniel disappointed at first?", ["Clouds covered the sky.", "He missed the date.", "His grandfather was asleep.", "The comet was too far away."]],
      ["figurative language", "The comet's tail is compared to ___.", ["a brushstroke of silver paint", "a river of water", "a burning candle", "a shooting star"]],
      ["theme", "What does Daniel realize at the end?", ["Sharing the moment with Grandpa mattered most.", "Comets are dangerous to watch.", "Weather maps are always wrong.", "He should have stayed home."]]
    ]);
  passage(7, "The Great Monarch Journey", "870L", 5.0,
    "Every autumn, millions of monarch butterflies begin one of the most remarkable journeys in the animal kingdom. " +
    "Monarchs living in the northern United States and Canada fly as far as 4,000 kilometers south to the mountain forests of central Mexico. " +
    "Scientists are still amazed by this migration, because no single butterfly has ever made the trip before. " +
    "The monarchs that fly south are the great-great-grandchildren of the butterflies that left Mexico the previous spring. " +
    "Researchers believe monarchs use the position of the sun, along with a kind of internal compass, to find their way. " +
    "Once they arrive, the butterflies cluster together on fir trees by the thousands, keeping warm through the winter. " +
    "Unfortunately, monarch populations have declined in recent decades. Milkweed, the only plant monarch caterpillars can eat, " +
    "has disappeared from many fields. To help, people across North America are planting milkweed in gardens and schoolyards, " +
    "creating a chain of 'butterfly stops' along the migration route.",
    [
      ["main idea", "What is this text mainly about?", ["The long migration of monarchs and how people help them", "How to grow a garden in Mexico", "Why caterpillars eat leaves", "Why butterflies are orange"]],
      ["inference", "Why are scientists amazed by the migration?", ["The butterflies have never made the trip before.", "Monarchs fly only at night.", "The butterflies are very large.", "They travel faster than birds."]],
      ["author's purpose", "Why does the author mention milkweed?", ["To explain one way people can help monarchs", "To describe what the trees in Mexico look like", "To show that monarchs eat many plants", "To explain how monarchs find their way"]]
    ]);

  window.QUESTION_BANK = bank;
  window.QUESTION_BANK_VERSION = 3;
})();
