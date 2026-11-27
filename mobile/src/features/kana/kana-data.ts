export type KanaScript = 'hiragana' | 'katakana';
export type KanaCell = { character: string; romaji: string };
export type KanaRow = {
  label: string;
  cells: (KanaCell | null)[];
  example: { word: string; romaji: string; meaning: string };
};
export type KanaComboRow = {
  label: string;
  cells: KanaCell[];
  example: { word: string; romaji: string; meaning: string };
};

function row(
  label: string,
  characters: string,
  romaji: string[],
  example: KanaRow['example'],
): KanaRow {
  const cells = Array.from(characters).map((character, index) =>
    character === ' ' ? null : { character, romaji: romaji[index] ?? '' },
  );
  while (cells.length < 5) cells.push(null);
  return { label, cells, example };
}

function comboRow(label: string, characters: string[], readings: string[], example: KanaComboRow['example']): KanaComboRow {
  return { label, cells: characters.map((character, index) => ({ character, romaji: readings[index] })), example };
}

const hiraganaRows: KanaRow[] = [
  row('Vowels', 'あいうえお', ['a', 'i', 'u', 'e', 'o'], { word: 'あさ', romaji: 'asa', meaning: 'morning' }),
  row('K row', 'かきくけこ', ['ka', 'ki', 'ku', 'ke', 'ko'], { word: 'かさ', romaji: 'kasa', meaning: 'umbrella' }),
  row('S row', 'さしすせそ', ['sa', 'shi', 'su', 'se', 'so'], { word: 'すし', romaji: 'sushi', meaning: 'sushi' }),
  row('T row', 'たちつてと', ['ta', 'chi', 'tsu', 'te', 'to'], { word: 'たこ', romaji: 'tako', meaning: 'octopus' }),
  row('N row', 'なにぬねの', ['na', 'ni', 'nu', 'ne', 'no'], { word: 'ねこ', romaji: 'neko', meaning: 'cat' }),
  row('H row', 'はひふへほ', ['ha', 'hi', 'fu', 'he', 'ho'], { word: 'はな', romaji: 'hana', meaning: 'flower' }),
  row('M row', 'まみむめも', ['ma', 'mi', 'mu', 'me', 'mo'], { word: 'みず', romaji: 'mizu', meaning: 'water' }),
  row('Y row', 'や ゆ よ', ['ya', '', 'yu', '', 'yo'], { word: 'やま', romaji: 'yama', meaning: 'mountain' }),
  row('R row', 'らりるれろ', ['ra', 'ri', 'ru', 're', 'ro'], { word: 'りんご', romaji: 'ringo', meaning: 'apple' }),
  row('W row', 'わ   を', ['wa', '', '', '', 'o / wo'], { word: 'わたし', romaji: 'watashi', meaning: 'I; me' }),
  row('Nasal', 'ん', ['n'], { word: 'ほん', romaji: 'hon', meaning: 'book' }),
];

const katakanaRows: KanaRow[] = [
  row('Vowels', 'アイウエオ', ['a', 'i', 'u', 'e', 'o'], { word: 'アイス', romaji: 'aisu', meaning: 'ice cream' }),
  row('K row', 'カキクケコ', ['ka', 'ki', 'ku', 'ke', 'ko'], { word: 'カメラ', romaji: 'kamera', meaning: 'camera' }),
  row('S row', 'サシスセソ', ['sa', 'shi', 'su', 'se', 'so'], { word: 'スープ', romaji: 'suupu', meaning: 'soup' }),
  row('T row', 'タチツテト', ['ta', 'chi', 'tsu', 'te', 'to'], { word: 'トマト', romaji: 'tomato', meaning: 'tomato' }),
  row('N row', 'ナニヌネノ', ['na', 'ni', 'nu', 'ne', 'no'], { word: 'ノート', romaji: 'nooto', meaning: 'notebook' }),
  row('H row', 'ハヒフヘホ', ['ha', 'hi', 'fu', 'he', 'ho'], { word: 'ホテル', romaji: 'hoteru', meaning: 'hotel' }),
  row('M row', 'マミムメモ', ['ma', 'mi', 'mu', 'me', 'mo'], { word: 'ミルク', romaji: 'miruku', meaning: 'milk' }),
  row('Y row', 'ヤ ユ ヨ', ['ya', '', 'yu', '', 'yo'], { word: 'ヨーグルト', romaji: 'yooguruto', meaning: 'yogurt' }),
  row('R row', 'ラリルレロ', ['ra', 'ri', 'ru', 're', 'ro'], { word: 'レモン', romaji: 'remon', meaning: 'lemon' }),
  row('W row', 'ワ   ヲ', ['wa', '', '', '', 'o / wo'], { word: 'ワイン', romaji: 'wain', meaning: 'wine' }),
  row('Nasal', 'ン', ['n'], { word: 'インク', romaji: 'inku', meaning: 'ink' }),
];

