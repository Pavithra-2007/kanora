import Link from 'next/link';

import styles from './site-header.module.css';

const navigation = [
  { href: '#approach', label: 'Our approach' },
  { href: '#learning-path', label: 'Learning path' },
  { href: '#culture', label: 'Culture notes' },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="KANORA home">
          <span className={styles.brandSeal} aria-hidden="true">花</span>
          <span className={styles.brandName}>KANORA</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>

        <a className={styles.headerCta} href="#learning-path">Find your first step <span aria-hidden="true">↗</span></a>

        <details className={styles.mobileMenu}>
          <summary aria-label="Open navigation menu"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
            <a href="#learning-path">Find your first step</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
