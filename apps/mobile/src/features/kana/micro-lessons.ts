import type { KanaScript } from './kana-data';

export type MicroLessonCharacter = {
  character: string;
  romaji: string;
  pronunciationHint: string;
  example: { text: string; romaji: string; meaning: string };
};

export type MicroLessonUnit = {
  id: string;
  script: KanaScript;
  order: number;
  title: string;
  characters: MicroLessonCharacter[];
};

export type MicroQuizQuestionType =
  | 'character'
  | 'listening'
  | 'romaji-match'
  | 'word-meaning'
  | 'word-reading';

export type MicroQuizQuestion = {
  id: string;
  type: MicroQuizQuestionType;
  prompt: string;
  promptText: string;
  choices: string[];
  answer: string;
  explanation: string;
};

type CharacterRow = [string, string, string, string, string, string];

const unitDefinitions: { id: string; title: string; rows: CharacterRow[] }[] = [
  {
    id: 'vowels', title: 'The vowel sounds', rows: [
      ['あ', 'a', 'a, as in “father”', 'あさ', 'asa', 'morning'],
      ['い', 'i', 'ee, as in “see”', 'いえ', 'ie', 'house'],
      ['う', 'u', 'oo, said with relaxed lips', 'うみ', 'umi', 'sea'],
      ['え', 'e', 'e, as in “met”', 'えき', 'eki', 'station'],
      ['お', 'o', 'o, as in “open”', 'おかし', 'okashi', 'snack'],
    ],
  },
  {
    id: 'k-row', title: 'The K sounds', rows: [
      ['か', 'ka', 'k + a', 'かさ', 'kasa', 'umbrella'],
      ['き', 'ki', 'k + ee', 'きく', 'kiku', 'chrysanthemum'],
      ['く', 'ku', 'k + oo', 'くま', 'kuma', 'bear'],
      ['け', 'ke', 'k + e as in “met”', 'けむり', 'kemuri', 'smoke'],
      ['こ', 'ko', 'k + o as in “open”', 'こえ', 'koe', 'voice'],
    ],
  },
  {
    id: 's-row', title: 'The S sounds', rows: [
      ['さ', 'sa', 's + a', 'さる', 'saru', 'monkey'],
      ['し', 'shi', 'she, as in “ship”', 'しお', 'shio', 'salt'],
      ['す', 'su', 's + oo, with a light final u', 'すし', 'sushi', 'sushi'],
      ['せ', 'se', 's + e as in “met”', 'せかい', 'sekai', 'world'],
      ['そ', 'so', 's + o as in “open”', 'そら', 'sora', 'sky'],
    ],
  },
  {
    id: 't-row', title: 'The T sounds', rows: [
      ['た', 'ta', 't + a', 'たこ', 'tako', 'octopus'],
      ['ち', 'chi', 'chee, as in “cheese”', 'ちず', 'chizu', 'map'],
      ['つ', 'tsu', 'ts + oo, said as one beat', 'つき', 'tsuki', 'moon'],
      ['て', 'te', 't + e as in “met”', 'て', 'te', 'hand'],
      ['と', 'to', 't + o as in “open”', 'とり', 'tori', 'bird'],
    ],
  },
  {
    id: 'n-row', title: 'The N sounds', rows: [
      ['な', 'na', 'n + a', 'なつ', 'natsu', 'summer'],
      ['に', 'ni', 'n + ee', 'にく', 'niku', 'meat'],
      ['ぬ', 'nu', 'n + oo', 'ぬの', 'nuno', 'cloth'],
      ['ね', 'ne', 'n + e as in “met”', 'ねこ', 'neko', 'cat'],
      ['の', 'no', 'n + o as in “open”', 'のり', 'nori', 'seaweed'],
    ],
  },
  {
    id: 'h-row', title: 'The H sounds', rows: [
      ['は', 'ha', 'h + a', 'はな', 'hana', 'flower'],
      ['ひ', 'hi', 'hee, with a light h', 'ひと', 'hito', 'person'],
      ['ふ', 'fu', 'a soft breath between f and h', 'ふね', 'fune', 'boat'],
      ['へ', 'he', 'h + e as in “met”', 'へや', 'heya', 'room'],
      ['ほ', 'ho', 'h + o as in “open”', 'ほし', 'hoshi', 'star'],
    ],
  },
  {
    id: 'm-row', title: 'The M sounds', rows: [
      ['ま', 'ma', 'm + a', 'まち', 'machi', 'town'],
      ['み', 'mi', 'm + ee', 'みず', 'mizu', 'water'],
      ['む', 'mu', 'm + oo', 'むし', 'mushi', 'insect'],
      ['め', 'me', 'm + e as in “met”', 'め', 'me', 'eye'],
      ['も', 'mo', 'm + o as in “open”', 'もり', 'mori', 'forest'],
    ],
  },
  {
    id: 'y-row', title: 'The Y sounds', rows: [
      ['や', 'ya', 'ya, as in “yard”', 'やま', 'yama', 'mountain'],
      ['ゆ', 'yu', 'you, said as one beat', 'ゆき', 'yuki', 'snow'],
      ['よ', 'yo', 'yo, as in “yoga”', 'よる', 'yoru', 'night'],
    ],
  },
  {
    id: 'r-row', title: 'The R sounds', rows: [
      ['ら', 'ra', 'a light tap between r and l', 'らいねん', 'rainen', 'next year'],
      ['り', 'ri', 'light r + ee', 'りんご', 'ringo', 'apple'],
      ['る', 'ru', 'light r + oo', 'るす', 'rusu', 'away from home'],
      ['れ', 're', 'light r + e as in “met”', 'れい', 'rei', 'example'],
      ['ろ', 'ro', 'light r + o as in “open”', 'ろく', 'roku', 'six'],
    ],
  },
  {
    id: 'w-and-n', title: 'The W sounds and ん', rows: [
      ['わ', 'wa', 'wa, as in “water”', 'わたし', 'watashi', 'I; me'],
      ['を', 'o (particle)', 'usually “o” in a sentence', 'りんごをたべます', 'ringo o tabemasu', 'eat an apple'],
      ['ん', 'n', 'a nasal sound; its sound changes slightly by context', 'ほん', 'hon', 'book'],
    ],
  },
];

