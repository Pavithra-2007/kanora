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

export type KanjiEntry = {
  character: string;
  meaning: string;
  on: string[];
  kun: string[];
  example: { word: string; reading: string; meaning: string };
};

export const kanjiCategories: { category: string; entries: KanjiEntry[] }[] = [
  { category: 'Numbers', entries: [
    { character: '一', meaning: 'one', on: ['イチ', 'イツ'], kun: ['ひと(つ)'], example: { word: '一つ', reading: 'ひとつ', meaning: 'one thing' } },
    { character: '二', meaning: 'two', on: ['ニ'], kun: ['ふた(つ)'], example: { word: '二つ', reading: 'ふたつ', meaning: 'two things' } },
    { character: '三', meaning: 'three', on: ['サン'], kun: ['みっ(つ)'], example: { word: '三つ', reading: 'みっつ', meaning: 'three things' } },
    { character: '四', meaning: 'four', on: ['シ'], kun: ['よん', 'よっ(つ)'], example: { word: '四つ', reading: 'よっつ', meaning: 'four things' } },
    { character: '五', meaning: 'five', on: ['ゴ'], kun: ['いつ(つ)'], example: { word: '五つ', reading: 'いつつ', meaning: 'five things' } },
    { character: '六', meaning: 'six', on: ['ロク'], kun: ['むっ(つ)'], example: { word: '六つ', reading: 'むっつ', meaning: 'six things' } },
    { character: '七', meaning: 'seven', on: ['シチ'], kun: ['なな(つ)'], example: { word: '七つ', reading: 'ななつ', meaning: 'seven things' } },
    { character: '八', meaning: 'eight', on: ['ハチ'], kun: ['やっ(つ)'], example: { word: '八つ', reading: 'やっつ', meaning: 'eight things' } },
    { character: '九', meaning: 'nine', on: ['キュウ', 'ク'], kun: ['ここの(つ)'], example: { word: '九つ', reading: 'ここのつ', meaning: 'nine things' } },
    { character: '十', meaning: 'ten', on: ['ジュウ'], kun: ['とお'], example: { word: '十日', reading: 'とおか', meaning: 'tenth day' } },
  ] },
  { category: 'People and family', entries: [
    { character: '人', meaning: 'person', on: ['ジン', 'ニン'], kun: ['ひと'], example: { word: '日本人', reading: 'にほんじん', meaning: 'Japanese person' } },
    { character: '子', meaning: 'child', on: ['シ', 'ス'], kun: ['こ'], example: { word: '子供', reading: 'こども', meaning: 'child' } },
    { character: '女', meaning: 'woman', on: ['ジョ'], kun: ['おんな'], example: { word: '女の人', reading: 'おんなのひと', meaning: 'woman' } },
    { character: '男', meaning: 'man', on: ['ダン', 'ナン'], kun: ['おとこ'], example: { word: '男の人', reading: 'おとこのひと', meaning: 'man' } },
    { character: '父', meaning: 'father', on: ['フ'], kun: ['ちち'], example: { word: 'お父さん', reading: 'おとうさん', meaning: 'father' } },
    { character: '母', meaning: 'mother', on: ['ボ'], kun: ['はは'], example: { word: 'お母さん', reading: 'おかあさん', meaning: 'mother' } },
    { character: '友', meaning: 'friend', on: ['ユウ'], kun: ['とも'], example: { word: '友達', reading: 'ともだち', meaning: 'friend' } },
  ] },
  { category: 'Nature', entries: [
    { character: '日', meaning: 'sun, day', on: ['ニチ', 'ジツ'], kun: ['ひ', 'か'], example: { word: '日曜日', reading: 'にちようび', meaning: 'Sunday' } },
    { character: '月', meaning: 'moon, month', on: ['ゲツ', 'ガツ'], kun: ['つき'], example: { word: '月曜日', reading: 'げつようび', meaning: 'Monday' } },
    { character: '火', meaning: 'fire', on: ['カ'], kun: ['ひ'], example: { word: '火曜日', reading: 'かようび', meaning: 'Tuesday' } },
    { character: '水', meaning: 'water', on: ['スイ'], kun: ['みず'], example: { word: '水曜日', reading: 'すいようび', meaning: 'Wednesday' } },
    { character: '木', meaning: 'tree', on: ['モク', 'ボク'], kun: ['き'], example: { word: '木曜日', reading: 'もくようび', meaning: 'Thursday' } },
    { character: '金', meaning: 'gold, money', on: ['キン', 'コン'], kun: ['かね'], example: { word: 'お金', reading: 'おかね', meaning: 'money' } },
    { character: '土', meaning: 'earth', on: ['ド', 'ト'], kun: ['つち'], example: { word: '土曜日', reading: 'どようび', meaning: 'Saturday' } },
    { character: '山', meaning: 'mountain', on: ['サン'], kun: ['やま'], example: { word: '富士山', reading: 'ふじさん', meaning: 'Mount Fuji' } },
    { character: '川', meaning: 'river', on: ['セン'], kun: ['かわ'], example: { word: '川', reading: 'かわ', meaning: 'river' } },
    { character: '田', meaning: 'rice field', on: ['デン'], kun: ['た'], example: { word: '田んぼ', reading: 'たんぼ', meaning: 'rice field' } },
  ] },
  { category: 'Time', entries: [
    { character: '年', meaning: 'year', on: ['ネン'], kun: ['とし'], example: { word: '今年', reading: 'ことし', meaning: 'this year' } },
    { character: '時', meaning: 'time, hour', on: ['ジ'], kun: ['とき'], example: { word: '時間', reading: 'じかん', meaning: 'time' } },
    { character: '分', meaning: 'minute, part', on: ['ブン', 'フン'], kun: ['わ(かる)'], example: { word: '五分', reading: 'ごふん', meaning: 'five minutes' } },
    { character: '今', meaning: 'now', on: ['コン', 'キン'], kun: ['いま'], example: { word: '今日', reading: 'きょう', meaning: 'today' } },
    { character: '午', meaning: 'noon', on: ['ゴ'], kun: [], example: { word: '午後', reading: 'ごご', meaning: 'afternoon, p.m.' } },
    { character: '前', meaning: 'before, front', on: ['ゼン'], kun: ['まえ'], example: { word: '午前', reading: 'ごぜん', meaning: 'morning, a.m.' } },
    { character: '後', meaning: 'after, behind', on: ['ゴ', 'コウ'], kun: ['あと', 'うし(ろ)'], example: { word: '後ろ', reading: 'うしろ', meaning: 'behind' } },
  ] },
  { category: 'Directions and places', entries: [
    { character: '上', meaning: 'up', on: ['ジョウ'], kun: ['うえ', 'あ(がる)'], example: { word: '上手', reading: 'じょうず', meaning: 'skilful' } },
    { character: '下', meaning: 'down', on: ['カ', 'ゲ'], kun: ['した', 'さ(がる)'], example: { word: '地下鉄', reading: 'ちかてつ', meaning: 'subway' } },
    { character: '中', meaning: 'middle, inside', on: ['チュウ'], kun: ['なか'], example: { word: '中国', reading: 'ちゅうごく', meaning: 'China' } },
    { character: '左', meaning: 'left', on: ['サ'], kun: ['ひだり'], example: { word: '左手', reading: 'ひだりて', meaning: 'left hand' } },
    { character: '右', meaning: 'right', on: ['ウ', 'ユウ'], kun: ['みぎ'], example: { word: '右手', reading: 'みぎて', meaning: 'right hand' } },
    { character: '東', meaning: 'east', on: ['トウ'], kun: ['ひがし'], example: { word: '東京', reading: 'とうきょう', meaning: 'Tokyo' } },
    { character: '西', meaning: 'west', on: ['セイ', 'サイ'], kun: ['にし'], example: { word: '西口', reading: 'にしぐち', meaning: 'west exit' } },
    { character: '南', meaning: 'south', on: ['ナン'], kun: ['みなみ'], example: { word: '南口', reading: 'みなみぐち', meaning: 'south exit' } },
    { character: '北', meaning: 'north', on: ['ホク'], kun: ['きた'], example: { word: '北口', reading: 'きたぐち', meaning: 'north exit' } },
    { character: '外', meaning: 'outside', on: ['ガイ', 'ゲ'], kun: ['そと'], example: { word: '外国', reading: 'がいこく', meaning: 'foreign country' } },
  ] },
  { category: 'Daily life', entries: [
    { character: '本', meaning: 'book, origin', on: ['ホン'], kun: ['もと'], example: { word: '日本', reading: 'にほん', meaning: 'Japan' } },
    { character: '学', meaning: 'study', on: ['ガク'], kun: ['まな(ぶ)'], example: { word: '学生', reading: 'がくせい', meaning: 'student' } },
    { character: '校', meaning: 'school', on: ['コウ'], kun: [], example: { word: '学校', reading: 'がっこう', meaning: 'school' } },
    { character: '生', meaning: 'life, birth', on: ['セイ', 'ショウ'], kun: ['い(きる)', 'う(まれる)'], example: { word: '先生', reading: 'せんせい', meaning: 'teacher' } },
    { character: '先', meaning: 'previous, ahead', on: ['セン'], kun: ['さき'], example: { word: '先週', reading: 'せんしゅう', meaning: 'last week' } },
    { character: '名', meaning: 'name', on: ['メイ', 'ミョウ'], kun: ['な'], example: { word: '名前', reading: 'なまえ', meaning: 'name' } },
    { character: '車', meaning: 'car', on: ['シャ'], kun: ['くるま'], example: { word: '自転車', reading: 'じてんしゃ', meaning: 'bicycle' } },
    { character: '電', meaning: 'electricity', on: ['デン'], kun: [], example: { word: '電車', reading: 'でんしゃ', meaning: 'train' } },
    { character: '食', meaning: 'eat', on: ['ショク'], kun: ['た(べる)'], example: { word: '食べる', reading: 'たべる', meaning: 'to eat' } },
    { character: '飲', meaning: 'drink', on: ['イン'], kun: ['の(む)'], example: { word: '飲む', reading: 'のむ', meaning: 'to drink' } },
    { character: '見', meaning: 'see', on: ['ケン'], kun: ['み(る)'], example: { word: '見る', reading: 'みる', meaning: 'to see' } },
    { character: '行', meaning: 'go', on: ['コウ', 'ギョウ'], kun: ['い(く)'], example: { word: '行く', reading: 'いく', meaning: 'to go' } },
    { character: '来', meaning: 'come', on: ['ライ'], kun: ['く(る)'], example: { word: '来る', reading: 'くる', meaning: 'to come' } },
    { character: '入', meaning: 'enter', on: ['ニュウ'], kun: ['はい(る)', 'い(れる)'], example: { word: '入口', reading: 'いりぐち', meaning: 'entrance' } },
    { character: '出', meaning: 'exit', on: ['シュツ'], kun: ['で(る)', 'だ(す)'], example: { word: '出口', reading: 'でぐち', meaning: 'exit' } },
  ] },
];

