import { describe, expect, it } from 'vitest';

import { dailyPhrases, getBasicKana, getDailyPhraseIndex, getKanaGridRows, getKanaQuestion, kanjiCategories, kanaToHepburn } from './content';

describe('workspace learning content', () => {
  it('rotates the phrase of the day by calendar date', () => {
    const first = getDailyPhraseIndex(new Date('2026-12-10T08:00:00Z'));
    const next = getDailyPhraseIndex(new Date('2026-12-11T08:00:00Z'));
    expect(next).toBe((first + 1) % dailyPhrases.length);
  });

  it('provides 46 basic kana characters for each kana script', () => {
    expect(getBasicKana('hiragana')).toHaveLength(46);
    expect(getBasicKana('katakana')).toHaveLength(46);
  });

  it('preserves the empty vowel positions in the y and w kana rows', () => {
    for (const script of ['hiragana', 'katakana'] as const) {
      const rows = getKanaGridRows(script);
      expect(rows[7].map((item) => item?.romaji ?? '')).toEqual(['ya', '', 'yu', '', 'yo']);
      expect(rows[9].map((item) => item?.romaji ?? '')).toEqual(['wa', '', '', '', 'o']);
    }
  });

  it('creates a recognition question with the correct choice and three distractors', () => {
    for (let index = 0; index < 46; index += 1) {
      const question = getKanaQuestion(index, 'hiragana');
      expect(question.options).toHaveLength(4);
      expect(question.options).toContainEqual(question.target);
      expect(new Set(question.options.map((item) => item.romaji)).size).toBe(4);
    }
  });

  it('keeps the starter kanji in one of the categorized study groups without duplicates', () => {
    const entries = kanjiCategories.flatMap(({ entries: group }) => group);
    const characters = entries.map(({ character }) => character);
    expect(entries).toHaveLength(59);
    expect(new Set(characters).size).toBe(characters.length);
    expect(characters).toEqual(expect.arrayContaining(['一', '二', '三', '日', '月', '火', '水', '木', '人', '山', '川']));
  });

  it('generates Hepburn readings from hiragana and katakana', () => {
    expect(kanaToHepburn('イチ')).toBe('ichi');
    expect(kanaToHepburn('がっこう')).toBe('gakkō');
    expect(kanaToHepburn('とうきょう')).toBe('tōkyō');
    expect(kanaToHepburn('わ(かる)')).toBe('wakaru');
  });
});