const hiraganaVoiced = [
  row('G row', 'がぎぐげご', ['ga', 'gi', 'gu', 'ge', 'go'], { word: 'かぎ', romaji: 'kagi', meaning: 'key' }),
  row('Z row', 'ざじずぜぞ', ['za', 'ji', 'zu', 'ze', 'zo'], { word: 'みず', romaji: 'mizu', meaning: 'water' }),
  row('D row', 'だぢづでど', ['da', 'ji / di', 'zu / du', 'de', 'do'], { word: 'くだもの', romaji: 'kudamono', meaning: 'fruit' }),
  row('B row', 'ばびぶべぼ', ['ba', 'bi', 'bu', 'be', 'bo'], { word: 'かばん', romaji: 'kaban', meaning: 'bag' }),
  row('P row', 'ぱぴぷぺぽ', ['pa', 'pi', 'pu', 'pe', 'po'], { word: 'えんぴつ', romaji: 'enpitsu', meaning: 'pencil' }),
];

const katakanaVoiced = [
  row('G row', 'ガギグゲゴ', ['ga', 'gi', 'gu', 'ge', 'go'], { word: 'カギ', romaji: 'kagi', meaning: 'key' }),
  row('Z row', 'ザジズゼゾ', ['za', 'ji', 'zu', 'ze', 'zo'], { word: 'サイズ', romaji: 'saizu', meaning: 'size' }),
  row('D row', 'ダヂヅデド', ['da', 'ji / di', 'zu / du', 'de', 'do'], { word: 'ドア', romaji: 'doa', meaning: 'door' }),
  row('B row', 'バビブベボ', ['ba', 'bi', 'bu', 'be', 'bo'], { word: 'バス', romaji: 'basu', meaning: 'bus' }),
  row('P row', 'パピプペポ', ['pa', 'pi', 'pu', 'pe', 'po'], { word: 'パン', romaji: 'pan', meaning: 'bread' }),
];

const hiraganaCombos: KanaComboRow[] = [
  comboRow('K sounds', ['きゃ', 'きゅ', 'きょ'], ['kya', 'kyu', 'kyo'], { word: 'きょう', romaji: 'kyou', meaning: 'today' }),
  comboRow('S sounds', ['しゃ', 'しゅ', 'しょ'], ['sha', 'shu', 'sho'], { word: 'しゃしん', romaji: 'shashin', meaning: 'photograph' }),
  comboRow('T sounds', ['ちゃ', 'ちゅ', 'ちょ'], ['cha', 'chu', 'cho'], { word: 'おちゃ', romaji: 'ocha', meaning: 'tea' }),
  comboRow('N sounds', ['にゃ', 'にゅ', 'にょ'], ['nya', 'nyu', 'nyo'], { word: 'にゅうがく', romaji: 'nyuugaku', meaning: 'school admission' }),
  comboRow('H sounds', ['ひゃ', 'ひゅ', 'ひょ'], ['hya', 'hyu', 'hyo'], { word: 'ひゃく', romaji: 'hyaku', meaning: 'one hundred' }),
  comboRow('M sounds', ['みゃ', 'みゅ', 'みょ'], ['mya', 'myu', 'myo'], { word: 'みゃく', romaji: 'myaku', meaning: 'pulse' }),
  comboRow('R sounds', ['りゃ', 'りゅ', 'りょ'], ['rya', 'ryu', 'ryo'], { word: 'りょこう', romaji: 'ryokou', meaning: 'travel' }),
  comboRow('G sounds', ['ぎゃ', 'ぎゅ', 'ぎょ'], ['gya', 'gyu', 'gyo'], { word: 'ぎゅうにゅう', romaji: 'gyuunyuu', meaning: 'milk' }),
  comboRow('J sounds', ['じゃ', 'じゅ', 'じょ'], ['ja', 'ju', 'jo'], { word: 'じゅぎょう', romaji: 'jugyou', meaning: 'class; lesson' }),
  comboRow('B sounds', ['びゃ', 'びゅ', 'びょ'], ['bya', 'byu', 'byo'], { word: 'びょういん', romaji: 'byouin', meaning: 'hospital' }),
  comboRow('P sounds', ['ぴゃ', 'ぴゅ', 'ぴょ'], ['pya', 'pyu', 'pyo'], { word: 'ぴゅあ', romaji: 'pyua', meaning: 'pure' }),
];