export function kanaToHepburn(input: string): string {
  const kana = [...input].map((character) => {
    const code = character.codePointAt(0) ?? 0;
    return code >= 0x30a1 && code <= 0x30f6 ? String.fromCodePoint(code - 0x60) : character;
  }).join('').replace(/[()]/g, '');
  const syllables: Record<string, string> = {
    あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
    か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
    さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
    た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
    な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
    は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
    ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
    や: 'ya', ゆ: 'yu', よ: 'yo',
    ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
    わ: 'wa', を: 'o', ん: 'n',
    が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
    ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
    だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
    ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
    ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  };
  const digraphs: Record<string, string> = {
    きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
    ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
    ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo', みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
    りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
    じゃ: 'ja', じゅ: 'ju', じょ: 'jo', びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
    ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  };
  const chars = [...kana];
  const output: string[] = [];
  for (let index = 0; index < chars.length; index += 1) {
    const current = chars[index];
    const pair = current + (chars[index + 1] ?? '');
    if (digraphs[pair]) { output.push(digraphs[pair]); index += 1; continue; }
    if (current === 'っ') {
      const next = syllables[chars[index + 1]] ?? digraphs[chars[index + 1] + (chars[index + 2] ?? '')] ?? '';
      output.push(next.startsWith('ch') ? 't' : next[0] ?? '');
      continue;
    }
    output.push(syllables[current] ?? current);
  }
  return output.join('').replace(/aa/g, 'ā').replace(/ii/g, 'ī').replace(/uu/g, 'ū').replace(/ee/g, 'ē').replace(/ei/g, 'ē').replace(/oo/g, 'ō').replace(/ou/g, 'ō');
}

export function getKanaQuestion(index: number, script: 'hiragana' | 'katakana') {
  const kana = getBasicKana(script);
  const target = kana[((index % kana.length) + kana.length) % kana.length];
  const distinctDistractors = kana.filter((item) => item.character !== target.character && item.romaji !== target.romaji)
    .filter((item, candidateIndex, candidates) => candidates.findIndex((candidate) => candidate.romaji === item.romaji) === candidateIndex);
  const start = (index * 7) % (distinctDistractors.length - 2);
  const distractors = distinctDistractors.slice(start, start + 3);
  return { target, options: [target, ...distractors].sort((a, b) => a.romaji.localeCompare(b.romaji)) };
}
