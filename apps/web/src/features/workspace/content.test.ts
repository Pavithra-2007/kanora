import { describe, expect, it } from 'vitest';

import { dailyPhrases, getBasicKana, getDailyPhraseIndex, getKanaGridRows, getKanaQuestion } from './content';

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
});