const katakanaCombos: KanaComboRow[] = [
  comboRow('K sounds', ['キャ', 'キュ', 'キョ'], ['kya', 'kyu', 'kyo'], { word: 'キョウト', romaji: 'kyouto', meaning: 'Kyoto' }),
  comboRow('S sounds', ['シャ', 'シュ', 'ショ'], ['sha', 'shu', 'sho'], { word: 'シャツ', romaji: 'shatsu', meaning: 'shirt' }),
  comboRow('T sounds', ['チャ', 'チュ', 'チョ'], ['cha', 'chu', 'cho'], { word: 'チョコ', romaji: 'choko', meaning: 'chocolate' }),
  comboRow('N sounds', ['ニャ', 'ニュ', 'ニョ'], ['nya', 'nyu', 'nyo'], { word: 'ニューヨーク', romaji: 'nyuuyooku', meaning: 'New York' }),
  comboRow('H sounds', ['ヒャ', 'ヒュ', 'ヒョ'], ['hya', 'hyu', 'hyo'], { word: 'ヒューマン', romaji: 'hyuuman', meaning: 'human' }),
  comboRow('M sounds', ['ミャ', 'ミュ', 'ミョ'], ['mya', 'myu', 'myo'], { word: 'ミュージック', romaji: 'myuujikku', meaning: 'music' }),
  comboRow('R sounds', ['リャ', 'リュ', 'リョ'], ['rya', 'ryu', 'ryo'], { word: 'リョカン', romaji: 'ryokan', meaning: 'Japanese inn' }),
  comboRow('G sounds', ['ギャ', 'ギュ', 'ギョ'], ['gya', 'gyu', 'gyo'], { word: 'ギュッと', romaji: 'gyutto', meaning: 'tightly; firmly' }),
  comboRow('J sounds', ['ジャ', 'ジュ', 'ジョ'], ['ja', 'ju', 'jo'], { word: 'ジャケット', romaji: 'jaketto', meaning: 'jacket' }),
  comboRow('B sounds', ['ビャ', 'ビュ', 'ビョ'], ['bya', 'byu', 'byo'], { word: 'ビュッフェ', romaji: 'byuffe', meaning: 'buffet' }),
  comboRow('P sounds', ['ピャ', 'ピュ', 'ピョ'], ['pya', 'pyu', 'pyo'], { word: 'ピュア', romaji: 'pyua', meaning: 'pure' }),
];

export const kanaCharts: Record<KanaScript, {
  title: string;
  chartName: string;
  basic: KanaRow[];
  voiced: KanaRow[];
  combos: KanaComboRow[];
}> = {
  hiragana: { title: 'Hiragana', chartName: 'ひらがな', basic: hiraganaRows, voiced: hiraganaVoiced, combos: hiraganaCombos },
  katakana: { title: 'Katakana', chartName: 'カタカナ', basic: katakanaRows, voiced: katakanaVoiced, combos: katakanaCombos },
};

export function isKanaScript(value: string): value is KanaScript {
  return value === 'hiragana' || value === 'katakana';
}

export function getQuizKana(script: KanaScript) {
  const chart = kanaCharts[script];
  return [
    ...chart.basic.flatMap((item) => item.cells),
    ...chart.voiced.flatMap((item) => item.cells),
    ...chart.combos.flatMap((item) => item.cells),
  ].filter((item): item is KanaCell => item !== null);
}

export type KanaQuizQuestion = {
  id: string;
  character: string;
  options: string[];
  answerIndex: number;
};

export function createKanaQuiz(script: KanaScript, offset = 0, questionCount = 10): KanaQuizQuestion[] {
  const all = getQuizKana(script);
  const start = ((offset % all.length) + all.length) % all.length;
  const selected = Array.from({ length: Math.min(questionCount, all.length) }, (_, index) => all[(start + index) % all.length]);
  return selected.map((target, index) => {
    const seed = Array.from(`${script}:${target.character}:${offset}`).reduce((value, character) => value + character.charCodeAt(0), 0);
    const wrongAnswers: string[] = [];
    for (let step = 1; wrongAnswers.length < 3 && step <= all.length; step += 1) {
      const candidate = all[(seed + step * 7) % all.length].romaji;
      if (candidate !== target.romaji && !wrongAnswers.includes(candidate)) wrongAnswers.push(candidate);
    }
    const choices = [...wrongAnswers];
    const answerIndex = seed % 4;
    choices.splice(answerIndex, 0, target.romaji);
    return {
      id: `${target.character}-${index}`,
      character: target.character,
      options: choices,
      answerIndex,
    };
  });
}
