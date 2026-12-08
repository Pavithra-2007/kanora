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
