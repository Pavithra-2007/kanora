export const dailyPhrases = [
  { japanese: 'おはよう', romaji: 'ohayō', meaning: 'Good morning' },
  { japanese: 'こんにちは', romaji: 'konnichiwa', meaning: 'Hello' },
  { japanese: 'ありがとう', romaji: 'arigatō', meaning: 'Thank you' },
  { japanese: 'よろしくおねがいします', romaji: 'yoroshiku onegaishimasu', meaning: 'Nice to meet you' },
  { japanese: 'がんばりましょう', romaji: 'ganbarimashō', meaning: "Let's do our best" },
] as const;

export function getDailyPhraseIndex(date: Date) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  return day % dailyPhrases.length;
}

export const jlptLevels = [
  { level: 'N5', label: 'Beginner' },
  { level: 'N4', label: 'Elementary' },
  { level: 'N3', label: 'Intermediate' },
  { level: 'N2', label: 'Upper-intermediate' },
  { level: 'N1', label: 'Advanced' },
] as const;

export type KanaCharacter = { character: string; romaji: string; note?: string };

const kanaRows: { hiragana: string[]; katakana: string[]; romaji: string[] }[] = [
  { hiragana: ['あ', 'い', 'う', 'え', 'お'], katakana: ['ア', 'イ', 'ウ', 'エ', 'オ'], romaji: ['a', 'i', 'u', 'e', 'o'] },
  { hiragana: ['か', 'き', 'く', 'け', 'こ'], katakana: ['カ', 'キ', 'ク', 'ケ', 'コ'], romaji: ['ka', 'ki', 'ku', 'ke', 'ko'] },
  { hiragana: ['さ', 'し', 'す', 'せ', 'そ'], katakana: ['サ', 'シ', 'ス', 'セ', 'ソ'], romaji: ['sa', 'shi', 'su', 'se', 'so'] },
  { hiragana: ['た', 'ち', 'つ', 'て', 'と'], katakana: ['タ', 'チ', 'ツ', 'テ', 'ト'], romaji: ['ta', 'chi', 'tsu', 'te', 'to'] },
  { hiragana: ['な', 'に', 'ぬ', 'ね', 'の'], katakana: ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'], romaji: ['na', 'ni', 'nu', 'ne', 'no'] },
  { hiragana: ['は', 'ひ', 'ふ', 'へ', 'ほ'], katakana: ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'], romaji: ['ha', 'hi', 'fu', 'he', 'ho'] },
  { hiragana: ['ま', 'み', 'む', 'め', 'も'], katakana: ['マ', 'ミ', 'ム', 'メ', 'モ'], romaji: ['ma', 'mi', 'mu', 'me', 'mo'] },
  { hiragana: ['や', '', 'ゆ', '', 'よ'], katakana: ['ヤ', '', 'ユ', '', 'ヨ'], romaji: ['ya', '', 'yu', '', 'yo'] },
  { hiragana: ['ら', 'り', 'る', 'れ', 'ろ'], katakana: ['ラ', 'リ', 'ル', 'レ', 'ロ'], romaji: ['ra', 'ri', 'ru', 're', 'ro'] },
  { hiragana: ['わ', '', '', '', 'を'], katakana: ['ワ', '', '', '', 'ヲ'], romaji: ['wa', '', '', '', 'o'] },
  { hiragana: ['ん'], katakana: ['ン'], romaji: ['n'] },
];

export function getKanaGridRows(script: 'hiragana' | 'katakana'): (KanaCharacter | null)[][] {
  return kanaRows.map((row) => row[script].map((character, index) => character ? ({
    character,
    romaji: row.romaji[index],
    ...(character === 'を' || character === 'ヲ' ? { note: 'also read as wo' } : {}),
  }) : null));
}

export function getBasicKana(script: 'hiragana' | 'katakana'): KanaCharacter[] {
  return getKanaGridRows(script).flatMap((row) => row.filter((item): item is KanaCharacter => item !== null));
}

export const starterKanji = [
  { character: '一', meaning: 'one' }, { character: '二', meaning: 'two' },
  { character: '三', meaning: 'three' }, { character: '日', meaning: 'sun/day' },
  { character: '月', meaning: 'moon/month' }, { character: '火', meaning: 'fire' },
  { character: '水', meaning: 'water' }, { character: '木', meaning: 'tree' },
  { character: '人', meaning: 'person' }, { character: '山', meaning: 'mountain' },
  { character: '川', meaning: 'river' },
] as const;

export function getKanaQuestion(index: number, script: 'hiragana' | 'katakana') {
  const kana = getBasicKana(script);
  const target = kana[((index % kana.length) + kana.length) % kana.length];
  const distinctDistractors = kana.filter((item) => item.character !== target.character && item.romaji !== target.romaji)
    .filter((item, candidateIndex, candidates) => candidates.findIndex((candidate) => candidate.romaji === item.romaji) === candidateIndex);
  const start = (index * 7) % (distinctDistractors.length - 2);
  const distractors = distinctDistractors.slice(start, start + 3);
  return { target, options: [target, ...distractors].sort((a, b) => a.romaji.localeCompare(b.romaji)) };
}
