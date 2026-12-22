import { BookOpenCheck, Compass, RotateCcw } from 'lucide-react';

import styles from './how-it-works.module.css';

const steps = [
  { number: '01', title: 'Choose your learning path', text: 'Start with a writing system or topic that feels right for you.', Icon: Compass },
  { number: '02', title: 'Learn through structured lessons', text: 'Follow short, beginner-friendly lessons that build one idea at a time.', Icon: BookOpenCheck },
  { number: '03', title: 'Practice and track your progress', text: 'Return to what you have learned and see your understanding grow.', Icon: RotateCcw },
];

export function HowItWorks() {
  return <section className={styles.section} aria-labelledby="how-title">
    <div className={styles.inner}>
      <p className={styles.eyebrow}>A clear way forward</p>
      <h2 id="how-title">How KANORA works</h2>
      <p className={styles.intro}>A steady rhythm turns a first word into a lasting foundation.</p>
      <div className={styles.steps}>
        {steps.map(({ number, title, text, Icon }, index) => <article className={styles.step} key={number}>
          <span className={styles.number}>{number}</span>
          <span className={styles.icon}><Icon aria-hidden="true" /></span>
          {index < steps.length - 1 ? <span className={styles.connector} aria-hidden="true" /> : null}
          <h3>{title}</h3>
          <p>{text}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
