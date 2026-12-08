export type LessonContentItemSeed = {
  id: string;
  contentType: 'kana' | 'phrase' | 'vocabulary' | 'grammar';
  japaneseText: string;
  reading: string;
  romaji: string;
  englishMeaning: string;
  exampleSentence: string;
  exampleReading: string;
  exampleTranslation: string;
  note: string;
  orderIndex: number;
};

export type LessonExerciseSeed = {
  id: string;
  type: 'mcq';
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  difficulty: 'easy' | 'medium';
  points: number;
};

export type LessonSeed = {
  slug: string;
  title: string;
  description: string;
  level: 'N5';
  category: 'hiragana' | 'conversation' | 'grammar' | 'numbers';
  orderIndex: number;
  estimatedMinutes: number;
  learningObjectives: string[];
  content: LessonContentItemSeed[];
  exercises: LessonExerciseSeed[];
  references: { id: string; title: string; publisher: string; url: string; usedFor: string }[];
};

const references: LessonSeed['references'] = [
  {
    id: 'jlpt-level-summary',
    title: 'N1–N5: Summary of Linguistic Competence Required for Each Level',
    publisher: 'Japanese-Language Proficiency Test (Japan Foundation and JEES)',
    url: 'https://www.jlpt.jp/e/about/levelsummary.html',
    usedFor: 'Broad N5 scope and the balance of language knowledge, reading, and listening.',
  },
  {
    id: 'jf-marugoto-a1',
    title: 'Marugoto: Starter (A1) and its teaching approach',
    publisher: 'The Japan Foundation',
    url: 'https://marugoto.jpf.go.jp/en/teacher/feature/',
    usedFor: 'Beginner-friendly, communication-centered sequencing and use of language in context.',
  },
];

export const n5Lessons: LessonSeed[] = [
  {
    slug: 'hiragana-vowels',
    title: 'Hiragana: the five vowels',
    description: 'Meet あ・い・う・え・お and connect each shape with its sound.',
    level: 'N5',
    category: 'hiragana',
    orderIndex: 1,
    estimatedMinutes: 8,
    learningObjectives: ['Recognize the five basic hiragana vowels.', 'Read each character aloud using its romaji cue.'],
    content: [
      { id: 'a', contentType: 'kana', japaneseText: 'あ', reading: 'あ', romaji: 'a', englishMeaning: 'The sound “a”, as in “father”.', exampleSentence: 'あさ', exampleReading: 'あさ', exampleTranslation: 'morning', note: 'A hiragana character represents a mora, a rhythmic sound unit.', orderIndex: 1 },
      { id: 'i', contentType: 'kana', japaneseText: 'い', reading: 'い', romaji: 'i', englishMeaning: 'The sound “i”, like “ee” in “see”.', exampleSentence: 'いえ', exampleReading: 'いえ', exampleTranslation: 'house', note: 'Keep the vowel short and clear.', orderIndex: 2 },
      { id: 'u', contentType: 'kana', japaneseText: 'う', reading: 'う', romaji: 'u', englishMeaning: 'The sound “u”, like “oo” in “food”, with relaxed lips.', exampleSentence: 'うえ', exampleReading: 'うえ', exampleTranslation: 'above; up', note: 'Japanese う is usually less rounded than English “oo”.', orderIndex: 3 },
      { id: 'e', contentType: 'kana', japaneseText: 'え', reading: 'え', romaji: 'e', englishMeaning: 'The sound “e”, like “e” in “get”.', exampleSentence: 'え', exampleReading: 'え', exampleTranslation: 'picture; drawing', note: 'This word can mean a picture or drawing.', orderIndex: 4 },
      { id: 'o', contentType: 'kana', japaneseText: 'お', reading: 'お', romaji: 'o', englishMeaning: 'The sound “o”, like “o” in “open”.', exampleSentence: 'おいしい', exampleReading: 'おいしい', exampleTranslation: 'delicious', note: 'Read each kana in order: o-i-shi-i.', orderIndex: 5 },
    ],
    exercises: [
      { id: 'vowels-1', type: 'mcq', question: 'Which hiragana represents the sound “e”?', options: ['あ', 'え', 'お', 'い'], answerIndex: 1, explanation: 'え is read as “e”.', difficulty: 'easy', points: 10 },
      { id: 'vowels-2', type: 'mcq', question: 'How do you read いえ?', options: ['ie', 'ue', 'ao', 'oi'], answerIndex: 0, explanation: 'Read the characters in order: い (i) + え (e) = ie.', difficulty: 'easy', points: 10 },
    ],
    references,
  },
  {
    slug: 'first-greetings',
    title: 'First greetings and introductions',
    description: 'Use a polite greeting, say your name, and close an introduction naturally.',
    level: 'N5',
    category: 'conversation',
    orderIndex: 2,
    estimatedMinutes: 10,
    learningObjectives: ['Use はじめまして when meeting someone for the first time.', 'Introduce yourself with わたしは…です.', 'Recognize よろしくおねがいします as a polite closing.'],
    content: [
      { id: 'hajimemashite', contentType: 'phrase', japaneseText: 'はじめまして', reading: 'はじめまして', romaji: 'hajimemashite', englishMeaning: 'Nice to meet you. (first meeting)', exampleSentence: 'はじめまして。', exampleReading: 'はじめまして。', exampleTranslation: 'Nice to meet you.', note: 'Used at the beginning of a first introduction.', orderIndex: 1 },
      { id: 'watashi', contentType: 'vocabulary', japaneseText: 'わたし', reading: 'わたし', romaji: 'watashi', englishMeaning: 'I; me', exampleSentence: 'わたしはアキです。', exampleReading: 'わたしはあきです。', exampleTranslation: 'I’m Aki.', note: 'A neutral, polite way to say “I”.', orderIndex: 2 },
      { id: 'desu', contentType: 'grammar', japaneseText: 'です', reading: 'です', romaji: 'desu', englishMeaning: 'Polite sentence ending; “am/is/are” in this pattern.', exampleSentence: 'ケンです。', exampleReading: 'けんです。', exampleTranslation: 'I’m Ken. / It’s Ken.', note: 'Japanese often leaves out a subject that is clear from context.', orderIndex: 3 },
      { id: 'yoroshiku', contentType: 'phrase', japaneseText: 'よろしくおねがいします', reading: 'よろしくおねがいします', romaji: 'yoroshiku onegaishimasu', englishMeaning: 'A polite closing to an introduction; roughly, “I look forward to knowing you”.', exampleSentence: 'はじめまして。アキです。よろしくおねがいします。', exampleReading: 'はじめまして。あきです。よろしくおねがいします。', exampleTranslation: 'Nice to meet you. I’m Aki. It’s nice to meet you.', note: 'There is no exact one-word English equivalent; choose a natural translation for the situation.', orderIndex: 4 },
    ],
    exercises: [
      { id: 'greetings-1', type: 'mcq', question: 'Which phrase is commonly used when meeting someone for the first time?', options: ['おやすみなさい', 'はじめまして', 'いただきます', 'さようなら'], answerIndex: 1, explanation: 'はじめまして is used for a first meeting.', difficulty: 'easy', points: 10 },
      { id: 'greetings-2', type: 'mcq', question: 'What does わたしはアキです mean?', options: ['Aki is over there.', 'I’m Aki.', 'Good morning, Aki.', 'Aki likes tea.'], answerIndex: 1, explanation: 'わたしは…です is a polite “I am …” introduction pattern.', difficulty: 'easy', points: 10 },
    ],
    references,
  },
  {
    slug: 'basic-desu-sentences',
    title: 'Build a simple sentence with です',
    description: 'Introduce a topic with は, make a polite statement, and turn it into a question.',
    level: 'N5',
    category: 'grammar',
    orderIndex: 3,
    estimatedMinutes: 10,
    learningObjectives: ['Recognize the topic marker は.', 'Build a polite noun sentence with です.', 'Make a yes/no question by adding か.'],
    content: [
      { id: 'topic-wa', contentType: 'grammar', japaneseText: 'N は N です', reading: 'N は N です', romaji: 'N wa N desu', englishMeaning: 'As for N, it is N. A common polite noun sentence pattern.', exampleSentence: 'わたしはがくせいです。', exampleReading: 'わたしはがくせいです。', exampleTranslation: 'I am a student.', note: 'は is written ha but pronounced “wa” when it marks the topic.', orderIndex: 1 },
      { id: 'gakusei', contentType: 'vocabulary', japaneseText: 'がくせい', reading: 'がくせい', romaji: 'gakusei', englishMeaning: 'student', exampleSentence: 'アキさんはがくせいです。', exampleReading: 'あきさんはがくせいです。', exampleTranslation: 'Aki is a student.', note: 'さん is a polite title used after another person’s name.', orderIndex: 2 },
      { id: 'question-ka', contentType: 'grammar', japaneseText: 'ですか', reading: 'ですか', romaji: 'desu ka', englishMeaning: 'A polite yes/no question ending.', exampleSentence: 'アキさんはがくせいですか。', exampleReading: 'あきさんはがくせいですか。', exampleTranslation: 'Is Aki a student?', note: 'In polite Japanese, か at the end marks a question; a question mark is optional.', orderIndex: 3 },
    ],
    exercises: [
      { id: 'desu-1', type: 'mcq', question: 'In 「わたしはがくせいです」, how is the topic marker は pronounced?', options: ['ha', 'wa', 'pa', 'ba'], answerIndex: 1, explanation: 'The topic particle は is pronounced “wa”.', difficulty: 'easy', points: 10 },
      { id: 'desu-2', type: 'mcq', question: 'Which ending makes this a polite yes/no question: 「がくせいです___」?', options: ['ね', 'を', 'か', 'に'], answerIndex: 2, explanation: 'Add か to form a polite question: がくせいですか。', difficulty: 'easy', points: 10 },
    ],
    references,
  },
  {
    slug: 'numbers-one-to-ten',
    title: 'Numbers 1–10',
    description: 'Read the basic numbers and use one in a simple question about age.',
    level: 'N5',
    category: 'numbers',
    orderIndex: 4,
    estimatedMinutes: 8,
    learningObjectives: ['Recognize the readings of 1–10.', 'Ask someone’s age politely with なんさいですか.'],
    content: [
      { id: 'ichi', contentType: 'vocabulary', japaneseText: 'いち', reading: 'いち', romaji: 'ichi', englishMeaning: 'one (1)', exampleSentence: 'いち、に、さん', exampleReading: 'いち、に、さん', exampleTranslation: 'one, two, three', note: 'The readings of numbers can change with counters; learn each counter with examples.', orderIndex: 1 },
      { id: 'ni', contentType: 'vocabulary', japaneseText: 'に', reading: 'に', romaji: 'ni', englishMeaning: 'two (2)', exampleSentence: 'に、さん、よん', exampleReading: 'に、さん、よん', exampleTranslation: 'two, three, four', note: 'Four also has the reading よん in many everyday counting contexts.', orderIndex: 2 },
      { id: 'san', contentType: 'vocabulary', japaneseText: 'さん', reading: 'さん', romaji: 'san', englishMeaning: 'three (3)', exampleSentence: 'さん、よん、ご', exampleReading: 'さん、よん、ご', exampleTranslation: 'three, four, five', note: 'Do not confuse the number さん with the name title さん; context distinguishes them.', orderIndex: 3 },
      { id: 'yon', contentType: 'vocabulary', japaneseText: 'よん', reading: 'よん', romaji: 'yon', englishMeaning: 'four (4)', exampleSentence: 'よん、ご、ろく', exampleReading: 'よん、ご、ろく', exampleTranslation: 'four, five, six', note: 'よん is a common reading of 4 when counting.', orderIndex: 4 },
      { id: 'go', contentType: 'vocabulary', japaneseText: 'ご', reading: 'ご', romaji: 'go', englishMeaning: 'five (5)', exampleSentence: 'ご、ろく、なな', exampleReading: 'ご、ろく、なな', exampleTranslation: 'five, six, seven', note: 'The vowel is short: go, not “go” with a long English diphthong.', orderIndex: 5 },
      { id: 'roku', contentType: 'vocabulary', japaneseText: 'ろく', reading: 'ろく', romaji: 'roku', englishMeaning: 'six (6)', exampleSentence: 'ろく、なな、はち', exampleReading: 'ろく、なな、はち', exampleTranslation: 'six, seven, eight', note: 'Japanese ら-row sounds are made with a light tap of the tongue.', orderIndex: 6 },
      { id: 'nana', contentType: 'vocabulary', japaneseText: 'なな', reading: 'なな', romaji: 'nana', englishMeaning: 'seven (7)', exampleSentence: 'なな、はち、きゅう', exampleReading: 'なな、はち、きゅう', exampleTranslation: 'seven, eight, nine', note: 'なな is a common reading of 7 when counting.', orderIndex: 7 },
      { id: 'hachi', contentType: 'vocabulary', japaneseText: 'はち', reading: 'はち', romaji: 'hachi', englishMeaning: 'eight (8)', exampleSentence: 'はち、きゅう、じゅう', exampleReading: 'はち、きゅう、じゅう', exampleTranslation: 'eight, nine, ten', note: 'The ち is pronounced “chi”.', orderIndex: 8 },
      { id: 'kyuu', contentType: 'vocabulary', japaneseText: 'きゅう', reading: 'きゅう', romaji: 'kyuu', englishMeaning: 'nine (9)', exampleSentence: 'きゅう、じゅう', exampleReading: 'きゅう、じゅう', exampleTranslation: 'nine, ten', note: 'The small ゅ combines with き to make “kyu”.', orderIndex: 9 },
      { id: 'juu', contentType: 'vocabulary', japaneseText: 'じゅう', reading: 'じゅう', romaji: 'juu', englishMeaning: 'ten (10)', exampleSentence: 'じゅう', exampleReading: 'じゅう', exampleTranslation: 'ten', note: 'The long vowel is held for two morae: ju-u.', orderIndex: 10 },
      { id: 'age-question', contentType: 'phrase', japaneseText: 'なんさいですか', reading: 'なんさいですか', romaji: 'nan-sai desu ka', englishMeaning: 'How old are you? (polite)', exampleSentence: 'なんさいですか。', exampleReading: 'なんさいですか。', exampleTranslation: 'How old are you?', note: 'Age questions can feel personal; ask only when appropriate.', orderIndex: 11 },
    ],
    exercises: [
      { id: 'numbers-1', type: 'mcq', question: 'What is the usual reading of 3 in this basic counting sequence?', options: ['いち', 'に', 'さん', 'ご'], answerIndex: 2, explanation: 'The number 3 is さん (san).', difficulty: 'easy', points: 10 },
      { id: 'numbers-2', type: 'mcq', question: 'What does 「なんさいですか」 ask?', options: ['Where are you from?', 'How old are you?', 'What is your name?', 'What time is it?'], answerIndex: 1, explanation: 'なんさいですか is a polite way to ask someone’s age.', difficulty: 'easy', points: 10 },
    ],
    references,
  },
];

