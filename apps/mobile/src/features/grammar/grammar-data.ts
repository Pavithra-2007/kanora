export type GrammarExample = {
  japanese: string;
  romaji: string;
  meaning: string;
  breakdown: string[];
};

export type GrammarExercise = { question: string; choices: string[]; answer: string };
export type GrammarLesson = {
  id: string;
  order: number;
  group: 'Foundations' | 'Particles' | 'Verb forms';
  title: string;
  point: string;
  purpose: string;
  explanation: string;
  structure: string;
  examples: GrammarExample[];
  mistakes: { wrong: string; correction: string; note: string }[];
  build: { tokens: string[]; solution: string[]; meaning: string };
  quiz: GrammarExercise;
  fill: GrammarExercise;
  translation: GrammarExercise;
  speakingPrompt: string;
};

const ex = (japanese: string, romaji: string, meaning: string, ...breakdown: string[]): GrammarExample => ({ japanese, romaji, meaning, breakdown });
const lesson = (value: GrammarLesson) => value;

export const grammarLessons: GrammarLesson[] = [
  lesson({ id: 'wa-topic', order: 1, group: 'Foundations', title: 'は (wa) · Topic marker', point: 'は', purpose: 'Show what your sentence is about. The particle は is written ha, but pronounced wa when used as a topic marker.', explanation: 'Place は after the topic, then give information about it. Japanese often leaves out “I” when the topic is already clear.', structure: 'Topic + は + information', examples: [
    ex('わたしは がくせいです。', 'Watashi wa gakusei desu.', 'I am a student.', 'わたし = I', 'は = topic marker', 'がくせい = student', 'です = polite ending'),
    ex('これは ほんです。', 'Kore wa hon desu.', 'This is a book.', 'これ = this', 'は = topic marker', 'ほん = book', 'です = is'),
    ex('ねこは かわいいです。', 'Neko wa kawaii desu.', 'Cats are cute.', 'ねこ = cat', 'は = topic marker', 'かわいい = cute', 'です = polite ending'),
    ex('きょうは あついです。', 'Kyou wa atsui desu.', 'It is hot today.', 'きょう = today', 'は = topic marker', 'あつい = hot', 'です = polite ending'),
    ex('日本語は おもしろいです。', 'Nihongo wa omoshiroi desu.', 'Japanese is interesting.', '日本語 = Japanese language', 'は = topic marker', 'おもしろい = interesting', 'です = polite ending'),
  ], mistakes: [{ wrong: 'わたし がくせいです。', correction: 'わたしは がくせいです。', note: 'Add は after the topic when using this basic topic pattern.' }, { wrong: 'は is always pronounced “ha”.', correction: 'In this particle, は is pronounced “wa”.', note: 'The spelling stays は; only its particle pronunciation changes.' }], build: { tokens: ['がくせいです。', 'わたしは'], solution: ['わたしは', 'がくせいです。'], meaning: 'I am a student.' }, quiz: { question: 'Which particle marks the topic in this sentence?', choices: ['は', 'を', 'で'], answer: 'は' }, fill: { question: 'わたし＿ がくせいです。', choices: ['は', 'を', 'に'], answer: 'は' }, translation: { question: 'Choose “I am a student.”', choices: ['わたしは がくせいです。', 'わたしを がくせいです。', 'わたしで がくせいです。'], answer: 'わたしは がくせいです。' }, speakingPrompt: 'Say one sentence about yourself using は.' }),

  lesson({ id: 'no-possession', order: 2, group: 'Foundations', title: 'の (no) · Possession and connection', point: 'の', purpose: 'Connect two nouns. It often shows who something belongs to, or describes a relationship between nouns.', explanation: 'The noun before の describes or belongs to the noun after it. The order is the reverse of “my name” in English: “I of name.”', structure: 'Noun 1 + の + Noun 2', examples: [
    ex('わたしの なまえ', 'Watashi no namae', 'my name', 'わたし = I', 'の = belonging/connection', 'なまえ = name'),
    ex('日本語の せんせい', 'Nihongo no sensei', 'Japanese-language teacher', '日本語 = Japanese language', 'の = describes', 'せんせい = teacher'),
    ex('これは パヴィの ほんです。', 'Kore wa Pavi no hon desu.', 'This is Pavi’s book.', 'これ = this', 'は = topic marker', 'パヴィ = Pavi', 'の = possession', 'ほん = book'),
    ex('わたしの ともだち', 'Watashi no tomodachi', 'my friend', 'わたし = I', 'の = connection', 'ともだち = friend'),
    ex('学校の せんせい', 'Gakkou no sensei', 'school teacher', '学校 = school', 'の = relationship', 'せんせい = teacher'),
  ], mistakes: [{ wrong: 'なまえの わたし', correction: 'わたしの なまえ', note: 'Put the owner or describing noun before の.' }], build: { tokens: ['なまえ', 'わたし', 'の'], solution: ['わたし', 'の', 'なまえ'], meaning: 'my name' }, quiz: { question: 'Which particle connects “わたし” and “なまえ” to mean “my name”?', choices: ['の', 'は', 'を'], answer: 'の' }, fill: { question: 'わたし＿ なまえ', choices: ['の', 'に', 'で'], answer: 'の' }, translation: { question: 'Choose “my friend.”', choices: ['わたしの ともだち', 'わたしは ともだち', 'わたしを ともだち'], answer: 'わたしの ともだち' }, speakingPrompt: 'Say one phrase that connects two nouns with の.' }),

  lesson({ id: 'desu-polite', order: 3, group: 'Foundations', title: 'です (desu) · Polite endings', point: 'です', purpose: 'Make a noun or adjective statement sound polite. In beginner sentences, です often works like “am”, “is”, or “are”.', explanation: 'Put です at the end of a polite statement. It is not used to turn every verb into a polite verb; verbs use forms such as ます.', structure: 'Topic + は + noun/adjective + です', examples: [
    ex('わたしは パヴィです。', 'Watashi wa Pavi desu.', 'I am Pavi.', 'わたし = I', 'は = topic marker', 'パヴィ = Pavi', 'です = polite ending'),
    ex('これは ペンです。', 'Kore wa pen desu.', 'This is a pen.', 'これ = this', 'は = topic marker', 'ペン = pen', 'です = is'),
    ex('あの ひとは せんせいです。', 'Ano hito wa sensei desu.', 'That person is a teacher.', 'あの = that (over there)', 'ひと = person', 'は = topic marker', 'せんせい = teacher', 'です = is'),
    ex('この へやは しずかです。', 'Kono heya wa shizuka desu.', 'This room is quiet.', 'この = this', 'へや = room', 'は = topic marker', 'しずか = quiet', 'です = polite ending'),
    ex('きょうは げんきです。', 'Kyou wa genki desu.', 'I feel well today.', 'きょう = today', 'は = topic marker', 'げんき = well/energetic', 'です = polite ending'),
  ], mistakes: [{ wrong: 'わたしは がくせいます。', correction: 'わたしは がくせいです。', note: 'Use です after a noun. ます is a polite verb ending.' }], build: { tokens: ['パヴィです。', 'わたしは'], solution: ['わたしは', 'パヴィです。'], meaning: 'I am Pavi.' }, quiz: { question: 'Which ending completes a polite noun statement?', choices: ['です', 'ます', 'でした (past)'], answer: 'です' }, fill: { question: 'わたしは パヴィ＿。', choices: ['です', 'ます', 'を'], answer: 'です' }, translation: { question: 'Choose “This is a pen.”', choices: ['これは ペンです。', 'これは ペンます。', 'これを ペンです。'], answer: 'これは ペンです。' }, speakingPrompt: 'Introduce yourself with one polite です sentence.' }),

  lesson({ id: 'masu-verbs', order: 4, group: 'Foundations', title: 'ます (masu) · Polite verbs', point: 'ます', purpose: 'Use a polite verb ending in everyday conversation. The non-past form can describe habits or future plans; context tells you which.', explanation: 'For this lesson, learn the whole polite verb forms as chunks. Verb dictionary forms change differently by verb group, so do not add ます to every dictionary form unchanged.', structure: 'Topic + は + polite verb (ます)', examples: [
    ex('わたしは べんきょうします。', 'Watashi wa benkyou shimasu.', 'I study.', 'わたし = I', 'は = topic marker', 'べんきょう = study', 'します = do (polite)'),
    ex('まいにち みずを のみます。', 'Mainichi mizu o nomimasu.', 'I drink water every day.', 'まいにち = every day', 'みず = water', 'を = object marker', 'のみます = drink (polite)'),
    ex('パンを たべます。', 'Pan o tabemasu.', 'I eat bread.', 'パン = bread', 'を = object marker', 'たべます = eat (polite)'),
    ex('あした 学校へ いきます。', 'Ashita gakkou e ikimasu.', 'I will go to school tomorrow.', 'あした = tomorrow', '学校 = school', 'へ = toward', 'いきます = go (polite)'),
    ex('ほんを よみます。', 'Hon o yomimasu.', 'I read a book.', 'ほん = book', 'を = object marker', 'よみます = read (polite)'),
  ], mistakes: [{ wrong: 'たべるます', correction: 'たべます', note: 'For an ichidan verb like 食べる, remove る before adding ます.' }, { wrong: 'べんきょうます', correction: 'べんきょうします', note: 'べんきょう is a noun; pair it with します.' }], build: { tokens: ['します。', 'べんきょう', 'わたしは'], solution: ['わたしは', 'べんきょう', 'します。'], meaning: 'I study.' }, quiz: { question: 'Which is the polite form of 食べる (たべる)?', choices: ['たべます', 'たべるます', 'たべて'], answer: 'たべます' }, fill: { question: 'ほんを よみ＿。', choices: ['ます', 'です', 'の'], answer: 'ます' }, translation: { question: 'Choose “I read a book.”', choices: ['ほんを よみます。', 'ほんが よみです。', 'ほんに よむます。'], answer: 'ほんを よみます。' }, speakingPrompt: 'Say one activity you do, ending its verb with ます.' }),

  lesson({ id: 'te-form', order: 5, group: 'Foundations', title: 'て-form · Connect actions and make requests', point: 'て-form', purpose: 'Connect actions, make a polite request with てください, or ask permission with てもいいですか.', explanation: 'Group 1 (godan) verbs change their final sound: う・つ・る → って; む・ぶ・ぬ → んで; く → いて (行く is an exception: 行って); ぐ → いで; す → して. Group 2 (ichidan) verbs drop る and add て. Group 3: する → して, 来る → きて. These forms must be learned by verb group.', structure: 'Verb て-form + next action / ください / もいいですか', examples: [
    ex('パンを たべて、みずを のみます。', 'Pan o tabete, mizu o nomimasu.', 'I eat bread and drink water.', 'パン = bread', 'を = object marker', 'たべて = eat, then', 'みず = water', 'を = object marker', 'のみます = drink'),
    ex('ここに なまえを かいてください。', 'Koko ni namae o kaite kudasai.', 'Please write your name here.', 'ここ = here', 'に = place', 'なまえ = name', 'を = object marker', 'かいて = write (て-form)', 'ください = please'),
    ex('まどを あけても いいですか。', 'Mado o akete mo ii desu ka?', 'May I open the window?', 'まど = window', 'を = object marker', 'あけて = open (て-form)', 'も = even/also', 'いい = okay', 'ですか = question'),
    ex('ともだちに あって、はなします。', 'Tomodachi ni atte, hanashimasu.', 'I meet my friend and talk.', 'ともだち = friend', 'に = person met', 'あって = meet (て-form)', 'はなします = talk (polite)'),
    ex('ほんを よんでください。', 'Hon o yonde kudasai.', 'Please read the book.', 'ほん = book', 'を = object marker', 'よんで = read (て-form)', 'ください = please'),
  ], mistakes: [{ wrong: 'のむ → のんて', correction: 'のむ → のんで', note: 'む・ぶ・ぬ verbs take んで.' }, { wrong: 'いく → いいて', correction: 'いく → いって', note: '行く is the special く verb that takes って, not いて.' }, { wrong: 'たべる → たべって', correction: 'たべる → たべて', note: 'Group 2 verbs drop る and add て.' }], build: { tokens: ['のみます。', 'みずを', 'たべて、', 'パンを'], solution: ['パンを', 'たべて、', 'みずを', 'のみます。'], meaning: 'I eat bread and drink water.' }, quiz: { question: 'What is the て-form of 飲む (のむ)?', choices: ['のんで', 'のむて', 'のんて'], answer: 'のんで' }, fill: { question: 'たべる → たべ＿', choices: ['て', 'って', 'んで'], answer: 'て' }, translation: { question: 'Choose “Please write your name.”', choices: ['なまえを かいてください。', 'なまえを かきますください。', 'なまえが かいてです。'], answer: 'なまえを かいてください。' }, speakingPrompt: 'Say a simple request using てください.' }),

  lesson({ id: 'wa-vs-ga', order: 6, group: 'Particles', title: 'は (wa) vs が (ga)', point: 'は / が', purpose: 'Notice the difference between the sentence topic and the subject or newly identified information.', explanation: 'は sets a topic or contrast (“as for…”). が often marks the subject being identified or emphasized, or appears with words such as 好き. The choice depends on context; they are not interchangeable translations of “is”.', structure: 'Topic + は … / Identified subject + が …', examples: [
    ex('わたしは パヴィです。', 'Watashi wa Pavi desu.', 'I am Pavi.', 'わたし = I', 'は = topic', 'パヴィ = Pavi', 'です = am'),
    ex('だれが きますか。', 'Dare ga kimasu ka?', 'Who is coming?', 'だれ = who', 'が = identifies the subject', 'きます = comes', 'か = question'),
    ex('田中さんが きます。', 'Tanaka-san ga kimasu.', 'Tanaka is the one who is coming.', '田中さん = Mr./Ms. Tanaka', 'が = subject focus', 'きます = comes'),
    ex('ねこは しろいです。', 'Neko wa shiroi desu.', 'As for the cat, it is white.', 'ねこ = cat', 'は = topic', 'しろい = white', 'です = polite ending'),
    ex('わたしは すしが すきです。', 'Watashi wa sushi ga suki desu.', 'I like sushi.', 'わたし = I', 'は = topic', 'すし = sushi', 'が = marked with 好き', 'すき = liked', 'です = polite ending'),
  ], mistakes: [{ wrong: '好き always uses は after the liked thing.', correction: 'わたしは すしが すきです。', note: '好き commonly marks the thing liked with が; the person can be the は topic.' }], build: { tokens: ['すきです。', 'すしが', 'わたしは'], solution: ['わたしは', 'すしが', 'すきです。'], meaning: 'I like sushi.' }, quiz: { question: 'Which particle commonly marks the thing someone likes?', choices: ['が', 'を', 'で'], answer: 'が' }, fill: { question: 'だれ＿ きますか。', choices: ['が', 'を', 'で'], answer: 'が' }, translation: { question: 'Choose “I like sushi.”', choices: ['わたしは すしが すきです。', 'わたしが すしを すきです。', 'わたしで すしは すきます。'], answer: 'わたしは すしが すきです。' }, speakingPrompt: 'Say what you like using は for the topic and が with 好き.' }),

  lesson({ id: 'o-object', order: 7, group: 'Particles', title: 'を (o) · Object marker', point: 'を', purpose: 'Mark the direct object of an action. In modern standard Japanese, を is pronounced “o”.', explanation: 'Put を after the thing that is read, eaten, watched, or otherwise acted on. It does not mark the subject.', structure: 'Object + を + action verb', examples: [
    ex('りんごを たべます。', 'Ringo o tabemasu.', 'I eat an apple.', 'りんご = apple', 'を = object marker', 'たべます = eat'),
    ex('ほんを よみます。', 'Hon o yomimasu.', 'I read a book.', 'ほん = book', 'を = object marker', 'よみます = read'),
    ex('みずを のみます。', 'Mizu o nomimasu.', 'I drink water.', 'みず = water', 'を = object marker', 'のみます = drink'),
    ex('えいがを みます。', 'Eiga o mimasu.', 'I watch a movie.', 'えいが = movie', 'を = object marker', 'みます = watch'),
    ex('日本語を べんきょうします。', 'Nihongo o benkyou shimasu.', 'I study Japanese.', '日本語 = Japanese', 'を = object marker', 'べんきょうします = study'),
  ], mistakes: [{ wrong: 'りんごは たべます。 (when intending “eat an apple” as object)', correction: 'りんごを たべます。', note: 'Use を for the object being eaten. は would make the apple the topic.' }], build: { tokens: ['たべます。', 'りんごを'], solution: ['りんごを', 'たべます。'], meaning: 'I eat an apple.' }, quiz: { question: 'Which particle marks the thing being read?', choices: ['を', 'が', 'に'], answer: 'を' }, fill: { question: 'みず＿ のみます。', choices: ['を', 'は', 'で'], answer: 'を' }, translation: { question: 'Choose “I watch a movie.”', choices: ['えいがを みます。', 'えいがに みます。', 'えいがが みます。'], answer: 'えいがを みます。' }, speakingPrompt: 'Name something you eat or drink using を.' }),

  lesson({ id: 'ni-uses', order: 8, group: 'Particles', title: 'に (ni) · Time, destination, and more', point: 'に', purpose: 'Mark a specific time, a destination, or the target of an action. Its meaning depends on the sentence.', explanation: 'Use に for clock times and destinations with verbs such as 行く. With います/あります, it marks where something exists. Do not use it for every place: actions happening at a place often use で.', structure: 'Time + に / Destination + に + movement / Place + に + います・あります', examples: [
    ex('七時に おきます。', 'Shichi-ji ni okimasu.', 'I get up at seven.', '七時 = seven o’clock', 'に = specific time', 'おきます = get up'),
    ex('学校に いきます。', 'Gakkou ni ikimasu.', 'I go to school.', '学校 = school', 'に = destination', 'いきます = go'),
    ex('へやに ねこが います。', 'Heya ni neko ga imasu.', 'There is a cat in the room.', 'へや = room', 'に = place of existence', 'ねこ = cat', 'が = subject', 'います = exists (living)'),
    ex('つくえの うえに ほんが あります。', 'Tsukue no ue ni hon ga arimasu.', 'There is a book on the desk.', 'つくえ = desk', 'の うえ = on top of', 'に = location', 'ほん = book', 'があります = exists (thing)'),
    ex('ともだちに でんわします。', 'Tomodachi ni denwa shimasu.', 'I call my friend.', 'ともだち = friend', 'に = target', 'でんわします = call'),
  ], mistakes: [{ wrong: 'としょかんに べんきょうします。', correction: 'としょかんで べんきょうします。', note: 'For an action happening at a place, use で. に marks a destination or existence location.' }], build: { tokens: ['いきます。', '学校に', 'あした'], solution: ['あした', '学校に', 'いきます。'], meaning: 'I will go to school tomorrow.' }, quiz: { question: 'Which particle follows a specific clock time?', choices: ['に', 'で', 'を'], answer: 'に' }, fill: { question: '七時＿ おきます。', choices: ['に', 'で', 'を'], answer: 'に' }, translation: { question: 'Choose “I go to school.”', choices: ['学校に いきます。', '学校で います。', '学校を いきます。'], answer: '学校に いきます。' }, speakingPrompt: 'Say a time or destination sentence using に.' }),

  lesson({ id: 'de-place-means', order: 9, group: 'Particles', title: 'で (de) · Place of action and means', point: 'で', purpose: 'Show where an action happens or what tool/transport is used.', explanation: 'Use で with an activity’s location: study at the library. It can also name a means, such as travelling by bus. Compare destination に with action place で.', structure: 'Action place + で + action / Means + で + action', examples: [
    ex('としょかんで べんきょうします。', 'Toshokan de benkyou shimasu.', 'I study at the library.', 'としょかん = library', 'で = place of action', 'べんきょうします = study'),
    ex('うちで ごはんを たべます。', 'Uchi de gohan o tabemasu.', 'I eat a meal at home.', 'うち = home', 'で = place of action', 'ごはん = meal/rice', 'を = object', 'たべます = eat'),
    ex('バスで 学校に いきます。', 'Basu de gakkou ni ikimasu.', 'I go to school by bus.', 'バス = bus', 'で = means', '学校 = school', 'に = destination', 'いきます = go'),
    ex('はしで たべます。', 'Hashi de tabemasu.', 'I eat with chopsticks.', 'はし = chopsticks', 'で = tool', 'たべます = eat'),
    ex('こうえんで あそびます。', 'Kouen de asobimasu.', 'I play at the park.', 'こうえん = park', 'で = place of action', 'あそびます = play'),
  ], mistakes: [{ wrong: 'としょかんに べんきょうします。', correction: 'としょかんで べんきょうします。', note: 'Study is an action taking place at the library, so use で.' }, { wrong: 'バスに 学校へ いきます。', correction: 'バスで 学校へ いきます。', note: 'Use で for the means of transport.' }], build: { tokens: ['べんきょうします。', 'で', 'としょかん'], solution: ['としょかん', 'で', 'べんきょうします。'], meaning: 'I study at the library.' }, quiz: { question: 'Which particle marks the place where you study?', choices: ['で', 'に', 'を'], answer: 'で' }, fill: { question: 'バス＿ 学校に いきます。', choices: ['で', 'に', 'を'], answer: 'で' }, translation: { question: 'Choose “I study at the library.”', choices: ['としょかんで べんきょうします。', 'としょかんに べんきょうします。', 'としょかんを べんきょうします。'], answer: 'としょかんで べんきょうします。' }, speakingPrompt: 'Describe one action and where you do it using で.' }),

  lesson({ id: 'mo-also', order: 10, group: 'Particles', title: 'も (mo) · Also / too', point: 'も', purpose: 'Say that something is also true for another person or thing.', explanation: 'も can replace は, が, or を when the meaning is “also/too”. The other sentence pattern stays the same.', structure: 'Noun + も + information/action', examples: [
    ex('わたしも がくせいです。', 'Watashi mo gakusei desu.', 'I am a student too.', 'わたし = I', 'も = also', 'がくせい = student', 'です = polite ending'),
    ex('これも わたしの ほんです。', 'Kore mo watashi no hon desu.', 'This is my book too.', 'これ = this', 'も = also', 'わたしの = my', 'ほん = book', 'です = is'),
    ex('コーヒーも のみます。', 'Koohii mo nomimasu.', 'I drink coffee too.', 'コーヒー = coffee', 'も = also (object)', 'のみます = drink'),
    ex('日曜日も はたらきます。', 'Nichiyoubi mo hatarakimasu.', 'I work on Sundays too.', '日曜日 = Sunday', 'も = also', 'はたらきます = work'),
    ex('田中さんも きます。', 'Tanaka-san mo kimasu.', 'Tanaka is coming too.', '田中さん = Tanaka', 'も = also', 'きます = comes'),
  ], mistakes: [{ wrong: 'わたしはも がくせいです。', correction: 'わたしも がくせいです。', note: 'In this “also” pattern, も takes the place of は.' }], build: { tokens: ['も', 'わたし', 'がくせいです。'], solution: ['わたし', 'も', 'がくせいです。'], meaning: 'I am a student too.' }, quiz: { question: 'Which particle means “also” here?', choices: ['も', 'の', 'か'], answer: 'も' }, fill: { question: 'わたし＿ がくせいです。 (I am a student too.)', choices: ['も', 'はも', 'を'], answer: 'も' }, translation: { question: 'Choose “I am a student too.”', choices: ['わたしも がくせいです。', 'わたしは がくせいを。', 'わたしがも がくせいです。'], answer: 'わたしも がくせいです。' }, speakingPrompt: 'Add yourself to a sentence with も.' }),

  lesson({ id: 'kore-sore-are', order: 11, group: 'Particles', title: 'これ・それ・あれ · This and that', point: 'これ / それ / あれ', purpose: 'Point to things based on their distance from the speaker and listener.', explanation: 'これ = this near me; それ = that near you or already mentioned; あれ = that over there, away from both. These stand alone. Before a noun, use この・その・あの.', structure: 'これ・それ・あれ + は + noun + です', examples: [
    ex('これは ほんです。', 'Kore wa hon desu.', 'This is a book.', 'これ = this (near me)', 'は = topic', 'ほん = book', 'です = is'),
    ex('それは かさです。', 'Sore wa kasa desu.', 'That is an umbrella (near you).', 'それ = that (near you)', 'は = topic', 'かさ = umbrella', 'です = is'),
    ex('あれは 山です。', 'Are wa yama desu.', 'That over there is a mountain.', 'あれ = that over there', 'は = topic', '山 = mountain', 'です = is'),
    ex('この えいがは おもしろいです。', 'Kono eiga wa omoshiroi desu.', 'This movie is interesting.', 'この = this (before a noun)', 'えいが = movie', 'は = topic', 'おもしろい = interesting'),
    ex('その かばんは あたらしいです。', 'Sono kaban wa atarashii desu.', 'That bag near you is new.', 'その = that (before a noun)', 'かばん = bag', 'は = topic', 'あたらしい = new'),
  ], mistakes: [{ wrong: 'このは ほんです。', correction: 'これは ほんです。 / このほんは …', note: 'これ stands alone. この must come directly before a noun.' }], build: { tokens: ['ほんです。', 'これは'], solution: ['これは', 'ほんです。'], meaning: 'This is a book.' }, quiz: { question: 'Which word means “that over there”?', choices: ['あれ', 'これ', 'それ'], answer: 'あれ' }, fill: { question: '＿ は ほんです。 (This, near me)', choices: ['これ', 'この', 'あの'], answer: 'これ' }, translation: { question: 'Choose “This is a book.”', choices: ['これは ほんです。', 'このは ほんです。', 'それを ほんです。'], answer: 'これは ほんです。' }, speakingPrompt: 'Point to something and describe it with これ, それ, or あれ.' }),

  lesson({ id: 'arimasu-imasu', order: 12, group: 'Particles', title: 'あります・います · Things and living beings', point: 'あります / います', purpose: 'Say that something exists or is located somewhere.', explanation: 'Use あります for objects and plants; use います for people and animals. Mark the location with に and the thing/person that exists with が.', structure: 'Place + に + thing/person + が + あります / います', examples: [
    ex('つくえの うえに ほんが あります。', 'Tsukue no ue ni hon ga arimasu.', 'There is a book on the desk.', 'つくえ = desk', 'の うえ = on top of', 'に = location', 'ほん = book', 'が = subject', 'あります = exists (thing)'),
    ex('へやに ねこが います。', 'Heya ni neko ga imasu.', 'There is a cat in the room.', 'へや = room', 'に = location', 'ねこ = cat', 'が = subject', 'います = exists (animal)'),
    ex('こうえんに 子どもが います。', 'Kouen ni kodomo ga imasu.', 'There are children in the park.', 'こうえん = park', 'に = location', '子ども = child', 'が = subject', 'います = exist (people)'),
    ex('庭に 木が あります。', 'Niwa ni ki ga arimasu.', 'There is a tree in the garden.', '庭 = garden', 'に = location', '木 = tree', 'が = subject', 'あります = exists (plant)'),
    ex('学校に としょかんが あります。', 'Gakkou ni toshokan ga arimasu.', 'There is a library at the school.', '学校 = school', 'に = location', 'としょかん = library', 'が = subject', 'あります = exists (place)'),
  ], mistakes: [{ wrong: 'へやに ねこが あります。', correction: 'へやに ねこが います。', note: 'Use います for animals and people.' }], build: { tokens: ['ねこが', 'います。', 'へやに'], solution: ['へやに', 'ねこが', 'います。'], meaning: 'There is a cat in the room.' }, quiz: { question: 'Which verb do you use for a cat?', choices: ['います', 'あります', 'です'], answer: 'います' }, fill: { question: 'つくえの うえに ほんが ＿。', choices: ['あります', 'います', 'します'], answer: 'あります' }, translation: { question: 'Choose “There is a cat in the room.”', choices: ['へやに ねこが います。', 'へやで ねこを あります。', 'へやは ねこが いますです。'], answer: 'へやに ねこが います。' }, speakingPrompt: 'Say what exists in a room using あります or います.' }),

  lesson({ id: 'masen-negative', order: 13, group: 'Verb forms', title: 'ません (masen) · Polite negative', point: 'ません', purpose: 'Say that you do not do something in a polite way.', explanation: 'Change a polite ます ending to ません: のみます → のみません. This is a polite non-past negative; context can describe a present habit or future plan.', structure: 'Verb stem + ません', examples: [
    ex('コーヒーを のみません。', 'Koohii o nomimasen.', 'I do not drink coffee.', 'コーヒー = coffee', 'を = object', 'のみません = do not drink'),
    ex('日曜日は はたらきません。', 'Nichiyoubi wa hatarakimasen.', 'I do not work on Sundays.', '日曜日 = Sunday', 'は = topic/contrast', 'はたらきません = do not work'),
    ex('きょうは テレビを みません。', 'Kyou wa terebi o mimasen.', 'I will not watch TV today.', 'きょう = today', 'は = topic', 'テレビ = TV', 'を = object', 'みません = do not watch'),
    ex('さかなを たべません。', 'Sakana o tabemasen.', 'I do not eat fish.', 'さかな = fish', 'を = object', 'たべません = do not eat'),
    ex('あしたは 学校へ いきません。', 'Ashita wa gakkou e ikimasen.', 'I will not go to school tomorrow.', 'あした = tomorrow', 'は = topic', '学校 = school', 'へ = toward', 'いきません = will not go'),
  ], mistakes: [{ wrong: 'のみますません', correction: 'のみません', note: 'Replace ます with ません; do not attach both endings.' }], build: { tokens: ['のみません。', 'コーヒーを'], solution: ['コーヒーを', 'のみません。'], meaning: 'I do not drink coffee.' }, quiz: { question: 'How do you make のみます negative politely?', choices: ['のみません', 'のみませんです', 'のまないます'], answer: 'のみません' }, fill: { question: 'たべます → たべ＿', choices: ['ません', 'ました', 'て'], answer: 'ません' }, translation: { question: 'Choose “I do not drink coffee.”', choices: ['コーヒーを のみません。', 'コーヒーを のみました。', 'コーヒーが のみます。'], answer: 'コーヒーを のみません。' }, speakingPrompt: 'Say one thing you do not do using ません.' }),

  lesson({ id: 'mashita-past', order: 14, group: 'Verb forms', title: 'ました (mashita) · Polite past', point: 'ました', purpose: 'Talk politely about an action that happened in the past.', explanation: 'Change the final ます of a polite verb to ました: たべます → たべました. The particle pattern stays the same.', structure: 'Verb stem + ました', examples: [
    ex('きのう えいがを みました。', 'Kinou eiga o mimashita.', 'I watched a movie yesterday.', 'きのう = yesterday', 'えいが = movie', 'を = object', 'みました = watched'),
    ex('パンを たべました。', 'Pan o tabemashita.', 'I ate bread.', 'パン = bread', 'を = object', 'たべました = ate'),
    ex('ともだちに あいました。', 'Tomodachi ni aimashita.', 'I met a friend.', 'ともだち = friend', 'に = person met', 'あいました = met'),
    ex('日本語を べんきょうしました。', 'Nihongo o benkyou shimashita.', 'I studied Japanese.', '日本語 = Japanese', 'を = object', 'べんきょうしました = studied'),
    ex('七時に おきました。', 'Shichi-ji ni okimashita.', 'I got up at seven.', '七時 = seven o’clock', 'に = time', 'おきました = got up'),
  ], mistakes: [{ wrong: 'たべますました', correction: 'たべました', note: 'Replace ます with ました.' }], build: { tokens: ['みました。', 'えいがを', 'きのう'], solution: ['きのう', 'えいがを', 'みました。'], meaning: 'I watched a movie yesterday.' }, quiz: { question: 'What is the polite past of たべます?', choices: ['たべました', 'たべません', 'たべて'], answer: 'たべました' }, fill: { question: 'みます → み＿', choices: ['ました', 'ません', 'です'], answer: 'ました' }, translation: { question: 'Choose “I studied Japanese.”', choices: ['日本語を べんきょうしました。', '日本語が べんきょうます。', '日本語で べんきょうません。'], answer: '日本語を べんきょうしました。' }, speakingPrompt: 'Say something you did yesterday using ました.' }),

  lesson({ id: 'masen-deshita', order: 15, group: 'Verb forms', title: 'ませんでした · Polite negative past', point: 'ませんでした', purpose: 'Say politely that you did not do something in the past.', explanation: 'Replace ます with ませんでした: のみます → のみませんでした. Use it for an action that did not happen.', structure: 'Verb stem + ませんでした', examples: [
    ex('きのう テレビを みませんでした。', 'Kinou terebi o mimasen deshita.', 'I did not watch TV yesterday.', 'きのう = yesterday', 'テレビ = TV', 'を = object', 'みませんでした = did not watch'),
    ex('あさごはんを たべませんでした。', 'Asagohan o tabemasen deshita.', 'I did not eat breakfast.', 'あさごはん = breakfast', 'を = object', 'たべませんでした = did not eat'),
    ex('コーヒーを のみませんでした。', 'Koohii o nomimasen deshita.', 'I did not drink coffee.', 'コーヒー = coffee', 'を = object', 'のみませんでした = did not drink'),
    ex('学校へ いきませんでした。', 'Gakkou e ikimasen deshita.', 'I did not go to school.', '学校 = school', 'へ = toward', 'いきませんでした = did not go'),
    ex('ほんを よみませんでした。', 'Hon o yomimasen deshita.', 'I did not read a book.', 'ほん = book', 'を = object', 'よみませんでした = did not read'),
  ], mistakes: [{ wrong: 'のみませんました', correction: 'のみませんでした', note: 'The complete negative past ending is ませんでした.' }], build: { tokens: ['みませんでした。', 'きのう', 'テレビを'], solution: ['きのう', 'テレビを', 'みませんでした。'], meaning: 'I did not watch TV yesterday.' }, quiz: { question: 'Which is the polite negative past of のみます?', choices: ['のみませんでした', 'のみました', 'のみません'], answer: 'のみませんでした' }, fill: { question: 'よみます → よみ＿', choices: ['ませんでした', 'ました', 'ません'], answer: 'ませんでした' }, translation: { question: 'Choose “I did not go to school.”', choices: ['学校へ いきませんでした。', '学校へ いきました。', '学校で いきません。'], answer: '学校へ いきませんでした。' }, speakingPrompt: 'Say one thing you did not do yesterday.' }),

  lesson({ id: 'tai-want', order: 16, group: 'Verb forms', title: 'たいです · Want to do', point: 'たいです', purpose: 'Say what you want to do using a polite expression.', explanation: 'Take the ます-stem and add たいです: たべます → たべたいです. The wanted activity’s object is commonly marked with を; が is also heard with 好き-like nuance.', structure: 'Verb ます-stem + たいです', examples: [
    ex('すしを たべたいです。', 'Sushi o tabetai desu.', 'I want to eat sushi.', 'すし = sushi', 'を = object', 'たべたいです = want to eat'),
    ex('日本へ いきたいです。', 'Nihon e ikitai desu.', 'I want to go to Japan.', '日本 = Japan', 'へ = toward', 'いきたいです = want to go'),
    ex('水を のみたいです。', 'Mizu o nomitai desu.', 'I want to drink water.', '水 = water', 'を = object', 'のみたいです = want to drink'),
    ex('日本語を べんきょうしたいです。', 'Nihongo o benkyou shitai desu.', 'I want to study Japanese.', '日本語 = Japanese', 'を = object', 'べんきょうしたいです = want to study'),
    ex('ともだちに あいたいです。', 'Tomodachi ni aitai desu.', 'I want to meet a friend.', 'ともだち = friend', 'に = person met', 'あいたいです = want to meet'),
  ], mistakes: [{ wrong: 'たべますたいです', correction: 'たべたいです', note: 'Use the ます-stem: remove ます, then add たいです.' }], build: { tokens: ['です。', 'たべたい', 'すしを'], solution: ['すしを', 'たべたい', 'です。'], meaning: 'I want to eat sushi.' }, quiz: { question: 'How do you say “want to drink” from のみます?', choices: ['のみたい', 'のみますたい', 'のんたい'], answer: 'のみたい' }, fill: { question: 'いきます → いき＿です。', choices: ['たい', 'ますたい', 'て'], answer: 'たい' }, translation: { question: 'Choose “I want to go to Japan.”', choices: ['日本へ いきたいです。', '日本を いきますたい。', '日本で いきました。'], answer: '日本へ いきたいです。' }, speakingPrompt: 'Tell Sakura one thing you want to do, using たいです.' }),

  lesson({ id: 'kara-made', order: 17, group: 'Verb forms', title: 'から・まで · From and until', point: 'から / まで', purpose: 'Show a starting point and an ending point in time or place.', explanation: 'から marks “from”; まで marks “until” or “up to”. They can be used together or separately.', structure: 'Start + から + end + まで', examples: [
    ex('九時から 五時まで はたらきます。', 'Ku-ji kara go-ji made hatarakimasu.', 'I work from nine to five.', '九時 = nine o’clock', 'から = from', '五時 = five o’clock', 'まで = until', 'はたらきます = work'),
    ex('月曜日から 金曜日まで 学校へ いきます。', 'Getsuyoubi kara kinyoubi made gakkou e ikimasu.', 'I go to school from Monday to Friday.', '月曜日 = Monday', 'から = from', '金曜日 = Friday', 'まで = until', '学校へ = to school'),
    ex('ここから 駅まで あるきます。', 'Koko kara eki made arukimasu.', 'I walk from here to the station.', 'ここ = here', 'から = from', '駅 = station', 'まで = up to', 'あるきます = walk'),
    ex('三時から 日本語を べんきょうします。', 'San-ji kara nihongo o benkyou shimasu.', 'I study Japanese from three.', '三時 = three o’clock', 'から = from', '日本語 = Japanese', 'を = object', 'べんきょうします = study'),
    ex('うちから 学校まで バスで いきます。', 'Uchi kara gakkou made basu de ikimasu.', 'I go from home to school by bus.', 'うち = home', 'から = from', '学校 = school', 'まで = to', 'バスで = by bus', 'いきます = go'),
  ], mistakes: [{ wrong: '九時まで 五時から', correction: '九時から 五時まで', note: 'Put から after the starting point and まで after the end point.' }], build: { tokens: ['はたらきます。', '五時まで', '九時から'], solution: ['九時から', '五時まで', 'はたらきます。'], meaning: 'I work from nine to five.' }, quiz: { question: 'Which particle marks the starting point?', choices: ['から', 'まで', 'で'], answer: 'から' }, fill: { question: '九時＿ 五時まで', choices: ['から', 'まで', 'に'], answer: 'から' }, translation: { question: 'Choose “I work from nine to five.”', choices: ['九時から 五時まで はたらきます。', '九時まで 五時から はたらきます。', '九時に 五時を はたらきます。'], answer: '九時から 五時まで はたらきます。' }, speakingPrompt: 'Tell Sakura when an activity starts and ends.' }),

  lesson({ id: 'ka-questions', order: 18, group: 'Verb forms', title: 'か (ka) · Polite questions', point: 'か', purpose: 'Turn a polite statement into a yes/no question.', explanation: 'Add か to the end of a polite sentence. In writing, a question mark is optional; the particle か marks the question.', structure: 'Polite sentence + か', examples: [
    ex('学生ですか。', 'Gakusei desu ka?', 'Are you a student?', '学生 = student', 'です = polite ending', 'か = question marker'),
    ex('これは あなたの ほんですか。', 'Kore wa anata no hon desu ka?', 'Is this your book?', 'これ = this', 'は = topic', 'あなたの = your', 'ほん = book', 'ですか = question'),
    ex('コーヒーを のみますか。', 'Koohii o nomimasu ka?', 'Do you drink coffee?', 'コーヒー = coffee', 'を = object', 'のみます = drink', 'か = question'),
    ex('あした 学校へ いきますか。', 'Ashita gakkou e ikimasu ka?', 'Will you go to school tomorrow?', 'あした = tomorrow', '学校へ = to school', 'いきます = go', 'か = question'),
    ex('日本語は むずかしいですか。', 'Nihongo wa muzukashii desu ka?', 'Is Japanese difficult?', '日本語 = Japanese', 'は = topic', 'むずかしい = difficult', 'ですか = question'),
  ], mistakes: [{ wrong: '学生ですを？', correction: '学生ですか。', note: 'Use か to make a polite question; を marks an object.' }], build: { tokens: ['か。', '学生です'], solution: ['学生です', 'か。'], meaning: 'Are you a student?' }, quiz: { question: 'Which particle marks a polite question?', choices: ['か', 'を', 'の'], answer: 'か' }, fill: { question: '学生です＿。', choices: ['か', 'を', 'で'], answer: 'か' }, translation: { question: 'Choose “Do you drink coffee?”', choices: ['コーヒーを のみますか。', 'コーヒーに のみます。', 'コーヒーが のみですか。'], answer: 'コーヒーを のみますか。' }, speakingPrompt: 'Ask Sakura a polite yes/no question ending in か.' }),
];

export const grammarGroups = ['Foundations', 'Particles', 'Verb forms'] as const;
export function getGrammarLesson(id: string | undefined) {
  return grammarLessons.find((item) => item.id === id);
}
