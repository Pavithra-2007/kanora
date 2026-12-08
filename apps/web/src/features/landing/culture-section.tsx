import { SectionHeading } from '@/components/ui/section-heading';

import styles from './culture-section.module.css';

const notes = ['Everyday customs', 'Food and regional stories', 'Places, seasons, and language'];

function CultureIllustration() {
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.artSun} />
      <div className={styles.artHorizon} />
      <div className={styles.artRoof}><span /><i /></div>
      <div className={styles.artLantern}><i /><i /><i /></div>
      <div className={styles.artPath} />
      <div className={styles.artLabel}><span>文化</span><i>culture</i></div>
      <span className={styles.artCaption}>A LANGUAGE IS A WAY OF SEEING</span>
    </div>
  );
}

export function CultureSection() {
  return (
    <section className={styles.section} id="culture">
      <div className={styles.inner}>
        <CultureIllustration />
        <div className={styles.copy}>
          <SectionHeading eyebrow="Culture, alongside language" title="Words make more sense in their world." description="A greeting, a seasonal phrase, the name of a dish: each one opens a small window onto how people live and communicate." />
          <ul className={styles.notes}>
            {notes.map((note, index) => <li key={note}><span>0{index + 1}</span>{note}<i aria-hidden="true">↗</i></li>)}
          </ul>
          <a className={styles.link} href="#approach">See how KANORA brings learning together <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
