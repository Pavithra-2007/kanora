import { SectionHeading } from '@/components/ui/section-heading';

import styles from './learning-journey.module.css';

const steps = [
  { number: 'Hiragana', glyph: 'あ', href: '/characters', text: 'Learn the flowing kana used for native Japanese words and grammar.' },
  { number: 'Katakana', glyph: 'カ', href: '/characters', text: 'Recognise the script used for many borrowed words and names.' },
  { number: 'Kanji', glyph: '山', href: '/characters', text: 'Meet meaning-rich characters a little at a time.' },
  { number: 'Vocabulary', glyph: '花', href: '/lessons', text: 'Bring everyday words into short, useful lessons.' },
  { number: 'Grammar', glyph: '文', href: '/practice', text: 'Notice how words connect to make clear sentences.' },
];

export function LearningJourney() {
  return (
    <section className={styles.section} id="learning-path">
      <div className={styles.inner}>
        <div className={styles.headingRow}>
          <SectionHeading light eyebrow="Your learning path" title="Five ways into Japanese." description="Start with the writing system that catches your eye. Each path connects to real lessons and practice inside KANORA." />
          <span className={styles.journeyMark} aria-hidden="true">学</span>
        </div>
        <div className={styles.steps}>
          {steps.map((step) => (
            <a className={styles.step} href={step.href} key={step.number}>
              <span className={styles.stepNumber} lang="ja">{step.glyph}</span>
              <h3>{step.number}</h3>
              <p>{step.text}</p>
              <span className={styles.explore}>Explore <i aria-hidden="true">↗</i></span>
            </a>
          ))}
        </div>
        <div className={styles.bottomLine}><span>LEARN WITH CURIOSITY</span><i aria-hidden="true" /><span>GROW AT YOUR OWN PACE</span></div>
      </div>
    </section>
  );
}