function convertKana(value: string, script: KanaScript) {
  return script === 'katakana'
    ? value.replace(/[\u3041-\u3096]/g, (character) => String.fromCodePoint(character.codePointAt(0)! + 0x60))
    : value;
}

function createScriptLessons(script: KanaScript): MicroLessonUnit[] {
  return unitDefinitions.map((unit, index) => ({
    id: unit.id,
    script,
    order: index + 1,
    title: unit.title,
    characters: unit.rows.map(([character, romaji, pronunciationHint, text, exampleRomaji, meaning]) => ({
      character: convertKana(character, script),
      romaji,
      pronunciationHint,
      example: { text: convertKana(text, script), romaji: exampleRomaji, meaning },
    })),
  }));
}

export const hiraganaMicroLessons = createScriptLessons('hiragana');
export const katakanaMicroLessons = createScriptLessons('katakana');

function lessonsFor(script: KanaScript) {
  return script === 'hiragana' ? hiraganaMicroLessons : katakanaMicroLessons;
}

export function getMicroLesson(script: KanaScript, unitId: string): MicroLessonUnit | undefined {
  return lessonsFor(script).find((unit) => unit.id === unitId);
}

function fourChoices(answer: string, distractors: string[], seed: number, backup: string[]): string[] {
  const unique = [...new Set(distractors.filter((choice) => choice !== answer))];
  for (const option of backup) {
    if (unique.length >= 3) break;
    if (option !== answer && !unique.includes(option)) unique.push(option);
  }
  const options = unique.slice(0, 3);
  const answerIndex = seed % 4;
  options.splice(answerIndex, 0, answer);
  return options;
}

export function createMicroLessonQuiz(unit: MicroLessonUnit, attempt = 0): MicroQuizQuestion[] {
  const characters = unit.characters;
  const allScriptCharacters = lessonsFor(unit.script).flatMap((lesson) => lesson.characters);
  const characterAt = (step: number) => characters[(attempt + step) % characters.length];
  const questions: MicroQuizQuestion[] = [];

  for (let index = 0; index < 5; index += 1) {
    const target = characterAt(index);
    const distractors = characters.filter((item) => item !== target);
    const seed = attempt + index;
    const otherKana = allScriptCharacters.filter((item) => item !== target);

    if (index === 0) {
      questions.push({
        id: `${unit.id}-character-${attempt}`,
        type: 'character',
        prompt: 'Which sound does this character make?',
        promptText: target.character,
        choices: fourChoices(target.romaji, distractors.map((item) => item.romaji), seed, otherKana.map((item) => item.romaji)),
        answer: target.romaji,
        explanation: `${target.character} is read “${target.romaji}”. ${target.pronunciationHint}.`,
      });
    } else if (index === 1) {
      questions.push({
        id: `${unit.id}-listening-${attempt}`,
        type: 'listening',
        prompt: 'Listen to the sound, then choose the character.',
        promptText: target.character,
        choices: fourChoices(target.character, distractors.map((item) => item.character), seed, otherKana.map((item) => item.character)),
        answer: target.character,
        explanation: `The sound was “${target.romaji}”, written ${target.character}.`,
      });
    } else if (index === 2) {
      questions.push({
        id: `${unit.id}-match-${attempt}`,
        type: 'romaji-match',
        prompt: 'Match this kana to its romaji.',
        promptText: target.character,
        choices: fourChoices(target.romaji, distractors.map((item) => item.romaji), seed, otherKana.map((item) => item.romaji)),
        answer: target.romaji,
        explanation: `${target.character} matches “${target.romaji}”. ${target.pronunciationHint}.`,
      });
    } else if (index === 3) {
      questions.push({
        id: `${unit.id}-meaning-${attempt}`,
        type: 'word-meaning',
        prompt: `What does “${target.example.text}” mean?`,
        promptText: target.example.text,
        choices: fourChoices(target.example.meaning, distractors.map((item) => item.example.meaning), seed, allScriptCharacters.map((item) => item.example.meaning)),
        answer: target.example.meaning,
        explanation: `“${target.example.text}” (${target.example.romaji}) means “${target.example.meaning}”.`,
      });
    } else {
      questions.push({
        id: `${unit.id}-word-reading-${attempt}`,
        type: 'word-reading',
        prompt: `Which reading matches ${target.character} in this example?`,
        promptText: target.example.text,
        choices: fourChoices(target.romaji, distractors.map((item) => item.romaji), seed, otherKana.map((item) => item.romaji)),
        answer: target.romaji,
        explanation: `In “${target.example.text}” (${target.example.romaji}), ${target.character} is read “${target.romaji}”.`,
      });
    }
  }
  return questions;
}
