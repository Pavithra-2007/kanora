import { SectionHeading } from '@/components/ui/section-heading';

import styles from './learning-journey.module.css';

const steps = [
  { number: '01', title: 'Find your footing', label: 'THE WRITING SYSTEMS', text: 'Begin with kana: the sounds, shapes, and patterns that make Japanese readable.' },
  { number: '02', title: 'Build useful phrases', label: 'WORDS IN USE', text: 'Bring new vocabulary into everyday greetings and simple, natural sentences.' },
  { number: '03', title: 'Keep connecting ideas', label: 'PRACTICE & CONTEXT', text: 'Return to what you know, notice what is new, and let understanding deepen.' },
];

export function LearningJourney() {
  return (
    <section className={styles.section} id="learning-path">
      <div className={styles.inner}>
        <div className={styles.headingRow}>
          <SectionHeading light eyebrow="A learning journey" title="Small steps. A wider world." description="There is no need to know it all on day one. Start with what is in front of you, then build from there." />
          <span className={styles.journeyMark} aria-hidden="true">学</span>
        </div>
        <div className={styles.steps}>
          {steps.map((step) => (
            <article className={styles.step} key={step.number}>
              <span className={styles.stepNumber}>{step.number}</span>
              <span className={styles.stepLabel}>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <div className={styles.bottomLine}><span>NO RUSH, NO SHORTCUTS</span><i aria-hidden="true" /><span>JUST A CLEAR NEXT STEP</span></div>
      </div>
    </section>
  );
}
