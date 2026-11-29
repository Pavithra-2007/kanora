import type { ImageSource } from 'expo-image';

export type JapanDestination = {
  city: string;
  region: string;
  symbol: string;
  fact: string;
  vocabulary: { japanese: string; reading: string; meaning: string };
  image?: ImageSource;
};

/** City notes are attached to real published lesson slugs; they never imply lesson progress. */
export const lessonDestinations: Record<string, JapanDestination> = {
  'hiragana-vowels': {
    city: 'Tokyo', region: 'Kanto', symbol: '東京',
    fact: 'Tokyo’s city centre is arranged around Tokyo Station and the Imperial Palace.',
    vocabulary: { japanese: 'えき', reading: 'eki', meaning: 'station' },
  },
  'first-greetings': {
    city: 'Kyoto', region: 'Kansai', symbol: '京都',
    fact: 'Kyoto is home to more than a thousand shrines and temples.',
    vocabulary: { japanese: 'こんにちは', reading: 'konnichiwa', meaning: 'hello' },
    image: require('../../../assets/images/kyoto-sakura-street.png'),
  },
  'basic-desu-sentences': {
    city: 'Shizuoka', region: 'Chubu', symbol: '静岡',
    fact: 'From Shizuoka’s Nihondaira area, visitors can look across tea fields toward Mount Fuji.',
    vocabulary: { japanese: 'おちゃ', reading: 'ocha', meaning: 'tea' },
  },
  'numbers-one-to-ten': {
    city: 'Osaka', region: 'Kansai', symbol: '大阪',
    fact: 'Takoyaki, a savoury octopus snack, is one of Osaka’s well-known street foods.',
    vocabulary: { japanese: 'ひとつ', reading: 'hitotsu', meaning: 'one thing' },
  },
};

export const fallbackDestination: JapanDestination = {
  city: 'Japan', region: 'N5 journey', symbol: '日本',
  fact: 'Keep exploring Japanese words and places one small lesson at a time.',
  vocabulary: { japanese: 'にほん', reading: 'nihon', meaning: 'Japan' },
};