function appendLessonContent(slug: string, content: LessonContentItemSeed[], exercises: LessonExerciseSeed[] = []) {
  const lesson = n5Lessons.find((item) => item.slug === slug);
  if (!lesson) throw new Error(`Unknown N5 lesson: ${slug}`);
  lesson.content.push(...content);
  lesson.exercises.push(...exercises);
}

function lessonItem(value: Omit<LessonContentItemSeed, 'note'> & { note?: string }): LessonContentItemSeed {
  if (value.contentType === 'vocabulary') {
    return { ...value, exampleSentence: '', exampleReading: '', exampleTranslation: '', note: value.note ?? '' };
  }
  return { ...value, note: value.note ?? '' };
}

function lessonQuiz(id: string, question: string, options: string[], answerIndex: number, explanation: string): LessonExerciseSeed {
  return { id, type: 'mcq', question, options, answerIndex, explanation, difficulty: 'easy', points: 10 };
}

// Additions transcribed from KANORA N5 Lesson Content. Existing lesson IDs,
// order, content items, and exercises above remain unchanged.
appendLessonContent('first-greetings', [
  lessonItem({ id: 'ohayou-gozaimasu', contentType: 'phrase', japaneseText: 'おはようございます', reading: 'おはようございます', romaji: 'ohayou gozaimasu', englishMeaning: 'Good morning (polite)', exampleSentence: 'おはようございます。', exampleReading: 'おはようございます。', exampleTranslation: 'Good morning.', orderIndex: 5 }),
  lessonItem({ id: 'konnichiwa', contentType: 'phrase', japaneseText: 'こんにちは', reading: 'こんにちは', romaji: 'konnichiwa', englishMeaning: 'Hello / good afternoon', exampleSentence: 'こんにちは。', exampleReading: 'こんにちは。', exampleTranslation: 'Hello.', note: 'The final は is read “wa”, because it was originally the topic particle.', orderIndex: 6 }),
  lessonItem({ id: 'konbanwa', contentType: 'phrase', japaneseText: 'こんばんは', reading: 'こんばんは', romaji: 'konbanwa', englishMeaning: 'Good evening', exampleSentence: 'こんばんは。', exampleReading: 'こんばんは。', exampleTranslation: 'Good evening.', note: 'The final は is read “wa”, because it was originally the topic particle.', orderIndex: 7 }),
  lessonItem({ id: 'sayounara', contentType: 'phrase', japaneseText: 'さようなら', reading: 'さようなら', romaji: 'sayounara', englishMeaning: 'Goodbye (often for a longer parting)', exampleSentence: 'さようなら。', exampleReading: 'さようなら。', exampleTranslation: 'Goodbye.', orderIndex: 8 }),
  lessonItem({ id: 'oyasuminasai', contentType: 'phrase', japaneseText: 'おやすみなさい', reading: 'おやすみなさい', romaji: 'oyasuminasai', englishMeaning: 'Good night', exampleSentence: 'おやすみなさい。', exampleReading: 'おやすみなさい。', exampleTranslation: 'Good night.', orderIndex: 9 }),
  lessonItem({ id: 'arigatou-gozaimasu', contentType: 'phrase', japaneseText: 'ありがとうございます', reading: 'ありがとうございます', romaji: 'arigatou gozaimasu', englishMeaning: 'Thank you (polite)', exampleSentence: 'ありがとうございます。', exampleReading: 'ありがとうございます。', exampleTranslation: 'Thank you.', orderIndex: 10 }),
  lessonItem({ id: 'sumimasen', contentType: 'phrase', japaneseText: 'すみません', reading: 'すみません', romaji: 'sumimasen', englishMeaning: 'Excuse me / I’m sorry', exampleSentence: 'すみません。', exampleReading: 'すみません。', exampleTranslation: 'Excuse me.', orderIndex: 11 }),
  lessonItem({ id: 'itadakimasu', contentType: 'phrase', japaneseText: 'いただきます', reading: 'いただきます', romaji: 'itadakimasu', englishMeaning: 'Said before eating', exampleSentence: 'いただきます。', exampleReading: 'いただきます。', exampleTranslation: 'Said before eating.', orderIndex: 12 }),
  lessonItem({ id: 'gochisousama-deshita', contentType: 'phrase', japaneseText: 'ごちそうさまでした', reading: 'ごちそうさまでした', romaji: 'gochisousama deshita', englishMeaning: 'Said after eating', exampleSentence: 'ごちそうさまでした。', exampleReading: 'ごちそうさまでした。', exampleTranslation: 'Said after eating.', orderIndex: 13 }),
  lessonItem({ id: 'jaa-ne', contentType: 'phrase', japaneseText: 'じゃあね', reading: 'じゃあね', romaji: 'jaa ne', englishMeaning: 'A casual goodbye', exampleSentence: 'じゃあね。', exampleReading: 'じゃあね。', exampleTranslation: 'See you.', note: 'Between friends, a casual goodbye such as じゃあね is more common than さようなら.', orderIndex: 14 }),
], [
  lessonQuiz('greetings-doc-1', 'It is 8 a.m. Which greeting fits?', ['こんばんは', 'おはようございます', 'おやすみなさい'], 1, 'おはようございます is used in the morning.'),
  lessonQuiz('greetings-doc-2', 'How is the final は in こんにちは pronounced?', ['ha', 'ho', 'wa'], 2, 'It is the old topic particle, which is read “wa”.'),
  lessonQuiz('greetings-doc-3', 'What do you say after a meal?', ['いただきます', 'すみません', 'ごちそうさまでした'], 2, 'いただきます comes before eating.'),
]);

