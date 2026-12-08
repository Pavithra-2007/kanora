const kana: Record<string, string> = {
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
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo', ゎ: 'wa',
};

const combinations: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo', びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo', みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
};

function toHiragana(character: string) {
  const code = character.codePointAt(0);
  if (code !== undefined && code >= 0x30a1 && code <= 0x30f6) return String.fromCodePoint(code - 0x60);
  return character;
}

/** Converts kana readings to a simple Hepburn-style helper for learner-entered phrases. */
export function kanaToRomaji(value: string) {
  const characters = Array.from(value, toHiragana);
  let result = '';
  for (let index = 0; index < characters.length; index += 1) {
    const character = characters[index];
    if (character === 'っ') {
      const nextPair = characters[index + 1] ? `${characters[index + 1]}${characters[index + 2] ?? ''}` : '';
      const nextReading = combinations[nextPair] ?? kana[characters[index + 1] ?? ''] ?? '';
      if (nextReading) result += nextReading.startsWith('ch') ? 't' : nextReading[0];
      continue;
    }
    if (character === 'ー') {
      const lastVowel = result.match(/[aeiou](?!.*[aeiou])/u)?.[0];
      if (lastVowel) result += lastVowel;
      continue;
    }
    if (character === 'ん' && /^[あいうえおやゆよ]/u.test(characters[index + 1] ?? '')) {
      result += "n'";
      continue;
    }
    const pair = `${character}${characters[index + 1] ?? ''}`;
    if (combinations[pair]) {
      result += combinations[pair];
      index += 1;
      continue;
    }
    result += kana[character] ?? character;
  }
  return result;
}
