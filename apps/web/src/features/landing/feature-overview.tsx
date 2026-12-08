import { SectionHeading } from '@/components/ui/section-heading';

import styles from './feature-overview.module.css';

const features = [
  {
    number: '01',
    icon: 'kana',
    title: 'Start with the essentials',
    text: 'Meet hiragana and katakana through clear explanations and small, achievable practice.',
  },
  {
    number: '02',
    icon: 'practice',
    title: 'Make practice feel steady',
    text: 'Build confidence through short activities that help new words and patterns settle in.',
  },
  {
    number: '03',
    icon: 'culture',
    title: 'See language in context',
    text: 'Explore the everyday expressions, places, and cultural details around the language.',
  },
] as const;

function FeatureIcon({ type }: { type: (typeof features)[number]['icon'] }) {
  if (type === 'kana') {
    return <span className={styles.kanaIcon} aria-hidden="true">あ</span>;
  }
  if (type === 'practice') {
    return <svg aria-hidden="true" viewBox="0 0 36 36" fill="none"><path d="M8 27.5 13.7 26l14-14a3.2 3.2 0 0 0-4.5-4.5l-14 14L8 27.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="m21.5 9.2 4.6 4.6M7 31h22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
  }
  return <svg aria-hidden="true" viewBox="0 0 36 36" fill="none"><path d="M7 29V15l11-8 11 8v14H7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M14 29v-9h8v9M5 15l13-9 13 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M18 6V3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
}

export function FeatureOverview() {
  return (
    <section className={styles.section} id="approach">
      <div className={styles.inner}>
        <div className={styles.headingRow}>
          <SectionHeading eyebrow="The KANORA approach" title="A good foundation changes everything." description="Japanese becomes easier to stay with when the next step is clear and the bigger picture stays in view." />
          <span className={styles.sideNote}>LEARN WITH INTENTION <i aria-hidden="true">↘</i></span>
        </div>
        <div className={styles.features}>
          {features.map((feature) => (
            <article className={styles.feature} key={feature.number}>
              <div className={styles.featureTop}>
                <FeatureIcon type={feature.icon} />
                <span>{feature.number}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