appendLessonContent('basic-desu-sentences', [
  lessonItem({ id: 'namae', contentType: 'vocabulary', japaneseText: '名前', reading: 'なまえ', romaji: 'namae', englishMeaning: 'name', exampleSentence: 'わたしは マリアです。', exampleReading: 'わたしは マリアです。', exampleTranslation: 'Nice to meet you. I’m Maria.', orderIndex: 4 }),
  lessonItem({ id: 'sensei-doc', contentType: 'vocabulary', japaneseText: '先生', reading: 'せんせい', romaji: 'sensei', englishMeaning: 'teacher', exampleSentence: 'たなかさんは せんせいです。', exampleReading: 'たなかさんは せんせいです。', exampleTranslation: 'Mr./Ms. Tanaka is a teacher.', orderIndex: 5 }),
  lessonItem({ id: 'kaishain', contentType: 'vocabulary', japaneseText: '会社員', reading: 'かいしゃいん', romaji: 'kaishain', englishMeaning: 'company employee', exampleSentence: 'わたしは かいしゃいんです。', exampleReading: 'わたしは かいしゃいんです。', exampleTranslation: 'I am a company employee.', orderIndex: 6 }),
  lessonItem({ id: 'nihon', contentType: 'vocabulary', japaneseText: '日本', reading: 'にほん', romaji: 'Nihon', englishMeaning: 'Japan', exampleSentence: 'にほんです。', exampleReading: 'にほんです。', exampleTranslation: 'It is Japan.', orderIndex: 7 }),
  lessonItem({ id: 'jin-suffix', contentType: 'grammar', japaneseText: '〜人', reading: '〜じん', romaji: '-jin', englishMeaning: 'person from (a country)', exampleSentence: 'にほんじんです。', exampleReading: 'にほんじんです。', exampleTranslation: 'A person from Japan.', orderIndex: 8 }),
  lessonItem({ id: 'hajimemashite-doc', contentType: 'phrase', japaneseText: 'はじめまして', reading: 'はじめまして', romaji: 'hajimemashite', englishMeaning: 'Nice to meet you', exampleSentence: 'はじめまして。わたしは マリアです。', exampleReading: 'はじめまして。わたしは マリアです。', exampleTranslation: 'Nice to meet you. I’m Maria.', orderIndex: 9 }),
  lessonItem({ id: 'yoroshiku-doc', contentType: 'phrase', japaneseText: 'よろしくおねがいします', reading: 'よろしくおねがいします', romaji: 'yoroshiku onegaishimasu', englishMeaning: 'Pleased to meet you (polite set phrase)', exampleSentence: 'よろしくおねがいします。', exampleReading: 'よろしくおねがいします。', exampleTranslation: 'Pleased to meet you.', orderIndex: 10 }),
  lessonItem({ id: 'self-introduction-example-1', contentType: 'phrase', japaneseText: 'はじめまして。わたしは マリアです。', reading: 'はじめまして。わたしは マリアです。', romaji: 'Hajimemashite. Watashi wa Maria desu.', englishMeaning: 'Nice to meet you. I’m Maria.', exampleSentence: 'はじめまして。わたしは マリアです。', exampleReading: 'はじめまして。わたしは マリアです。', exampleTranslation: 'Nice to meet you. I’m Maria.', orderIndex: 11 }),
  lessonItem({ id: 'self-introduction-example-2', contentType: 'phrase', japaneseText: 'わたしは がくせいです。', reading: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.', englishMeaning: 'I’m a student.', exampleSentence: 'わたしは がくせいです。', exampleReading: 'わたしは がくせいです。', exampleTranslation: 'I’m a student.', orderIndex: 12 }),
  lessonItem({ id: 'self-introduction-example-3', contentType: 'phrase', japaneseText: 'たなかさんは せんせいです。', reading: 'たなかさんは せんせいです。', romaji: 'Tanaka-san wa sensei desu.', englishMeaning: 'Mr./Ms. Tanaka is a teacher.', exampleSentence: 'たなかさんは せんせいです。', exampleReading: 'たなかさんは せんせいです。', exampleTranslation: 'Mr./Ms. Tanaka is a teacher.', orderIndex: 13 }),
  lessonItem({ id: 'self-introduction-example-4', contentType: 'phrase', japaneseText: 'よろしくおねがいします。', reading: 'よろしくおねがいします。', romaji: 'Yoroshiku onegaishimasu.', englishMeaning: 'Pleased to meet you.', exampleSentence: 'よろしくおねがいします。', exampleReading: 'よろしくおねがいします。', exampleTranslation: 'Pleased to meet you.', orderIndex: 14 }),
], [
  lessonQuiz('intro-doc-1', 'Which self-introduction is correct?', ['わたしは マリアさんです', 'わたしは マリアです', 'わたしを マリアです'], 1, 'さん is never used for yourself, and the topic takes は, not を.'),
  lessonQuiz('intro-doc-2', 'How is は in わたしは read?', ['ha', 'wo', 'wa'], 2, 'As a particle, は is read “wa”.'),
  lessonQuiz('intro-doc-3', '“Tanaka is a student.”', ['たなかさんは せんせいです', 'たなかさんを がくせいです', 'たなかさんは がくせいです'], 2, 'がくせい means student, and the topic takes は.'),
]);

appendLessonContent('numbers-one-to-ten', [
  lessonItem({ id: 'zero-rei-doc', contentType: 'vocabulary', japaneseText: 'ゼロ / れい', reading: 'ゼロ / れい', romaji: 'zero / rei', englishMeaning: 'zero', exampleSentence: 'れいです。', exampleReading: 'れいです。', exampleTranslation: 'It is zero.', orderIndex: 12 }),
  lessonItem({ id: 'shi-doc', contentType: 'vocabulary', japaneseText: 'し', reading: 'し', romaji: 'shi', englishMeaning: 'four (alternate reading)', exampleSentence: 'よん / し', exampleReading: 'よん / し', exampleTranslation: 'four', orderIndex: 13 }),
  lessonItem({ id: 'shichi-doc', contentType: 'vocabulary', japaneseText: 'しち', reading: 'しち', romaji: 'shichi', englishMeaning: 'seven (alternate reading)', exampleSentence: 'なな / しち', exampleReading: 'なな / しち', exampleTranslation: 'seven', orderIndex: 14 }),
  lessonItem({ id: 'ku-doc', contentType: 'vocabulary', japaneseText: 'く', reading: 'く', romaji: 'ku', englishMeaning: 'nine (alternate reading)', exampleSentence: 'きゅう / く', exampleReading: 'きゅう / く', exampleTranslation: 'nine', orderIndex: 15 }),
  lessonItem({ id: 'juuichi-doc', contentType: 'vocabulary', japaneseText: 'じゅういち', reading: 'じゅういち', romaji: 'juuichi', englishMeaning: 'eleven (11)', exampleSentence: 'じゅういち', exampleReading: 'じゅういち', exampleTranslation: 'eleven', orderIndex: 16 }),
  lessonItem({ id: 'juuni-doc', contentType: 'vocabulary', japaneseText: 'じゅうに', reading: 'じゅうに', romaji: 'juuni', englishMeaning: 'twelve (12)', exampleSentence: 'じゅうに', exampleReading: 'じゅうに', exampleTranslation: 'twelve', orderIndex: 17 }),
]);

n5Lessons.push({
  slug: 'telling-time', title: 'Telling the time', description: 'Ask what time it is and say the hour or half past.', level: 'N5', category: 'numbers', orderIndex: 5, estimatedMinutes: 8,
  learningObjectives: ['Ask the time with いま なんじですか.', 'Use the special readings よじ, しちじ, and くじ.', 'Say half past and distinguish a.m. and p.m.'],
  content: [
    lessonItem({ id: 'nanji-grammar', contentType: 'grammar', japaneseText: 'いま なんじですか', reading: 'いま なんじですか', romaji: 'Ima nanji desu ka', englishMeaning: 'Ask what time it is now.', exampleSentence: 'いま なんじですか。', exampleReading: 'いま なんじですか。', exampleTranslation: 'What time is it now?', orderIndex: 1 }),
    lessonItem({ id: 'ji-suffix', contentType: 'grammar', japaneseText: '〜時', reading: '〜じ', romaji: '-ji', englishMeaning: '… o’clock', exampleSentence: 'いま くじです。', exampleReading: 'いま くじです。', exampleTranslation: 'It’s nine o’clock now.', orderIndex: 2 }),
    lessonItem({ id: 'han-suffix', contentType: 'grammar', japaneseText: '〜半', reading: '〜はん', romaji: '-han', englishMeaning: 'half past', exampleSentence: 'さんじはん', exampleReading: 'さんじはん', exampleTranslation: '3:30', orderIndex: 3 }),
    lessonItem({ id: 'gozen', contentType: 'vocabulary', japaneseText: '午前', reading: 'ごぜん', romaji: 'gozen', englishMeaning: 'a.m.', exampleSentence: 'ごぜん にじ', exampleReading: 'ごぜん にじ', exampleTranslation: '2 a.m.', orderIndex: 4 }),
    lessonItem({ id: 'gogo', contentType: 'vocabulary', japaneseText: '午後', reading: 'ごご', romaji: 'gogo', englishMeaning: 'p.m.', exampleSentence: 'ごご にじ', exampleReading: 'ごご にじ', exampleTranslation: '2 p.m.', orderIndex: 5 }),
    lessonItem({ id: 'four-oclock', contentType: 'vocabulary', japaneseText: '4 時', reading: 'よじ', romaji: 'yoji', englishMeaning: 'four o’clock', exampleSentence: '4 時です。', exampleReading: 'よじです。', exampleTranslation: 'It is four o’clock.', orderIndex: 6 }),
    lessonItem({ id: 'seven-oclock', contentType: 'vocabulary', japaneseText: '7 時', reading: 'しちじ', romaji: 'shichiji', englishMeaning: 'seven o’clock', exampleSentence: '7 時です。', exampleReading: 'しちじです。', exampleTranslation: 'It is seven o’clock.', orderIndex: 7 }),
    lessonItem({ id: 'nine-oclock', contentType: 'vocabulary', japaneseText: '9 時', reading: 'くじ', romaji: 'kuji', englishMeaning: 'nine o’clock', exampleSentence: '9 時です。', exampleReading: 'くじです。', exampleTranslation: 'It is nine o’clock.', orderIndex: 8 }),
    lessonItem({ id: 'three-thirty-example', contentType: 'phrase', japaneseText: 'ごご さんじはんです。', reading: 'ごご さんじはんです。', romaji: 'Gogo sanji-han desu.', englishMeaning: 'It’s 3:30 p.m.', exampleSentence: 'ごご さんじはんです。', exampleReading: 'ごご さんじはんです。', exampleTranslation: 'It’s 3:30 p.m.', orderIndex: 9 }),
  ],
  exercises: [
    lessonQuiz('time-doc-1', 'How is 4 時 read?', ['よんじ', 'よじ', 'しじ'], 1, '4 o’clock uses the special reading よじ.'),
    lessonQuiz('time-doc-2', '9:30', ['きゅうじはん', 'はんくじ', 'くじはん'], 2, '9 o’clock is くじ, and 半 comes after the hour.'),
    lessonQuiz('time-doc-3', 'ごご means', ['a.m.', 'now', 'p.m.'], 2, 'ごぜん is a.m.'),
  ], references: [],
});

n5Lessons.push({
  slug: 'questions-and-negatives', title: 'Questions and negatives', description: 'Ask yes/no and “what/who” questions and answer them.', level: 'N5', category: 'grammar', orderIndex: 6, estimatedMinutes: 10,
  learningObjectives: ['Ask yes/no questions with か.', 'Use じゃありません and ではありません for “is not”.', 'Read 何 as なん before です.'],
  content: [
    lessonItem({ id: 'ka-questions-new', contentType: 'grammar', japaneseText: 'Sentence + か', reading: 'Sentence + か', romaji: 'Sentence + ka', englishMeaning: 'Adding か to the end of a sentence makes it a question.', exampleSentence: 'がくせいですか。', exampleReading: 'がくせいですか。', exampleTranslation: 'Are you a student?', orderIndex: 1 }),
    lessonItem({ id: 'desu-negative-new', contentType: 'grammar', japaneseText: 'じゃありません / ではありません', reading: 'じゃありません / ではありません', romaji: 'ja arimasen / dewa arimasen', englishMeaning: 'is not (spoken / more formal)', exampleSentence: 'せんせいじゃありません。せんせいです。', exampleReading: 'せんせいじゃありません。せんせいです。', exampleTranslation: 'I’m not a student. I’m a teacher.', orderIndex: 2 }),
    lessonItem({ id: 'nan-before-desu', contentType: 'grammar', japaneseText: '何ですか', reading: 'なんですか', romaji: 'nan desu ka', englishMeaning: '何 is usually read なん before です.', exampleSentence: 'なんですか。', exampleReading: 'なんですか。', exampleTranslation: 'What is it?', orderIndex: 3 }),
    lessonItem({ id: 'hai', contentType: 'vocabulary', japaneseText: 'はい', reading: 'はい', romaji: 'hai', englishMeaning: 'yes', exampleSentence: 'はい、がくせいです。', exampleReading: 'はい、がくせいです。', exampleTranslation: 'Yes, I’m a student.', orderIndex: 4 }),
    lessonItem({ id: 'iie', contentType: 'vocabulary', japaneseText: 'いいえ', reading: 'いいえ', romaji: 'iie', englishMeaning: 'no', exampleSentence: 'いいえ、がくせいじゃありません。', exampleReading: 'いいえ、がくせいじゃありません。', exampleTranslation: 'No, I’m not a student.', orderIndex: 5 }),
    lessonItem({ id: 'nani-nan', contentType: 'vocabulary', japaneseText: '何', reading: 'なに / なん', romaji: 'nani / nan', englishMeaning: 'what', exampleSentence: 'なんですか。', exampleReading: 'なんですか。', exampleTranslation: 'What is it?', orderIndex: 6 }),
    lessonItem({ id: 'dare', contentType: 'vocabulary', japaneseText: '誰', reading: 'だれ', romaji: 'dare', englishMeaning: 'who', exampleSentence: 'せんせいは だれですか。', exampleReading: 'せんせいは だれですか。', exampleTranslation: 'Who is the teacher?', orderIndex: 7 }),
    lessonItem({ id: 'hon', contentType: 'vocabulary', japaneseText: '本', reading: 'ほん', romaji: 'hon', englishMeaning: 'book', exampleSentence: 'ほんです。', exampleReading: 'ほんです。', exampleTranslation: 'It is a book.', orderIndex: 8 }),
    lessonItem({ id: 'eigo', contentType: 'vocabulary', japaneseText: '英語', reading: 'えいご', romaji: 'eigo', englishMeaning: 'English (language)', exampleSentence: 'えいごです。', exampleReading: 'えいごです。', exampleTranslation: 'It is English.', orderIndex: 9 }),
    lessonItem({ id: 'nihongo', contentType: 'vocabulary', japaneseText: '日本語', reading: 'にほんご', romaji: 'nihongo', englishMeaning: 'Japanese (language)', exampleSentence: 'にほんごです。', exampleReading: 'にほんごです。', exampleTranslation: 'It is Japanese.', orderIndex: 10 }),
    lessonItem({ id: 'tomodachi', contentType: 'vocabulary', japaneseText: '友達', reading: 'ともだち', romaji: 'tomodachi', englishMeaning: 'friend', exampleSentence: 'ともだちです。', exampleReading: 'ともだちです。', exampleTranslation: 'They are a friend.', orderIndex: 11 }),
  ],
  exercises: [
    lessonQuiz('questions-new-1', 'Make it a question: がくせいです ___', ['を', 'か', 'は'], 1, 'か at the end turns a sentence into a question.'),
    lessonQuiz('questions-new-2', 'The negative of せんせいです', ['せんせいでした', 'せんせいですか', 'せんせいじゃありません'], 2, 'でした is past and ですか is a question.'),
    lessonQuiz('questions-new-3', 'In なんですか, 何 is read', ['なに', 'なん', 'なの'], 1, 'Before です, 何 is usually read なん.'),
  ], references: [],
});

n5Lessons.push({
  slug: 'this-and-that', title: 'This and that', description: 'Point to things and say who owns them.', level: 'N5', category: 'conversation', orderIndex: 7, estimatedMinutes: 10,
  learningObjectives: ['Use これ・それ・あれ・どれ on their own.', 'Use この・その・あの・どの before a noun.', 'Connect nouns with の to show ownership.'],
  content: [
    lessonItem({ id: 'kore-kono-grammar', contentType: 'grammar', japaneseText: 'これ・それ・あれ・どれ / この・その・あの・どの', reading: 'これ・それ・あれ・どれ / この・その・あの・どの', romaji: 'kore / sore / are / dore; kono / sono / ano / dono', englishMeaning: 'The first set stands alone; the second set must be followed by a noun.', exampleSentence: 'この かばん', exampleReading: 'この かばん', exampleTranslation: 'this bag', orderIndex: 1 }),
    lessonItem({ id: 'no-nouns-grammar', contentType: 'grammar', japaneseText: 'Noun 1 の Noun 2', reading: 'Noun 1 の Noun 2', romaji: 'Noun 1 no Noun 2', englishMeaning: 'の joins two nouns, often showing ownership; だれの means “whose”.', exampleSentence: 'わたしの ほん', exampleReading: 'わたしの ほん', exampleTranslation: 'my book', orderIndex: 2 }),
    lessonItem({ id: 'kore-kono-vocab', contentType: 'vocabulary', japaneseText: 'これ / この〜', reading: 'これ / この〜', romaji: 'kore / kono', englishMeaning: 'this (near the speaker)', exampleSentence: 'これは ほんです。', exampleReading: 'これは ほんです。', exampleTranslation: 'This is a book.', orderIndex: 3 }),
    lessonItem({ id: 'sore-sono-vocab', contentType: 'vocabulary', japaneseText: 'それ / その〜', reading: 'それ / その〜', romaji: 'sore / sono', englishMeaning: 'that (near the listener)', exampleSentence: 'それは なんですか。', exampleReading: 'それは なんですか。', exampleTranslation: 'What is that (near you)?', orderIndex: 4 }),
    lessonItem({ id: 'are-ano-vocab', contentType: 'vocabulary', japaneseText: 'あれ / あの〜', reading: 'あれ / あの〜', romaji: 'are / ano', englishMeaning: 'that over there (far from both)', exampleSentence: 'あれは くるまです。', exampleReading: 'あれは くるまです。', exampleTranslation: 'That over there is a car.', orderIndex: 5 }),
    lessonItem({ id: 'dore-dono-vocab', contentType: 'vocabulary', japaneseText: 'どれ / どの〜', reading: 'どれ / どの〜', romaji: 'dore / dono', englishMeaning: 'which', exampleSentence: 'どれですか。', exampleReading: 'どれですか。', exampleTranslation: 'Which one is it?', orderIndex: 6 }),
    lessonItem({ id: 'kaban-vocab', contentType: 'vocabulary', japaneseText: '鞄', reading: 'かばん', romaji: 'kaban', englishMeaning: 'bag', exampleSentence: 'この かばんは わたしのです。', exampleReading: 'この かばんは わたしのです。', exampleTranslation: 'This is my bag.', orderIndex: 7 }),
    lessonItem({ id: 'kasa-vocab', contentType: 'vocabulary', japaneseText: '傘', reading: 'かさ', romaji: 'kasa', englishMeaning: 'umbrella', exampleSentence: 'その かさは たなかさんのです。', exampleReading: 'その かさは たなかさんのです。', exampleTranslation: 'That umbrella is Tanaka’s.', orderIndex: 8 }),
    lessonItem({ id: 'kuruma-vocab', contentType: 'vocabulary', japaneseText: '車', reading: 'くるま', romaji: 'kuruma', englishMeaning: 'car', exampleSentence: 'あの くるまは だれの くるまですか。', exampleReading: 'あの くるまは だれの くるまですか。', exampleTranslation: 'Whose car is that over there?', orderIndex: 9 }),
    lessonItem({ id: 'denwa-vocab', contentType: 'vocabulary', japaneseText: '電話', reading: 'でんわ', romaji: 'denwa', englishMeaning: 'telephone', exampleSentence: 'わたしの でんわ', exampleReading: 'わたしの でんわ', exampleTranslation: 'my phone', orderIndex: 10 }),
    lessonItem({ id: 'demonstrative-example-1', contentType: 'phrase', japaneseText: 'これは わたしの かばんです。', reading: 'これは わたしの かばんです。', romaji: 'Kore wa watashi no kaban desu.', englishMeaning: 'This is my bag.', exampleSentence: 'これは わたしの かばんです。', exampleReading: 'これは わたしの かばんです。', exampleTranslation: 'This is my bag.', orderIndex: 11 }),
    lessonItem({ id: 'demonstrative-example-2', contentType: 'phrase', japaneseText: 'それは なんですか。', reading: 'それは なんですか。', romaji: 'Sore wa nan desu ka.', englishMeaning: 'What is that (near you)?', exampleSentence: 'それは なんですか。', exampleReading: 'それは なんですか。', exampleTranslation: 'What is that (near you)?', orderIndex: 12 }),
    lessonItem({ id: 'demonstrative-example-3', contentType: 'phrase', japaneseText: 'あの くるまは だれの くるまですか。', reading: 'あの くるまは だれの くるまですか。', romaji: 'Ano kuruma wa dare no kuruma desu ka.', englishMeaning: 'Whose car is that over there?', exampleSentence: 'あの くるまは だれの くるまですか。', exampleReading: 'あの くるまは だれの くるまですか。', exampleTranslation: 'Whose car is that over there?', orderIndex: 13 }),
    lessonItem({ id: 'demonstrative-example-4', contentType: 'phrase', japaneseText: 'その かさは たなかさんのです。', reading: 'その かさは たなかさんのです。', romaji: 'Sono kasa wa Tanaka-san no desu.', englishMeaning: 'That umbrella is Tanaka’s.', exampleSentence: 'その かさは たなかさんのです。', exampleReading: 'その かさは たなかさんのです。', exampleTranslation: 'That umbrella is Tanaka’s.', orderIndex: 14 }),
  ],
  exercises: [
    lessonQuiz('this-that-1', '___ ほんは わたしのです。', ['これ', 'ここ', 'この'], 2, 'A noun follows, so この is needed.'),
    lessonQuiz('this-that-2', 'An object far from both speaker and listener', ['それ', 'あれ', 'これ'], 1, 'あれ points to things away from both people.'),
    lessonQuiz('this-that-3', '“My phone”', ['でんわの わたし', 'わたしは でんわ', 'わたしの でんわ'], 2, 'The owner comes first, then の, then the thing.'),
  ], references: [],
});

n5Lessons.push({
  slug: 'where-things-are', title: 'Where things are', description: 'Ask where places are and say where things and people are.', level: 'N5', category: 'conversation', orderIndex: 8, estimatedMinutes: 10,
  learningObjectives: ['Ask where something is with どこですか.', 'Use あります for objects and plants and います for people and animals.', 'Describe positions with の.'],
  content: [
    lessonItem({ id: 'where-grammar', contentType: 'grammar', japaneseText: 'N は どこですか', reading: 'N は どこですか', romaji: 'N wa doko desu ka', englishMeaning: 'Ask where something is.', exampleSentence: 'トイレは どこですか。', exampleReading: 'トイレは どこですか。', exampleTranslation: 'Where is the toilet?', orderIndex: 1 }),
    lessonItem({ id: 'existence-grammar', contentType: 'grammar', japaneseText: 'Place に Thing が あります / Person が います', reading: 'Place に Thing が あります / Person が います', romaji: 'Place ni Thing ga arimasu / Person ga imasu', englishMeaning: 'Use あります for objects and plants, and います for people and animals.', exampleSentence: 'つくえの うえに ほんが あります。', exampleReading: 'つくえの うえに ほんが あります。', exampleTranslation: 'There is a book on the desk.', orderIndex: 2 }),
    lessonItem({ id: 'positions-grammar', contentType: 'grammar', japaneseText: 'Noun の うえ / した / なか', reading: 'Noun の うえ / した / なか', romaji: 'Noun no ue / shita / naka', englishMeaning: 'Use の with position words.', exampleSentence: 'つくえの うえ', exampleReading: 'つくえの うえ', exampleTranslation: 'on the desk', orderIndex: 3 }),
    lessonItem({ id: 'koko-soko-asoko', contentType: 'vocabulary', japaneseText: 'ここ / そこ / あそこ', reading: 'ここ / そこ / あそこ', romaji: 'koko / soko / asoko', englishMeaning: 'here / there / over there', exampleSentence: 'えきは あそこです。', exampleReading: 'えきは あそこです。', exampleTranslation: 'The station is over there.', orderIndex: 4 }),
    lessonItem({ id: 'doko', contentType: 'vocabulary', japaneseText: 'どこ', reading: 'どこ', romaji: 'doko', englishMeaning: 'where', exampleSentence: 'トイレは どこですか。', exampleReading: 'トイレは どこですか。', exampleTranslation: 'Where is the toilet?', orderIndex: 5 }),
    lessonItem({ id: 'eki', contentType: 'vocabulary', japaneseText: '駅', reading: 'えき', romaji: 'eki', englishMeaning: 'station', exampleSentence: 'えきは あそこです。', exampleReading: 'えきは あそこです。', exampleTranslation: 'The station is over there.', orderIndex: 6 }),
    lessonItem({ id: 'gakkou', contentType: 'vocabulary', japaneseText: '学校', reading: 'がっこう', romaji: 'gakkou', englishMeaning: 'school', exampleSentence: 'がっこうは どこですか。', exampleReading: 'がっこうは どこですか。', exampleTranslation: 'Where is the school?', orderIndex: 7 }),
    lessonItem({ id: 'toshokan', contentType: 'vocabulary', japaneseText: '図書館', reading: 'としょかん', romaji: 'toshokan', englishMeaning: 'library', exampleSentence: 'としょかんは あそこです。', exampleReading: 'としょかんは あそこです。', exampleTranslation: 'The library is over there.', orderIndex: 8 }),
    lessonItem({ id: 'toire', contentType: 'vocabulary', japaneseText: 'トイレ', reading: 'トイレ', romaji: 'toire', englishMeaning: 'toilet', exampleSentence: 'トイレは どこですか。', exampleReading: 'トイレは どこですか。', exampleTranslation: 'Where is the toilet?', orderIndex: 9 }),
    lessonItem({ id: 'tsukue', contentType: 'vocabulary', japaneseText: '机', reading: 'つくえ', romaji: 'tsukue', englishMeaning: 'desk', exampleSentence: 'つくえの うえに ほんが あります。', exampleReading: 'つくえの うえに ほんが あります。', exampleTranslation: 'There is a book on the desk.', orderIndex: 10 }),
    lessonItem({ id: 'isu', contentType: 'vocabulary', japaneseText: '椅子', reading: 'いす', romaji: 'isu', englishMeaning: 'chair', exampleSentence: 'いすの したに ねこが います。', exampleReading: 'いすの したに ねこが います。', exampleTranslation: 'There is a cat under the chair.', orderIndex: 11 }),
    lessonItem({ id: 'ue-shita-naka', contentType: 'vocabulary', japaneseText: '上 / 下 / 中', reading: 'うえ / した / なか', romaji: 'ue / shita / naka', englishMeaning: 'on, above / under / inside', exampleSentence: 'つくえの うえ', exampleReading: 'つくえの うえ', exampleTranslation: 'on the desk', orderIndex: 12 }),
    lessonItem({ id: 'neko-inu', contentType: 'vocabulary', japaneseText: '猫 / 犬', reading: 'ねこ / いぬ', romaji: 'neko / inu', englishMeaning: 'cat / dog', exampleSentence: 'いすの したに ねこが います。', exampleReading: 'いすの したに ねこが います。', exampleTranslation: 'There is a cat under the chair.', orderIndex: 13 }),
    lessonItem({ id: 'where-example-1', contentType: 'phrase', japaneseText: 'トイレは どこですか。', reading: 'トイレは どこですか。', romaji: 'Toire wa doko desu ka.', englishMeaning: 'Where is the toilet?', exampleSentence: 'トイレは どこですか。', exampleReading: 'トイレは どこですか。', exampleTranslation: 'Where is the toilet?', orderIndex: 14 }),
    lessonItem({ id: 'where-example-2', contentType: 'phrase', japaneseText: 'えきは あそこです。', reading: 'えきは あそこです。', romaji: 'Eki wa asoko desu.', englishMeaning: 'The station is over there.', exampleSentence: 'えきは あそこです。', exampleReading: 'えきは あそこです。', exampleTranslation: 'The station is over there.', orderIndex: 15 }),
    lessonItem({ id: 'where-example-3', contentType: 'phrase', japaneseText: 'つくえの うえに ほんが あります。', reading: 'つくえの うえに ほんが あります。', romaji: 'Tsukue no ue ni hon ga arimasu.', englishMeaning: 'There is a book on the desk.', exampleSentence: 'つくえの うえに ほんが あります。', exampleReading: 'つくえの うえに ほんが あります。', exampleTranslation: 'There is a book on the desk.', orderIndex: 16 }),
    lessonItem({ id: 'where-example-4', contentType: 'phrase', japaneseText: 'いすの したに ねこが います。', reading: 'いすの したに ねこが います。', romaji: 'Isu no shita ni neko ga imasu.', englishMeaning: 'There is a cat under the chair.', exampleSentence: 'いすの したに ねこが います。', exampleReading: 'いすの したに ねこが います。', exampleTranslation: 'There is a cat under the chair.', orderIndex: 17 }),
  ],
  exercises: [
    lessonQuiz('where-1', 'ねこが ___', ['あります', 'です', 'います'], 2, 'Animals and people take います.'),
    lessonQuiz('where-2', 'ほんが ___', ['います', 'あります', 'です'], 1, 'Objects take あります.'),
    lessonQuiz('where-3', '“Where is the station?”', ['えきは だれですか', 'えきは なんですか', 'えきは どこですか'], 2, 'どこ asks about place; だれ is who and なん is what.'),
  ], references: [],
});

n5Lessons.push({
  slug: 'masu-verbs-and-particles', title: 'ます verbs and particles', description: 'Say what you do, where you go, and where you do things.', level: 'N5', category: 'grammar', orderIndex: 9, estimatedMinutes: 12,
  learningObjectives: ['Use ます for habits and future actions.', 'Mark an object with を.', 'Use へ or に for direction and で for an action place.'],
  content: [
    lessonItem({ id: 'masu-particles-grammar', contentType: 'grammar', japaneseText: 'ます form · を · へ / に · で', reading: 'ます form · を · へ / に · で', romaji: 'masu form; o; e / ni; de', englishMeaning: 'ます is polite and covers habits and future; を marks an object; へ or に marks direction; で marks where an action happens.', exampleSentence: 'まいにち にほんごを べんきょうします。', exampleReading: 'まいにち にほんごを べんきょうします。', exampleTranslation: 'I study Japanese every day.', orderIndex: 1 }),
    lessonItem({ id: 'tabemasu', contentType: 'vocabulary', japaneseText: '食べます', reading: 'たべます', romaji: 'tabemasu', englishMeaning: 'eat', exampleSentence: 'ごはんを たべます。', exampleReading: 'ごはんを たべます。', exampleTranslation: 'I eat a meal.', orderIndex: 2 }),
    lessonItem({ id: 'nomimasu', contentType: 'vocabulary', japaneseText: '飲みます', reading: 'のみます', romaji: 'nomimasu', englishMeaning: 'drink', exampleSentence: 'みずを のみます。', exampleReading: 'みずを のみます。', exampleTranslation: 'I drink water.', orderIndex: 3 }),
    lessonItem({ id: 'mimasu', contentType: 'vocabulary', japaneseText: '見ます', reading: 'みます', romaji: 'mimasu', englishMeaning: 'see, watch', exampleSentence: 'テレビを みます。', exampleReading: 'テレビを みます。', exampleTranslation: 'I watch TV.', orderIndex: 4 }),
    lessonItem({ id: 'yomimasu', contentType: 'vocabulary', japaneseText: '読みます', reading: 'よみます', romaji: 'yomimasu', englishMeaning: 'read', exampleSentence: 'ほんを よみます。', exampleReading: 'ほんを よみます。', exampleTranslation: 'I read a book.', orderIndex: 5 }),
    lessonItem({ id: 'ikimasu', contentType: 'vocabulary', japaneseText: '行きます', reading: 'いきます', romaji: 'ikimasu', englishMeaning: 'go', exampleSentence: 'あした がっこうへ いきます。', exampleReading: 'あした がっこうへ いきます。', exampleTranslation: 'I will go to school tomorrow.', orderIndex: 6 }),
    lessonItem({ id: 'kimasu', contentType: 'vocabulary', japaneseText: '来ます', reading: 'きます', romaji: 'kimasu', englishMeaning: 'come', exampleSentence: 'ともだちが きます。', exampleReading: 'ともだちが きます。', exampleTranslation: 'A friend is coming.', orderIndex: 7 }),
    lessonItem({ id: 'kaerimasu', contentType: 'vocabulary', japaneseText: '帰ります', reading: 'かえります', romaji: 'kaerimasu', englishMeaning: 'return home', exampleSentence: 'うちへ かえります。', exampleReading: 'うちへ かえります。', exampleTranslation: 'I return home.', orderIndex: 8 }),
    lessonItem({ id: 'benkyoushimasu', contentType: 'vocabulary', japaneseText: '勉強します', reading: 'べんきょうします', romaji: 'benkyou shimasu', englishMeaning: 'study', exampleSentence: 'まいにち にほんごを べんきょうします。', exampleReading: 'まいにち にほんごを べんきょうします。', exampleTranslation: 'I study Japanese every day.', orderIndex: 9 }),
    lessonItem({ id: 'gohan', contentType: 'vocabulary', japaneseText: 'ごはん', reading: 'ごはん', romaji: 'gohan', englishMeaning: 'meal, cooked rice', exampleSentence: 'ごはんを たべます。', exampleReading: 'ごはんを たべます。', exampleTranslation: 'I eat a meal.', orderIndex: 10 }),
    lessonItem({ id: 'mizu', contentType: 'vocabulary', japaneseText: '水', reading: 'みず', romaji: 'mizu', englishMeaning: 'water', exampleSentence: 'みずを のみます。', exampleReading: 'みずを のみます。', exampleTranslation: 'I drink water.', orderIndex: 11 }),
    lessonItem({ id: 'mainichi', contentType: 'vocabulary', japaneseText: '毎日', reading: 'まいにち', romaji: 'mainichi', englishMeaning: 'every day', exampleSentence: 'まいにち べんきょうします。', exampleReading: 'まいにち べんきょうします。', exampleTranslation: 'I study every day.', orderIndex: 12 }),
    lessonItem({ id: 'ashita', contentType: 'vocabulary', japaneseText: '明日', reading: 'あした', romaji: 'ashita', englishMeaning: 'tomorrow', exampleSentence: 'あした がっこうへ いきます。', exampleReading: 'あした がっこうへ いきます。', exampleTranslation: 'I will go to school tomorrow.', orderIndex: 13 }),
    lessonItem({ id: 'masu-particle-example-1', contentType: 'phrase', japaneseText: 'まいにち にほんごを べんきょうします。', reading: 'まいにち にほんごを べんきょうします。', romaji: 'Mainichi nihongo o benkyou shimasu.', englishMeaning: 'I study Japanese every day.', exampleSentence: 'まいにち にほんごを べんきょうします。', exampleReading: 'まいにち にほんごを べんきょうします。', exampleTranslation: 'I study Japanese every day.', orderIndex: 14 }),
    lessonItem({ id: 'masu-particle-example-2', contentType: 'phrase', japaneseText: 'あした がっこうへ いきます。', reading: 'あした がっこうへ いきます。', romaji: 'Ashita gakkou e ikimasu.', englishMeaning: 'I will go to school tomorrow.', exampleSentence: 'あした がっこうへ いきます。', exampleReading: 'あした がっこうへ いきます。', exampleTranslation: 'I will go to school tomorrow.', orderIndex: 15 }),
    lessonItem({ id: 'masu-particle-example-3', contentType: 'phrase', japaneseText: 'としょかんで ほんを よみます。', reading: 'としょかんで ほんを よみます。', romaji: 'Toshokan de hon o yomimasu.', englishMeaning: 'I read books at the library.', exampleSentence: 'としょかんで ほんを よみます。', exampleReading: 'としょかんで ほんを よみます。', exampleTranslation: 'I read books at the library.', orderIndex: 16 }),
    lessonItem({ id: 'masu-particle-example-4', contentType: 'phrase', japaneseText: 'みずを のみます。', reading: 'みずを のみます。', romaji: 'Mizu o nomimasu.', englishMeaning: 'I drink water.', exampleSentence: 'みずを のみます。', exampleReading: 'みずを のみます。', exampleTranslation: 'I drink water.', orderIndex: 17 }),
  ],
  exercises: [
    lessonQuiz('masu-particles-1', 'ごはん ___ たべます', ['で', 'へ', 'を'], 2, 'を marks what you eat.'),
    lessonQuiz('masu-particles-2', 'としょかん ___ べんきょうします', ['を', 'へ', 'で'], 2, 'で marks where the action takes place.'),
    lessonQuiz('masu-particles-3', 'How is the particle へ pronounced?', ['he', 'o', 'e'], 2, 'As a particle, へ is read “e”.'),
  ], references: [],
});

n5Lessons.push({
  slug: 'past-and-negative-verbs', title: 'Past and negative verbs', description: 'Talk about what you did and didn’t do.', level: 'N5', category: 'grammar', orderIndex: 10, estimatedMinutes: 10,
  learningObjectives: ['Form polite negative, past, and past-negative verbs.', 'Use なにも with a negative verb.'],
  content: [
    lessonItem({ id: 'verb-tense-grammar', contentType: 'grammar', japaneseText: 'ます → ません / ました / ませんでした', reading: 'ます → ません / ました / ませんでした', romaji: 'masu → masen / mashita / masen deshita', englishMeaning: 'Replace ます to form the negative, past, and past negative.', exampleSentence: 'きのう テレビを みました。', exampleReading: 'きのう テレビを みました。', exampleTranslation: 'I watched TV yesterday.', orderIndex: 1 }),
    lessonItem({ id: 'nanimo-negative-grammar', contentType: 'grammar', japaneseText: 'なにも + negative verb', reading: 'なにも + negative verb', romaji: 'nanimo + negative verb', englishMeaning: 'なにも is used with a negative verb.', exampleSentence: 'なにも たべません。', exampleReading: 'なにも たべません。', exampleTranslation: 'I don’t eat anything.', orderIndex: 2 }),
    lessonItem({ id: 'kinou', contentType: 'vocabulary', japaneseText: '昨日', reading: 'きのう', romaji: 'kinou', englishMeaning: 'yesterday', exampleSentence: 'きのう テレビを みました。', exampleReading: 'きのう テレビを みました。', exampleTranslation: 'I watched TV yesterday.', orderIndex: 3 }),
    lessonItem({ id: 'kesa', contentType: 'vocabulary', japaneseText: '今朝', reading: 'けさ', romaji: 'kesa', englishMeaning: 'this morning', exampleSentence: 'けさ なにも たべませんでした。', exampleReading: 'けさ なにも たべませんでした。', exampleTranslation: 'I didn’t eat anything this morning.', orderIndex: 4 }),
    lessonItem({ id: 'konban', contentType: 'vocabulary', japaneseText: '今晩', reading: 'こんばん', romaji: 'konban', englishMeaning: 'tonight', exampleSentence: 'こんばん はやく ねます。', exampleReading: 'こんばん はやく ねます。', exampleTranslation: 'I’ll go to bed early tonight.', orderIndex: 5 }),
    lessonItem({ id: 'okimasu', contentType: 'vocabulary', japaneseText: '起きます', reading: 'おきます', romaji: 'okimasu', englishMeaning: 'get up', exampleSentence: 'はやく おきます。', exampleReading: 'はやく おきます。', exampleTranslation: 'I get up early.', orderIndex: 6 }),
    lessonItem({ id: 'nemasu', contentType: 'vocabulary', japaneseText: '寝ます', reading: 'ねます', romaji: 'nemasu', englishMeaning: 'sleep, go to bed', exampleSentence: 'こんばん はやく ねます。', exampleReading: 'こんばん はやく ねます。', exampleTranslation: 'I’ll go to bed early tonight.', orderIndex: 7 }),
    lessonItem({ id: 'kaimasu', contentType: 'vocabulary', japaneseText: '買います', reading: 'かいます', romaji: 'kaimasu', englishMeaning: 'buy', exampleSentence: 'なにも かいませんでした。', exampleReading: 'なにも かいませんでした。', exampleTranslation: 'I didn’t buy anything.', orderIndex: 8 }),
    lessonItem({ id: 'hayaku', contentType: 'vocabulary', japaneseText: '早く', reading: 'はやく', romaji: 'hayaku', englishMeaning: 'early', exampleSentence: 'こんばん はやく ねます。', exampleReading: 'こんばん はやく ねます。', exampleTranslation: 'I’ll go to bed early tonight.', orderIndex: 9 }),
    lessonItem({ id: 'nanimo', contentType: 'vocabulary', japaneseText: '何も', reading: 'なにも', romaji: 'nanimo', englishMeaning: 'nothing (with a negative verb)', exampleSentence: 'けさ なにも たべませんでした。', exampleReading: 'けさ なにも たべませんでした。', exampleTranslation: 'I didn’t eat anything this morning.', orderIndex: 10 }),
    lessonItem({ id: 'past-example-1', contentType: 'phrase', japaneseText: 'きのう テレビを みました。', reading: 'きのう テレビを みました。', romaji: 'Kinou terebi o mimashita.', englishMeaning: 'I watched TV yesterday.', exampleSentence: 'きのう テレビを みました。', exampleReading: 'きのう テレビを みました。', exampleTranslation: 'I watched TV yesterday.', orderIndex: 11 }),
    lessonItem({ id: 'past-example-2', contentType: 'phrase', japaneseText: 'けさ なにも たべませんでした。', reading: 'けさ なにも たべませんでした。', romaji: 'Kesa nanimo tabemasen deshita.', englishMeaning: 'I didn’t eat anything this morning.', exampleSentence: 'けさ なにも たべませんでした。', exampleReading: 'けさ なにも たべませんでした。', exampleTranslation: 'I didn’t eat anything this morning.', orderIndex: 12 }),
    lessonItem({ id: 'past-example-3', contentType: 'phrase', japaneseText: 'こんばん はやく ねます。', reading: 'こんばん はやく ねます。', romaji: 'Konban hayaku nemasu.', englishMeaning: 'I’ll go to bed early tonight.', exampleSentence: 'こんばん はやく ねます。', exampleReading: 'こんばん はやく ねます。', exampleTranslation: 'I’ll go to bed early tonight.', orderIndex: 13 }),
  ],
  exercises: [
    lessonQuiz('past-negative-1', 'The past of のみます', ['のみません', 'のみました', 'のみませんでした'], 1, 'ました is the polite past.'),
    lessonQuiz('past-negative-2', '“I didn’t go yesterday.”', ['きのう いきません', 'きのう いきました', 'きのう いきませんでした'], 2, 'A finished past action that didn’t happen takes ませんでした.'),
    lessonQuiz('past-negative-3', 'なにも ___', ['かいました', 'かいます', 'かいませんでした'], 2, 'なにも needs a negative verb.'),
  ], references: [],
});

n5Lessons.push({
  slug: 'adjectives', title: 'い- and な-adjectives', description: 'Describe things and say what they are not.', level: 'N5', category: 'grammar', orderIndex: 11, estimatedMinutes: 12,
  learningObjectives: ['Recognize い- and な-adjectives.', 'Form their negative patterns.', 'Use な before a noun with な-adjectives.'],
  content: [
    lessonItem({ id: 'i-adjective-grammar', contentType: 'grammar', japaneseText: 'い-adjective: final い → くないです', reading: 'い-adjective: final い → くないです', romaji: 'i-adjective: final i → kunai desu', englishMeaning: 'Form the negative by changing the final い to くない. いい is irregular: よくないです.', exampleSentence: 'あの みせは やすくないです。', exampleReading: 'あの みせは やすくないです。', exampleTranslation: 'That shop isn’t cheap.', orderIndex: 1 }),
    lessonItem({ id: 'na-adjective-grammar', contentType: 'grammar', japaneseText: 'な-adjective: じゃありません; before a noun add な', reading: 'な-adjective: じゃありません; before a noun add な', romaji: 'na-adjective: ja arimasen; add na before a noun', englishMeaning: 'な-adjectives use じゃありません and add な before a noun. きれい and ゆうめい end in い but are な-adjectives.', exampleSentence: 'この へやは しずかじゃありません。', exampleReading: 'この へやは しずかじゃありません。', exampleTranslation: 'This room isn’t quiet.', orderIndex: 2 }),
    lessonItem({ id: 'ookii', contentType: 'vocabulary', japaneseText: '大きい', reading: 'おおきい', romaji: 'ookii', englishMeaning: 'big (い)', exampleSentence: 'おおきい いえ', exampleReading: 'おおきい いえ', exampleTranslation: 'a big house', orderIndex: 3 }),
    lessonItem({ id: 'chiisai', contentType: 'vocabulary', japaneseText: '小さい', reading: 'ちいさい', romaji: 'chiisai', englishMeaning: 'small (い)', exampleSentence: 'ちいさい いえ', exampleReading: 'ちいさい いえ', exampleTranslation: 'a small house', orderIndex: 4 }),
    lessonItem({ id: 'takai', contentType: 'vocabulary', japaneseText: '高い', reading: 'たかい', romaji: 'takai', englishMeaning: 'expensive; tall (い)', exampleSentence: 'この かばんは たかいです。', exampleReading: 'この かばんは たかいです。', exampleTranslation: 'This bag is expensive.', orderIndex: 5 }),
    lessonItem({ id: 'yasui', contentType: 'vocabulary', japaneseText: '安い', reading: 'やすい', romaji: 'yasui', englishMeaning: 'cheap (い)', exampleSentence: 'あの みせは やすくないです。', exampleReading: 'あの みせは やすくないです。', exampleTranslation: 'That shop isn’t cheap.', orderIndex: 6 }),
    lessonItem({ id: 'atarashii', contentType: 'vocabulary', japaneseText: '新しい', reading: 'あたらしい', romaji: 'atarashii', englishMeaning: 'new (い)', exampleSentence: 'あたらしい くるま', exampleReading: 'あたらしい くるま', exampleTranslation: 'a new car', orderIndex: 7 }),
    lessonItem({ id: 'furui', contentType: 'vocabulary', japaneseText: '古い', reading: 'ふるい', romaji: 'furui', englishMeaning: 'old (things) (い)', exampleSentence: 'ふるい ほん', exampleReading: 'ふるい ほん', exampleTranslation: 'an old book', orderIndex: 8 }),
    lessonItem({ id: 'ii', contentType: 'vocabulary', japaneseText: 'いい', reading: 'いい', romaji: 'ii', englishMeaning: 'good (い; irregular)', exampleSentence: 'いいです。', exampleReading: 'いいです。', exampleTranslation: 'It is good.', orderIndex: 9 }),
    lessonItem({ id: 'shizuka', contentType: 'vocabulary', japaneseText: '静か', reading: 'しずか', romaji: 'shizuka', englishMeaning: 'quiet (な)', exampleSentence: 'しずかな へや', exampleReading: 'しずかな へや', exampleTranslation: 'a quiet room', orderIndex: 10 }),
    lessonItem({ id: 'kirei', contentType: 'vocabulary', japaneseText: 'きれい', reading: 'きれい', romaji: 'kirei', englishMeaning: 'pretty; clean (な)', exampleSentence: 'きれいな まちですね。', exampleReading: 'きれいな まちですね。', exampleTranslation: 'It’s a pretty town, isn’t it?', orderIndex: 11 }),
    lessonItem({ id: 'genki', contentType: 'vocabulary', japaneseText: '元気', reading: 'げんき', romaji: 'genki', englishMeaning: 'healthy, energetic (な)', exampleSentence: 'げんきです。', exampleReading: 'げんきです。', exampleTranslation: 'I am well.', orderIndex: 12 }),
    lessonItem({ id: 'yuumei', contentType: 'vocabulary', japaneseText: '有名', reading: 'ゆうめい', romaji: 'yuumei', englishMeaning: 'famous (な)', exampleSentence: 'ゆうめいな ひと', exampleReading: 'ゆうめいな ひと', exampleTranslation: 'a famous person', orderIndex: 13 }),
    lessonItem({ id: 'nigiyaka', contentType: 'vocabulary', japaneseText: 'にぎやか', reading: 'にぎやか', romaji: 'nigiyaka', englishMeaning: 'lively (な)', exampleSentence: 'にぎやかな まち', exampleReading: 'にぎやかな まち', exampleTranslation: 'a lively town', orderIndex: 14 }),
    lessonItem({ id: 'adjective-example-1', contentType: 'phrase', japaneseText: 'この かばんは たかいです。', reading: 'この かばんは たかいです。', romaji: 'Kono kaban wa takai desu.', englishMeaning: 'This bag is expensive.', exampleSentence: 'この かばんは たかいです。', exampleReading: 'この かばんは たかいです。', exampleTranslation: 'This bag is expensive.', orderIndex: 15 }),
    lessonItem({ id: 'adjective-example-2', contentType: 'phrase', japaneseText: 'あの みせは やすくないです。', reading: 'あの みせは やすくないです。', romaji: 'Ano mise wa yasukunai desu.', englishMeaning: 'That shop isn’t cheap.', exampleSentence: 'あの みせは やすくないです。', exampleReading: 'あの みせは やすくないです。', exampleTranslation: 'That shop isn’t cheap.', orderIndex: 16 }),
    lessonItem({ id: 'adjective-example-3', contentType: 'phrase', japaneseText: 'この へやは しずかじゃありません。', reading: 'この へやは しずかじゃありません。', romaji: 'Kono heya wa shizuka ja arimasen.', englishMeaning: 'This room isn’t quiet.', exampleSentence: 'この へやは しずかじゃありません。', exampleReading: 'この へやは しずかじゃありません。', exampleTranslation: 'This room isn’t quiet.', orderIndex: 17 }),
    lessonItem({ id: 'adjective-example-4', contentType: 'phrase', japaneseText: 'きれいな まちですね。', reading: 'きれいな まちですね。', romaji: 'Kirei na machi desu ne.', englishMeaning: 'It’s a pretty town, isn’t it?', exampleSentence: 'きれいな まちですね。', exampleReading: 'きれいな まちですね。', exampleTranslation: 'It’s a pretty town, isn’t it?', orderIndex: 18 }),
  ],
  exercises: [
    lessonQuiz('adjective-1', 'The negative of たかいです', ['たかいじゃありません', 'たかくないです', 'たかいないです'], 1, 'い-adjectives change い to くない.'),
    lessonQuiz('adjective-2', '___ へや (a quiet room)', ['しずか', 'しずかな', 'しずかい'], 1, 'な-adjectives take な before a noun.'),
    lessonQuiz('adjective-3', 'きれい is', ['an い-adjective', 'a verb', 'a な-adjective'], 2, 'It ends in い, but the い is part of the word.'),
    lessonQuiz('adjective-4', 'The negative of いいです', ['いくないです', 'いいじゃありません', 'よくないです'], 2, 'いい uses the older form よい for its other forms.'),
  ], references: [],
});

n5Lessons.push({
  slug: 'likes-and-wants', title: 'Likes, dislikes and wants', description: 'Say what you like and what you want to do.', level: 'N5', category: 'conversation', orderIndex: 12, estimatedMinutes: 10,
  learningObjectives: ['Mark the thing you like with が.', 'Use な before a noun with 好き and 嫌い.', 'Form たいです and たくないです.'],
  content: [
    lessonItem({ id: 'suki-grammar', contentType: 'grammar', japaneseText: 'N が 好きです / 嫌いです', reading: 'N が すきです / きらいです', romaji: 'N ga suki desu / kirai desu', englishMeaning: 'The thing you like or dislike takes が. 好き and 嫌い are な-adjectives.', exampleSentence: 'わたしは おんがくが すきです。', exampleReading: 'わたしは おんがくが すきです。', exampleTranslation: 'I like music.', orderIndex: 1 }),
    lessonItem({ id: 'tai-wants-grammar', contentType: 'grammar', japaneseText: 'Verb ます-stem + たいです / たくないです', reading: 'Verb ます-stem + たいです / たくないです', romaji: 'Verb masu-stem + tai desu / takunai desu', englishMeaning: 'Replace ます with たいです to say what you want to do; the negative is たくないです. The object can take を or が.', exampleSentence: 'なにが たべたいですか。', exampleReading: 'なにが たべたいですか。', exampleTranslation: 'What do you want to eat?', orderIndex: 2 }),
    lessonItem({ id: 'suki', contentType: 'vocabulary', japaneseText: '好き', reading: 'すき', romaji: 'suki', englishMeaning: 'liked', exampleSentence: 'ねこが すきです。', exampleReading: 'ねこが すきです。', exampleTranslation: 'I like cats.', orderIndex: 3 }),
    lessonItem({ id: 'kirai', contentType: 'vocabulary', japaneseText: '嫌い', reading: 'きらい', romaji: 'kirai', englishMeaning: 'disliked', exampleSentence: 'やさいが きらいです。', exampleReading: 'やさいが きらいです。', exampleTranslation: 'I dislike vegetables.', orderIndex: 4 }),
    lessonItem({ id: 'daisuki', contentType: 'vocabulary', japaneseText: '大好き', reading: 'だいすき', romaji: 'daisuki', englishMeaning: 'really like, love', exampleSentence: 'おんがくが だいすきです。', exampleReading: 'おんがくが だいすきです。', exampleTranslation: 'I really like music.', orderIndex: 5 }),
    lessonItem({ id: 'jouzu', contentType: 'vocabulary', japaneseText: '上手', reading: 'じょうず', romaji: 'jouzu', englishMeaning: 'skilled at', exampleSentence: 'りょうりが じょうずです。', exampleReading: 'りょうりが じょうずです。', exampleTranslation: 'I am skilled at cooking.', orderIndex: 6 }),
    lessonItem({ id: 'heta', contentType: 'vocabulary', japaneseText: '下手', reading: 'へた', romaji: 'heta', englishMeaning: 'bad at', exampleSentence: 'うたが へたです。', exampleReading: 'うたが へたです。', exampleTranslation: 'I am bad at singing.', orderIndex: 7 }),
    lessonItem({ id: 'ongaku', contentType: 'vocabulary', japaneseText: '音楽', reading: 'おんがく', romaji: 'ongaku', englishMeaning: 'music', exampleSentence: 'わたしは おんがくが すきです。', exampleReading: 'わたしは おんがくが すきです。', exampleTranslation: 'I like music.', orderIndex: 8 }),
    lessonItem({ id: 'ryouri', contentType: 'vocabulary', japaneseText: '料理', reading: 'りょうり', romaji: 'ryouri', englishMeaning: 'cooking, cuisine', exampleSentence: 'りょうりが じょうずです。', exampleReading: 'りょうりが じょうずです。', exampleTranslation: 'I am skilled at cooking.', orderIndex: 9 }),
    lessonItem({ id: 'yasai', contentType: 'vocabulary', japaneseText: '野菜', reading: 'やさい', romaji: 'yasai', englishMeaning: 'vegetables', exampleSentence: 'やさいが きらいです。', exampleReading: 'やさいが きらいです。', exampleTranslation: 'I dislike vegetables.', orderIndex: 10 }),
    lessonItem({ id: 'tabemono', contentType: 'vocabulary', japaneseText: '食べ物', reading: 'たべもの', romaji: 'tabemono', englishMeaning: 'food', exampleSentence: 'すきな たべもの', exampleReading: 'すきな たべもの', exampleTranslation: 'favorite food', orderIndex: 11 }),
    lessonItem({ id: 'likes-example-1', contentType: 'phrase', japaneseText: 'わたしは おんがくが すきです。', reading: 'わたしは おんがくが すきです。', romaji: 'Watashi wa ongaku ga suki desu.', englishMeaning: 'I like music.', exampleSentence: 'わたしは おんがくが すきです。', exampleReading: 'わたしは おんがくが すきです。', exampleTranslation: 'I like music.', orderIndex: 12 }),
    lessonItem({ id: 'likes-example-2', contentType: 'phrase', japaneseText: 'やさいが きらいです。', reading: 'やさいが きらいです。', romaji: 'Yasai ga kirai desu.', englishMeaning: 'I dislike vegetables.', exampleSentence: 'やさいが きらいです。', exampleReading: 'やさいが きらいです。', exampleTranslation: 'I dislike vegetables.', orderIndex: 13 }),
    lessonItem({ id: 'likes-example-3', contentType: 'phrase', japaneseText: 'なにが たべたいですか。', reading: 'なにが たべたいですか。', romaji: 'Nani ga tabetai desu ka.', englishMeaning: 'What do you want to eat?', exampleSentence: 'なにが たべたいですか。', exampleReading: 'なにが たべたいですか。', exampleTranslation: 'What do you want to eat?', orderIndex: 14 }),
    lessonItem({ id: 'likes-example-4', contentType: 'phrase', japaneseText: 'きょうは べんきょうしたくないです。', reading: 'きょうは べんきょうしたくないです。', romaji: 'Kyou wa benkyou shitakunai desu.', englishMeaning: 'I don’t want to study today.', exampleSentence: 'きょうは べんきょうしたくないです。', exampleReading: 'きょうは べんきょうしたくないです。', exampleTranslation: 'I don’t want to study today.', orderIndex: 15 }),
  ],
  exercises: [
    lessonQuiz('likes-wants-1', 'ねこ ___ すきです', ['を', 'が', 'で'], 1, 'The thing you like is marked with が.'),
    lessonQuiz('likes-wants-2', '“I want to drink water.”', ['みずが のみたいです', 'みずが のみますたい', 'みずを のみたいます'], 0, 'たい attaches to the verb stem (のみ), not to ます.'),
    lessonQuiz('likes-wants-3', 'In すきな たべもの, すき is', ['an い-adjective', 'a verb', 'a な-adjective'], 2, 'It takes な before a noun.'),
  ], references: [],
});
