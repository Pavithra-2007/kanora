export const historyTimeline = [
  { period: 'Jōmon', dates: 'c. 14,000–300 BCE', icon: '🏺', detail: 'Early communities lived by hunting, gathering, fishing, and making distinctive cord-patterned pottery.' },
  { period: 'Yayoi', dates: 'c. 300 BCE–300 CE', icon: '🌾', detail: 'Wet-rice farming, metal tools, and new crafts spread and reshaped community life.' },
  { period: 'Nara', dates: '710–794', icon: '🏯', detail: 'A permanent capital at Nara supported a more central government and flourishing Buddhist art.' },
  { period: 'Heian', dates: '794–1185', icon: '📜', detail: 'The court moved to Kyoto; Japanese literature and kana writing flourished.' },
  { period: 'Kamakura', dates: '1185/1192–1333', icon: '⚔️', detail: 'A warrior government took shape at Kamakura, beginning a long era of samurai rule.' },
  { period: 'Edo', dates: '1603–1868', icon: '🎎', detail: 'Tokugawa rule brought long stability and thriving urban arts, theatre, and publishing.' },
  { period: 'Meiji', dates: '1868–1912', icon: '🚂', detail: 'Japan rapidly reformed its government and society and expanded modern education and industry.' },
] as const;

export const writingSystems = [
  {
    name: 'Hiragana',
    subtitle: 'The flowing sounds of Japanese',
    icon: 'あ',
    color: '#FBE8EC',
    description: 'A phonetic script used for Japanese word endings, grammar particles, and words without kanji.',
    examples: ['あ', 'い', 'う', 'え', 'お'],
    detail: 'Start with its 46 basic characters and their sounds.',
    route: 'hiragana',
  },
  {
    name: 'Katakana',
    subtitle: 'A crisp script for borrowed words',
    icon: 'ア',
    color: '#FFF0E5',
    description: 'A phonetic script often used for words borrowed from other languages, sound effects, and emphasis.',
    examples: ['ア', 'イ', 'ウ', 'エ', 'オ'],
    detail: 'Meet the 46 basic characters and spot familiar loanwords.',
    route: 'katakana',
  },
] as const;

export const kanjiExamples = [
  { character: '日', meaning: 'sun · day' },
  { character: '月', meaning: 'moon · month' },
  { character: '山', meaning: 'mountain' },
  { character: '水', meaning: 'water' },
  { character: '人', meaning: 'person' },
] as const;

export const jlptLevels = [
  { level: 'N5', stage: 'First steps', detail: 'Recognize basic phrases, familiar words, and simple everyday sentences.' },
  { level: 'N4', stage: 'Build foundations', detail: 'Understand familiar daily topics in simple written and spoken Japanese.' },
  { level: 'N3', stage: 'Bridge to fluency', detail: 'Follow everyday Japanese with more natural phrasing and connected ideas.' },
  { level: 'N2', stage: 'Widen your world', detail: 'Understand Japanese used across a broad range of everyday situations.' },
  { level: 'N1', stage: 'Advanced understanding', detail: 'Read and follow complex Japanese across a wide variety of situations.' },
] as const;

export const cultureCards = [
  { icon: '🌸', title: 'Sakura & hanami', text: 'In spring, people gather to enjoy cherry blossoms. Hanami means appreciating the flowers together.' },
  { icon: '🏮', title: 'Festivals', text: 'Matsuri can celebrate a local shrine, season, or community, with traditions that vary by place.' },
  { icon: '👘', title: 'Kimono', text: 'A kimono is a traditional wrapped garment. Designs and ways of wearing it can reflect season and occasion.' },
  { icon: '🍱', title: 'Food', text: 'Explore regional dishes, seasonal ingredients, rice, noodles, and the care behind a beautifully arranged meal.' },
  { icon: '💬', title: 'Everyday words', text: 'こんにちは (konnichiwa) is a common daytime greeting. ありがとう (arigatō) means “thank you.”' },
  { icon: '🙏', title: 'Considerate travel', text: 'A small bow can greet someone; remove shoes where asked, such as some homes and traditional inns.' },
] as const;
