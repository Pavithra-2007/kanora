# KANORA learning content and references

## Content policy

KANORA lessons use original explanations, examples, and exercises. External references guide curriculum scope and teaching choices; their textbook passages, exercise questions, audio, and illustrations are not copied into KANORA.

The JLPT does not publish a fixed post-2010 checklist of every vocabulary, kanji, and grammar item for each level. KANORA labels these lessons as an **N5 starter track**, not as an official or exhaustive JLPT syllabus. N5 coverage will be expanded against the JLPT's level summary, sample questions, and can-do guidance.

## References

1. **Japanese-Language Proficiency Test — “N1–N5: Summary of Linguistic Competence Required for Each Level.”** Japan Foundation and Japan Educational Exchanges and Services. https://www.jlpt.jp/e/about/levelsummary.html
   - Used to guide the broad N5 learning target and include reading/listening as part of beginner proficiency.
2. **Japanese-Language Proficiency Test — “Why is Test Content Specifications no longer available after the 2010 revision?”** Official FAQ. https://www.jlpt.jp/e/faq/index.html
   - Used to avoid claiming there is an authoritative, fixed N5 vocabulary/kanji/grammar inventory.
3. **The Japan Foundation — “Marugoto: Concept and special features.”** https://marugoto.jpf.go.jp/en/teacher/feature/
   - Used as a pedagogical reference for linking simple language forms with communicative activities and context. KANORA's lessons are independently written and are not reproductions of Marugoto material.
4. **The Japan Foundation — “Marugoto series.”** https://marugoto.jpf.go.jp/en/about/series/
   - Used as a reference for the distinction between communicative activities and language-focused learning at the beginner A1 level.

## Current content set

`apps/backend/src/content/n5-lessons.ts` contains the N5 starter track:

- Hiragana: the five vowels.
- First greetings and introductions.
- Build a simple sentence with です.
- Numbers 1–10.
- Telling the time.
- Questions and negatives.
- This and that.
- Where things are.
- ます verbs and particles.
- Past and negative verbs.
- い- and な-adjectives.
- Likes, dislikes and wants.

Each lesson includes learning objectives, example items, a short self-check, and references with a note about how each source informed the lesson. The seed script is idempotent and can be run from the repository root with `npm run backend:seed:lessons` after configuring MongoDB.

## Expansion checklist

- Add kana rows and practice for voiced sounds, combinations, and long vowels.
- Add high-frequency beginner vocabulary in useful situations, with natural examples and reviewed readings.
- Build grammar lessons around communicative tasks, then add short reading and listening activities.
- Have a Japanese-proficient reviewer check naturalness, register, readings, and translations before broad release.
- Keep source attribution attached to the lesson or activity it informs.
