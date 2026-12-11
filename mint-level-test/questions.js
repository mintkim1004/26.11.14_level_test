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

   ※ 단계 배치는 원장님이 주신 Journeys Reader's Notebook Grade 1–4 전체(각 30과)와 Student Book의
     Lesson별 학습 내용(파닉스 규칙, 사이트워드, 어휘 전략, 문법 주제)을 기준으로 했습니다.
     skill 끝의 (L24) 같은 표시는 그 내용이 나오는 Lesson 번호입니다.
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
  phonics(1, "[J1.1] short a (L1)", "fan");
  phonics(1, "[J1.1] short i (L2)", "sit");
  phonics(1, "[J1.1] short e (L4)", "web");
  phonics(1, "[J1.1] short u (L5)", "bug");
  phonics(1, "[J1.2] blends with r (L7)", "crab");
  phonics(1, "[J1.2] blends with l (L8)", "flag");
  phonics(1, "[J1.3] digraph ch (L12)", "chin");
  phonics(1, "[J1.3] digraph sh (L13)", "ship");
  phonics(1, "[J1.3] long a (a_e) (L14)", "cake");
  phonics(1, "[J1.3] long i (i_e) (L15)", "bike");
  // L2 · Journeys 1.4–1.6 (Lesson 16–30): 장모음 o_e/u_e, ee/ea, ai/ay, oa/ow, 복합어, r-통제모음, oo
  phonics(2, "[J1.4] long o (o_e) (L16)", "home");
  phonics(2, "[J1.4] long u (u_e) (L16)", "cute");
  phonics(2, "[J1.4] long e (ee) (L17)", "feet");
  phonics(2, "[J1.4] vowel pair ai (L18)", "rain");
  phonics(2, "[J1.4] vowel pair oa (L19)", "boat");
  phonics(2, "[J1.4] compound word (L20)", "sunset");
  phonics(2, "[J1.4] short e spelled ea (L20)", "bread");
  phonics(2, "[J1.5] r-controlled ar (L21)", "park");
  phonics(2, "[J1.5] r-controlled ir (L22)", "bird");
  phonics(2, "[J1.5] vowel sound oo (moon) (L24)", "moon");
  // L3 · Journeys 2.1 (Lesson 1–15): 끝 블렌드, 겹자음, 이중자음, -ed/-ing, 축약형, -es, ee/ea, 장모음 o
  phonics(3, "[J2.1] final blend mp (L6)", "stamp");
  phonics(3, "[J2.1] blend + long i (L5)", "glide");
  phonics(3, "[J2.1] double consonants (L7)", "dress");
  phonics(3, "[J2.1] digraph wh + long i (L8)", "white");
  phonics(3, "[J2.1] base word + -ing (drop e) (L9)", "hoping");
  phonics(3, "[J2.1] contraction (L10)", "didn't");
  phonics(3, "[J2.1] plural -es (L11)", "dishes");
  phonics(3, "[J2.1] vowel team ee (L13)", "sneeze");
  phonics(3, "[J2.1] vowel pair ai (L12)", "stain");
  phonics(3, "[J2.1] long o (ow) (L14)", "throw");
  // L4 · Journeys 2.2 (Lesson 16–30): 자음 겹치기 -ed/-ing, igh, y, ar, or/ore, er/ir/ur, ou, 접미사·접두사
  phonics(4, "[J2.2] double consonant + -ing (L16)", "hopping");
  phonics(4, "[J2.2] double consonant + -ed (L16)", "clapped");
  phonics(4, "[J2.2] long i (igh) (L17)", "night");
  phonics(4, "[J2.2] long e spelled y (L18)", "sunny");
  phonics(4, "[J2.2] r-controlled ar (L19)", "party");
  phonics(4, "[J2.2] r-controlled or (L20)", "morning");
  phonics(4, "[J2.2] r-controlled ur (L21)", "nurse");
  phonics(4, "[J2.2] vowel sound ou (L28)", "cloud");
  phonics(4, "[J2.2] suffix -ful (L23)", "helpful");
  phonics(4, "[J2.2] prefix un- (L24)", "unlock");
  // L5 · Journeys 3.1 (Lesson 1–15): 2음절, 3자 자음 묶음, kn/wr, ow/ou, aw/al, oi/oy
  phonics(5, "[J3.1] VCCV two syllables (L1)", "pumpkin");
  phonics(5, "[J3.1] long i (i_e) two syllables (L2)", "invite");
  phonics(5, "[J3.1] long i (igh) (L5)", "midnight");
  phonics(5, "[J3.1] three-letter cluster scr (L7)", "scratch");
  phonics(5, "[J3.1] silent k (kn) (L8)", "knock");
  phonics(5, "[J3.1] silent w (wr) (L8)", "wrong");
  phonics(5, "[J3.1] vowel sound ou (L9)", "thousand");
  phonics(5, "[J3.1] vowel sound aw (L10)", "crawl");
  phonics(5, "[J3.1] vowel sound oi (L11)", "choice");
  // L6 · Journeys 3.2 (Lesson 16–30): air/ear, soft g/c, qu, oo, 복합어, 접두사·접미사
  phonics(6, "[J3.2] vowel + r (air) (L16)", "stairs");
  phonics(6, "[J3.2] /kw/ qu (L18)", "squeeze");
  phonics(6, "[J3.2] soft g (L17)", "giant");
  phonics(6, "[J3.2] soft c (L17)", "bounce");
  phonics(6, "[J3.2] vowel sound oo (wood) (L19)", "crooked");
  phonics(6, "[J3.2] compound word (L20)", "homework");
  phonics(6, "[J3.2] suffix -less (L25)", "careless");
  phonics(6, "[J3.2] prefix pre- (L24)", "preview");
  // L7 · Grade 4 이상: 다음절 학습 어휘
  phonics(7, "[G4] three-syllable words (L28)", "adventure");
  phonics(7, "[G4] suffix -ous (L6)", "dangerous");
  phonics(7, "[G4] prefix in- + suffix -ible (L2, L14)", "invisible");
  phonics(7, "[G4] unusual spellings (L30)", "temperature");
  phonics(7, "[G4] suffix -ation (L17)", "imagination");
  phonics(7, "[G4] prefix un- + suffix -able (L1, L14)", "unbelievable");
  phonics(7, "[G4] Greek word parts (L7)", "photograph");
  phonics(7, "[G4] VCV pattern, many syllables (L21)", "electricity");

  /* =====================================================================
     🌼 VOCABULARY (어휘)
     단계가 올라갈수록 "그 단계 교재에서 처음 나오는 어휘"를 쓰도록 만들었습니다.
     L0~L2: Journeys 1학년 사이트워드 · L3~L7: 각 단계의 새 어휘 + Vocabulary Strategies (괄호 = Lesson)
     ===================================================================== */
  // L0 · Kindergarten
  vocabPic(0, "[K] picture word: food", "🍎", ["apple", "ball", "egg"]);
  vocabPic(0, "[K] picture word: nature", "☀️", ["sun", "bed", "hat"]);
  vocabPic(0, "[K] picture word: animal", "🐟", ["fish", "cup", "bus"]);
  vocabPic(0, "[K] picture word: vehicle", "🚗", ["car", "cat", "cup"]);
  vocabListen(0, "[K] sight word: the", "the", ["the", "and", "is"]);
  vocabListen(0, "[K] sight word: like", "like", ["like", "look", "little"]);
  vocabListen(0, "[K] sight word: see", "see", ["see", "we", "me"]);
  vocabListen(0, "[K] sight word: my", "my", ["my", "me", "we"]);
  // L1 · Journeys 1.1–1.3
  vocabListen(1, "[J1.1] sight word: they (L3)", "they", ["they", "then", "the"]);
  vocabListen(1, "[J1.1] sight word: friend (L5)", "friend", ["friend", "find", "fried"]);
  vocabListen(1, "[J1.2] sight word: said (L6)", "said", ["said", "sad", "sand"]);
  vocabListen(1, "[J1.2] sight word: would (L8)", "would", ["would", "world", "wild"]);
  vocab(1, "[J1.1] sight word in context: help (L1)", "Can you ___ me carry this bag?", ["help", "sing", "funny"]);
  vocab(1, "[J1.1] sight word in context: many (L5)", "I have ___ toys in my box.", ["many", "who", "pull"]);
  vocab(1, "[J1.3] sight word in context: water (L11)", "Fish swim in the ___.", ["water", "brown", "never"]);
  vocab(1, "[J1.3] sight word in context: know (L12)", "I ___ how to ride a bike.", ["know", "out", "been"]);
  vocab(1, "[J1.3] sight word in context: open (L13)", "Please ___ the door for me.", ["open", "grow", "yellow"]);
  vocab(1, "[J1.2] opposites (basic)", "The opposite of 'hot' is ___.", ["cold", "big", "wet"]);
  // L2 · Journeys 1.4–1.6
  vocab(2, "[J1.4] sight word in context: because (L16)", "I wore my coat ___ it was cold.", ["because", "around", "light"]);
  vocab(2, "[J1.4] sight word in context: before (L16)", "Wash your hands ___ you eat.", ["before", "under", "maybe"]);
  vocab(2, "[J1.4] sight word in context: laugh (L19)", "The clown was so funny. We all began to ___.", ["laugh", "wash", "carry"]);
  vocab(2, "[J1.4] more / less (L16)", "I have two cookies. Tom has five cookies. Tom has ___ cookies than I do.", ["more", "less", "fewer"]);
  vocab(2, "[J1.5] sight word in context: young (L22)", "A puppy is a ___ dog.", ["young", "loudly", "eight"]);
  vocab(2, "[J1.5] sight word in context: together (L23)", "We cleaned the room ___. It was fun to work as a team.", ["together", "nothing", "along"]);
  vocab(2, "[J1.6] sight word in context: surprised (L26)", "Mia opened the box and saw a puppy! She was so ___.", ["surprised", "studied", "pushed"]);
  vocab(2, "[J1.6] sight word in context: enough (L27)", "There is ___ cake for everyone. We each get a piece.", ["enough", "always", "toward"]);
  vocab(2, "[J1.4] opposites", "The library is quiet, but the playground is ___.", ["loud", "small", "wet"]);
  vocab(2, "[J1.5] opposites", "This box is empty. That box is ___ of toys.", ["full", "under", "after"]);
  // L3 · Journeys 2.1: 2.1 교재의 새 어휘 + 다의어, un-/re-, 동음이의어, 복합어, 동의어, -est, 관용어
  vocab(3, "[J2.1] new words: comfortable", "This chair is soft and ___. I could sit in it all day.", ["comfortable", "crowded", "broken"]);
  vocab(3, "[J2.1] new words: borrow", "May I ___ your pencil? I will give it back after class.", ["borrow", "explain", "replace"]);
  vocab(3, "[J2.1] new words: explained", "The teacher ___ the rules, so everyone understood the game.", ["explained", "borrowed", "covered"]);
  vocab(3, "[J2.1] new words: challenge", "Climbing the tall hill was a big ___, but Mina did not give up.", ["challenge", "blanket", "notebook"]);
  vocab(3, "[J2.1] multiple-meaning words (L3)", "\"Please ring the bell.\" Here, 'ring' means ___.", ["to make a sound", "a circle you wear", "a place for boxing"]);
  vocab(3, "[J2.1] prefix un- (L6)", "'Unfair' means ___.", ["not fair", "fair again", "very fair"]);
  vocab(3, "[J2.1] prefix re- (L6)", "'Retell' means ___.", ["to tell again", "to not tell", "to tell quietly"]);
  vocab(3, "[J2.1] homophones (L7)", "Which word sounds like 'no' but means 'to understand'?", ["know", "now", "new"]);
  vocab(3, "[J2.1] compound words (L8)", "'Notebook' is made of which two words?", ["note + book", "not + ebook", "noteb + ook"]);
  vocab(3, "[J2.1] synonyms (L9)", "Which word means almost the same as 'shout'?", ["yell", "whisper", "listen"]);
  vocab(3, "[J2.1] suffix -est (L10)", "'Bravest' means ___.", ["the most brave", "a little brave", "not brave"]);
  vocab(3, "[J2.1] idioms (L12)", "Dad said, \"It's raining cats and dogs!\" He means ___.", ["it is raining very hard", "pets are falling from the sky", "it is a sunny day"]);
  // L4 · Journeys 2.2: 2.2 교재의 새 어휘 + 동형이의어, 반의어, -y, 뜻의 정도, over-, 분류
  vocab(4, "[J2.2] new words: disappointed", "Max was ___ when the trip was canceled. He had waited all week.", ["disappointed", "prepared", "fortunate"]);
  vocab(4, "[J2.2] new words: eagerly", "Eli ___ waited for the bus. He couldn't wait to see the zoo!", ["eagerly", "sadly", "sleepily"]);
  vocab(4, "[J2.2] new words: imaginary", "A dragon is an ___ animal. It is not real.", ["imaginary", "ordinary", "absent"]);
  vocab(4, "[J2.2] new words: inventor", "An ___ is a person who makes something new for the first time.", ["inventor", "traveler", "neighbor"]);
  vocab(4, "[J2.2] homographs (L16)", "In which sentence does 'wind' mean moving air?", ["The wind blew my hat away.", "Please wind the old clock.", "The roads wind up the hill."]);
  vocab(4, "[J2.2] antonyms (L17)", "The opposite of 'absent' is ___.", ["present", "late", "sleepy"]);
  vocab(4, "[J2.2] suffix -y (L18)", "A 'cloudy' sky has ___.", ["many clouds", "no clouds", "one cloud"]);
  vocab(4, "[J2.2] shades of meaning (L19)", "Which word means 'to eat very fast'?", ["gobble", "nibble", "sip"]);
  vocab(4, "[J2.2] prefix over- (L20)", "If you 'oversleep', you ___.", ["sleep too long", "sleep again", "do not sleep"]);
  vocab(4, "[J2.2] using context (L25)", "We were ___ to find a dry place just before the storm started.", ["fortunate", "harsh", "absent"]);
  vocab(4, "[J2.2] classify and categorize (L28)", "Nickels, dimes, and quarters are kinds of ___.", ["coins", "tickets", "buttons"]);
  vocab(4, "[J2.2] science words", "A baby frog is called a ___.", ["tadpole", "cub", "chick"]);
  // L5 · Journeys 3.1: 3.1 교재의 새 어휘 + 문맥, 사전 순서, 낱말 가족, mis-, -able, 뜻의 정도, -less, 관용어, im-
  vocab(5, "[J3.1] context clues (L1)", "After hiking all day, the campers were ___ and went to sleep early.", ["fatigued", "elated", "sensible"]);
  vocab(5, "[J3.1] dictionary order (L2)", "Which word comes FIRST in a dictionary?", ["courage", "crocodile", "curious"]);
  vocab(5, "[J3.1] antonyms (L3)", "The opposite of 'generous' is ___.", ["selfish", "kind", "brave"]);
  vocab(5, "[J3.1] word families (L4)", "Which word belongs to the same word family as 'act'?", ["actor", "ant", "attic"]);
  vocab(5, "[J3.1] prefix mis- (L5)", "If you 'misunderstand' someone, you understand them ___.", ["the wrong way", "again", "very well"]);
  vocab(5, "[J3.1] suffix -able (L6)", "If a pair of shoes is 'comfortable' and 'washable', you can ___ them.", ["wash", "eat", "fold in half"]);
  vocab(5, "[J3.1] synonyms (L7)", "Which word means the same as 'elated'?", ["very happy", "very tired", "very angry"]);
  vocab(5, "[J3.1] context clues (L8)", "It was ___ that the dog ate the cake. There were crumbs on his nose!", ["obvious", "impossible", "available"]);
  vocab(5, "[J3.1] shades of meaning (L10)", "Which word shows the STRONGEST anger?", ["furious", "upset", "annoyed"]);
  vocab(5, "[J3.1] suffix -less (L11)", "A 'fearless' explorer is ___.", ["not afraid", "full of fear", "afraid again"]);
  vocab(5, "[J3.1] idioms (L12)", "Before the show, Dad told me, \"Break a leg!\" He meant ___.", ["Good luck!", "Be careful!", "Go to the doctor!"]);
  vocab(5, "[J3.1] prefix im- (L14)", "'Impossible' means ___.", ["not possible", "very possible", "possible again"]);
  // L6 · Journeys 3.2: 3.2 교재의 새 어휘 + -ly, 어근, bi-, non-, 뜻의 정도, -ness, 유추
  vocab(6, "[J3.2] context clues (L16)", "Recycling bottles helps ___ the amount of trash we make.", ["reduce", "protect", "perform"]);
  vocab(6, "[J3.2] suffix -ly (L17)", "The bread was ___ baked, so it was still warm.", ["freshly", "fresh", "freshness"]);
  vocab(6, "[J3.2] word roots (L18)", "'Transport' and 'portable' share the root 'port'. 'Port' means ___.", ["carry", "write", "see"]);
  vocab(6, "[J3.2] prefix bi- (L19)", "A 'bilingual' person can speak ___ languages.", ["two", "three", "no"]);
  vocab(6, "[J3.2] prefix non- (L21)", "A 'nonstop' train goes to the city ___.", ["without stopping", "with many stops", "only at night"]);
  vocab(6, "[J3.2] word roots (L22)", "'Geo' means 'earth.' A geologist studies ___.", ["rocks and the earth", "stars and planets", "animals in the sea"]);
  vocab(6, "[J3.2] shades of meaning (L24)", "Which word means 'to walk slowly and happily for fun'?", ["stroll", "march", "rush"]);
  vocab(6, "[J3.2] suffix -ness (L25)", "'Shyness' is the feeling of being ___.", ["shy", "brave", "sleepy"]);
  vocab(6, "[J3.2] analogies (L25)", "Bird is to nest as bee is to ___.", ["hive", "flower", "honey"]);
  vocab(6, "[J3.2] new words: achievement", "Finishing the long race was a big ___ for my grandpa.", ["achievement", "explanation", "confusion"]);
  vocab(6, "[J3.2] new words: confusion", "There was a lot of ___ because two teams came to the field at the same time.", ["confusion", "achievement", "growth"]);
  vocab(6, "[J3.2] academic word", "To 'predict' means to ___.", ["guess what will happen", "remember what happened", "explain a word"]);
  // L7 · Journeys Grade 4: 4학년 교재의 새 어휘 + il-/ir-, 그리스·라틴 어원, 비유, 속담, -ion
  vocab(7, "[G4] prefixes il-, ir- (L2)", "'Illegal' means ___.", ["not allowed by law", "very legal", "legal again"]);
  vocab(7, "[G4] Greek word parts (L7)", "In 'telephone' and 'telescope', 'tele' means ___.", ["far away", "sound", "small"]);
  vocab(7, "[G4] figurative language (L8)", "\"The classroom was a zoo today.\" This means the classroom was ___.", ["noisy and wild", "full of animals", "very quiet"]);
  vocab(7, "[G4] adages and proverbs (L18)", "'The early bird catches the worm' means ___.", ["people who start early often succeed", "birds like to eat worms", "you should wake up when it rains"]);
  vocab(7, "[G4] suffix -ation (L17)", "The noun form of 'imagine' is ___.", ["imagination", "imagined", "imaginary"]);
  vocab(7, "[G4] new words: humid", "The air was hot and ___, so my shirt felt wet and sticky.", ["humid", "arid", "frozen"]);
  vocab(7, "[G4] new words: estimate", "We ___ that the trip will take about two hours.", ["estimate", "approach", "recommend"]);
  vocab(7, "[G4] new words: patience", "Learning to play the violin takes a lot of ___. You must practice slowly every day.", ["patience", "appearance", "geography"]);
  vocab(7, "[G4] using context", "The desert is so arid that few plants can grow there. 'Arid' means ___.", ["very dry", "very cold", "very crowded"]);
  vocab(7, "[G4] antonyms", "Which word means the opposite of 'scarce'?", ["plentiful", "rare", "tiny"]);

  /* =====================================================================
     🌿 GRAMMAR (문법)
     문법 표현은 "교재 지문에서 처음 접하는 시기"를 기준으로, 단계가 올라갈수록
     그 단계의 어휘를 쓰고 문장도 길고 복잡해지도록 만들었습니다. (괄호 = Lesson)
     ===================================================================== */
  // L0 · Kindergarten
  grammar(0, "[K] article an", "This is ___ apple.", ["an", "a", "two"], "🍎");
  grammar(0, "[K] article a", "This is ___ dog.", ["a", "an", "two"], "🐶");
  grammar(0, "[K] this (singular)", "___ is a cat.", ["This", "These", "Those"], "🐱");
  grammar(0, "[K] be verb: you are", "You ___ my friend.", ["are", "am", "is"]);
  grammar(0, "[K] be verb: it is", "It ___ red.", ["is", "am", "are"], "🔴");
  grammar(0, "[K] article an", "I have ___ egg.", ["an", "a", "two"], "🥚");
  grammar(0, "[K] possessive my", "___ name is Mia.", ["My", "I", "Me"]);
  grammar(0, "[K] plural -s", "I see two ___.", ["dogs", "dog", "a dog"], "🐶🐶");
  // L1 · Journeys 1.1–1.3: 짧은 문장
  grammar(1, "[J1.1] nouns for places (L1)", "Which word names a place?", ["park", "run", "happy"]);
  grammar(1, "[J1.1] possessive nouns (L2)", "This is the ___ bone.", ["dog's", "dogs", "dog"], "🐶🦴");
  grammar(1, "[J1.1] action verbs (L3)", "Which word is an action?", ["jump", "blue", "hat"]);
  grammar(1, "[J1.1] adjectives for size (L4)", "An elephant is very ___.", ["big", "run", "sing"], "🐘");
  grammar(1, "[J1.2] singular and plural nouns (L9)", "There are three ___.", ["boxes", "boxs", "box"], "📦📦📦");
  grammar(1, "[J1.3] proper nouns (L11)", "Which one is written correctly?", ["I live on Oak Street.", "i live on oak street.", "I live on oak street."]);
  grammar(1, "[J1.3] commands (L12)", "Which sentence is a command?", ["Pick up your toys.", "I like my toys.", "Do you like toys?"]);
  grammar(1, "[J1.3] subjects and verbs (L13)", "The cat ___ milk.", ["drinks", "drink", "drinking"], "🐱🥛");
  grammar(1, "[J1.3] subjects and verbs (L13)", "The ducks ___ in the pond.", ["swim", "swims", "swimming"], "🦆🦆");
  grammar(1, "[J1.3] verbs and time: past -ed (L14)", "Yesterday, I ___ soccer with my friends.", ["played", "play", "playing"]);
  grammar(1, "[J1.3] the verb be (L15)", "The kids ___ at the park yesterday.", ["were", "was", "is"]);
  grammar(1, "[J1.2] should (in stories)", "It is very sunny. You ___ wear a hat.", ["should", "did", "was"]);
  // L2 · Journeys 1.4–1.6: 의문문, 복합문, 미래, 비교, 대명사, must
  grammar(2, "[J1.4] questions (L16)", "___ do you live? I live in Seoul.", ["Where", "What", "Who"]);
  grammar(2, "[J1.4] comparing: -er (L16)", "This box is ___ than that one. I can't lift it!", ["heavier", "heavy", "heaviest"]);
  grammar(2, "[J1.4] compound sentences (L17)", "I wanted to play outside, ___ it was raining.", ["but", "and", "or"]);
  grammar(2, "[J1.4] months and days (L18)", "Which one is written correctly?", ["My birthday is in May.", "my birthday is in may.", "My birthday is in may."]);
  grammar(2, "[J1.4] future with will / going to (L19)", "Look at the dark clouds! It is going to ___.", ["rain", "rains", "rained"]);
  grammar(2, "[J1.4] prepositions (L20)", "I put my books ___ my bag.", ["in", "at", "of"]);
  grammar(2, "[J1.4] must (in stories)", "We ___ stop when the light is red.", ["must", "did", "are"]);
  grammar(2, "[J1.5] subject pronouns (L21)", "Lily likes to paint. ___ paints every day.", ["She", "He", "They"]);
  grammar(2, "[J1.5] pronouns I and me (L22)", "Mom gave the cookies to Tom and ___.", ["me", "I", "my"]);
  grammar(2, "[J1.5] possessive pronouns (L23)", "This bike belongs to Sam. It is ___ bike.", ["his", "he", "him"]);
  grammar(2, "[J1.6] exclamations (L26)", "Which sentence is an exclamation?", ["What a big fish!", "Is that a fish?", "I see a fish."]);
  grammar(2, "[J1.6] adjectives that compare (L30)", "Of the three dogs, Max is the ___.", ["tallest", "taller", "tall"]);
  // L3 · Journeys 2.1: 문장이 길어지고 2학년 어휘 사용
  grammar(3, "[J2.1] subjects (L1)", "What is the subject? \"The children in my class planted a garden.\"", ["The children in my class", "planted", "a garden"]);
  grammar(3, "[J2.1] plural nouns -es (L5)", "The ___ in the garden were full of ripe berries.", ["bushes", "bushs", "bush"]);
  grammar(3, "[J2.1] more plural nouns (L6)", "Both of my ___ hurt after the long hike.", ["feet", "foots", "feets"]);
  grammar(3, "[J2.1] collective nouns (L6)", "A ___ of cows was eating grass next to the barn.", ["herd", "flock", "swarm"]);
  grammar(3, "[J2.1] proper nouns (L7)", "Which one is written correctly?", ["Last Saturday, we visited Busan with Aunt Mina.", "last saturday, we visited busan with aunt mina.", "Last saturday, we visited Busan with aunt Mina."]);
  grammar(3, "[J2.1] verbs in the present (L9)", "Every morning, my grandma ___ the plants before breakfast.", ["waters", "water", "watering"]);
  grammar(3, "[J2.1] verbs in the past (L10)", "Last night, the wind ___ so hard that our tent fell down.", ["blew", "blows", "will blow"]);
  grammar(3, "[J2.1] compound sentences (L11)", "Lena wanted to borrow a book, ___ the library was closed.", ["but", "so", "or"]);
  grammar(3, "[J2.1] compound sentences (L12)", "The path was icy, ___ we walked very carefully.", ["so", "but", "or"]);
  grammar(3, "[J2.1] quotation marks (L13)", "Which one is written correctly?", ["\"Can you help me carry this?\" asked Mr. Kim.", "\"Can you help me carry this? asked Mr. Kim.\"", "Can you help me carry this?\" asked Mr. Kim."]);
  grammar(3, "[J2.1] abbreviations (L15)", "What is the short way to write 'Mister Lee'?", ["Mr. Lee", "Ms. Lee", "Mtr. Lee"]);
  grammar(3, "[J2.1] types of sentences (L3)", "Which sentence is a command?", ["Please put the crayons back in the box.", "What a beautiful painting!", "Did you finish your picture?"]);
  // L4 · Journeys 2.2
  grammar(4, "[J2.2] pronouns (L16)", "Grandpa took Mina and me to the fair. He bought ___ some popcorn.", ["us", "we", "our"]);
  grammar(4, "[J2.2] subject-verb agreement (L17)", "My neighbor and her son ___ a small vegetable garden.", ["have", "has", "having"]);
  grammar(4, "[J2.2] the verb be (L18)", "The cookies on the plate ___ still warm when we got home.", ["were", "was", "is"]);
  grammar(4, "[J2.2] commas in dates (L19)", "Which one is written correctly?", ["We moved here on June 3, 2024.", "We moved here on June, 3 2024.", "We moved here on June 3 2024,"]);
  grammar(4, "[J2.2] commas in a series (L20)", "Which sentence uses commas correctly?", ["We packed sandwiches, apples, and juice.", "We packed, sandwiches apples and juice.", "We packed sandwiches apples, and, juice."]);
  grammar(4, "[J2.2] adjectives (L21)", "Which word is an adjective? \"The cheerful inventor built a machine.\"", ["cheerful", "built", "machine"]);
  grammar(4, "[J2.2] irregular verbs (L23)", "Last night, Dad ___ us a story about a brave knight.", ["told", "telled", "tells"]);
  grammar(4, "[J2.2] irregular action verbs (L24)", "The children ___ their coats on the hooks before class.", ["hung", "hunged", "hang"]);
  grammar(4, "[J2.2] contractions (L26)", "The travelers ___ find their tickets anywhere.", ["couldn't", "could'nt", "couldnt"]);
  grammar(4, "[J2.2] adverbs (L27)", "The little bird sang ___ outside my window.", ["sweetly", "sweet", "sweeter"]);
  grammar(4, "[J2.2] possessive nouns (L28)", "The two ___ tails were wagging happily.", ["dogs'", "dog's", "dogs"]);
  grammar(4, "[J2.2] adjectives that compare (L30)", "Of all the puppies, the brown one was the ___.", ["fluffiest", "fluffier", "fluffy"]);
  // L5 · Journeys 3.1
  grammar(5, "[J3.1] predicates (L2)", "What is the predicate? \"The rescuers searched the forest all night.\"", ["searched the forest all night", "The rescuers", "the forest"]);
  grammar(5, "[J3.1] compound sentences (L3)", "Which one is a compound sentence?", ["The storm was strong, but the old bridge did not fall.", "The storm was very strong.", "After the strong storm last night."]);
  grammar(5, "[J3.1] verb tenses (L7)", "Tomorrow, the principal ___ the winners of the science fair.", ["will announce", "announced", "announces"]);
  grammar(5, "[J3.1] using commas (L8)", "Which sentence uses a comma correctly?", ["Suddenly, the lights went out.", "Suddenly the, lights went out.", "Suddenly the lights, went out."]);
  grammar(5, "[J3.1] abstract nouns (L9)", "Which word is an abstract noun (an idea or feeling)?", ["courage", "ladder", "mountain"]);
  grammar(5, "[J3.1] pronouns and antecedents (L10)", "When the puppies saw the ball, ___ ran after it.", ["they", "it", "he"]);
  grammar(5, "[J3.1] more plural nouns (L11)", "Many ___ fell from the trees in autumn.", ["leaves", "leafs", "leafes"]);
  grammar(5, "[J3.1] writing quotations (L12)", "Which one is written correctly?", ["The explorer said, \"I'm certainly not afraid.\"", "The explorer said, \"i'm certainly not afraid.\"", "The explorer said \"I'm certainly not afraid\"."]);
  grammar(5, "[J3.1] subject-verb agreement (L13)", "The box of old toys ___ in the attic.", ["is", "are", "were"]);
  grammar(5, "[J3.1] pronoun-verb agreement (L14)", "She and her cousins ___ to the beach every summer.", ["travel", "travels", "traveling"]);
  // L6 · Journeys 3.2
  grammar(6, "[J3.2] adjectives and articles (L16)", "We saw ___ enormous elephant at the zoo.", ["an", "a", "two"]);
  grammar(6, "[J3.2] adjectives that compare (L17)", "This puzzle is ___ than the one we did yesterday.", ["more difficult", "difficulter", "most difficult"]);
  grammar(6, "[J3.2] irregular verbs (L19)", "The sun ___ before we reached the top of the mountain.", ["rose", "rised", "raised"]);
  grammar(6, "[J3.2] adverbs (L20)", "The children listened ___ to the librarian's story.", ["carefully", "careful", "more careful"]);
  grammar(6, "[J3.2] adverbs that compare (L21)", "Of all the runners, Mia ran the ___.", ["most quickly", "more quickly", "quickliest"]);
  grammar(6, "[J3.2] making comparisons (L22)", "This winter was the ___ one in ten years.", ["chilliest", "chillier", "most chilly"]);
  grammar(6, "[J3.2] possessive nouns (L23)", "The ___ bicycles were parked outside the library.", ["children's", "childrens'", "childs'"]);
  grammar(6, "[J3.2] complex sentences (L24)", "Which one is a complex sentence?", ["Although it was raining, the game continued.", "It was raining, and the game continued.", "The game continued in the rain."]);
  grammar(6, "[J3.2] words that compare (L25)", "My cough was bad yesterday, but today it is even ___.", ["worse", "badder", "worst"]);
  grammar(6, "[J3.2] commas in sentences (L28)", "Which one is written correctly?", ["Yes, Ms. Park, I finished my project.", "Yes Ms. Park I, finished my project.", "Yes, Ms. Park I finished, my project."]);
  grammar(6, "[J3.2] prepositions (L29)", "The explorers walked ___ the narrow bridge to reach the island.", ["across", "among", "between"]);
  grammar(6, "[J3.2] correct pronouns (L30)", "Between you and ___, I think the surprise party is a great idea.", ["me", "I", "mine"]);
  // L7 · Journeys Grade 4 (이상)
  grammar(7, "[G4] progressive verb tenses (L8)", "While I ___ my homework, the power suddenly went out.", ["was doing", "am doing", "will doing"]);
  grammar(7, "[G4] modal auxiliaries (L13)", "It ___ snow tonight, so bring your boots just in case.", ["might", "must", "did"]);
  grammar(7, "[G4] participles (L14)", "Be careful! There is ___ glass all over the kitchen floor.", ["broken", "breaking", "broke"]);
  grammar(7, "[G4] prepositional phrases (L18)", "Which words are a prepositional phrase? \"The fox hid beneath the fallen log.\"", ["beneath the fallen log", "The fox", "hid beneath"]);
  grammar(7, "[G4] relative pronouns (L19)", "The scientist ___ discovered the fossil gave a speech at our school.", ["who", "which", "whose"]);
  grammar(7, "[G4] relative pronouns (L19)", "That is the author ___ books have won many awards.", ["whose", "who's", "who"]);
  grammar(7, "[G4] negatives (L22)", "We searched all morning, but we couldn't find ___ shells on the beach.", ["any", "no", "none"]);
  grammar(7, "[G4] comparisons (L26)", "This trail is ___ dangerous than the one by the river, so let's take it.", ["less", "least", "fewer"]);
  grammar(7, "[G4+] present perfect", "She has ___ in Seoul since 2020.", ["lived", "live", "living"]);
  grammar(7, "[G4+] conjunction although", "___ the weather was humid, we played outside all afternoon.", ["Although", "Because", "So"]);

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
  window.QUESTION_BANK_VERSION = 3;   // 3판 (2026-12-11 Reader's Notebook 전체 + 단계별 어휘 수준 기준으로 재배치)
})();
