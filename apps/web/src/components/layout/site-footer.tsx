import Link from 'next/link';

import styles from './site-footer.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="KANORA home">
          <span className={styles.brandSeal} aria-hidden="true">花</span>
          <span>KANORA</span>
        </Link>
        <p className={styles.note}>A thoughtful place to begin Japanese.</p>
        <nav className={styles.links} aria-label="Footer navigation">
          <a href="#approach">Our approach</a>
          <a href="#learning-path">Learning path</a>
          <a href="#culture">Culture notes</a>
        </nav>
        <span className={styles.copyright}>© {new Date().getFullYear()} KANORA</span>
      </div>
    </footer>
  );
}
