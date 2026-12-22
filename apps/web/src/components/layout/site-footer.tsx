import Link from 'next/link';
import Image from 'next/image';

import styles from './site-footer.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="KANORA home">
          <Image alt="KANORA" className={styles.brandLogo} height={64} src="/brand/kanora-logo-dark.webp" width={128} />
        </Link>
        <p className={styles.note}>A thoughtful place to begin Japanese.</p>
        <nav className={styles.links} aria-label="Footer navigation">
          <a href="#approach">About KANORA</a>
          <a href="#learning-path">Learning resources</a>
          <a href="/login">Log in</a>
          <a href="/register">Sign up</a>
        </nav>
        <span className={styles.contact}>Contact details coming soon</span>
        <span className={styles.copyright}>© {new Date().getFullYear()} KANORA</span>
      </div>
    </footer>
  );
}
