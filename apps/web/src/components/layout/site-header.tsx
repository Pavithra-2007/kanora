'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Languages, MessageCircle, Pencil, UserRound } from 'lucide-react';

import styles from './site-header.module.css';

const navigation = [
  { href: '/', label: 'Home', Icon: Home },
  { href: '/lessons', label: 'Lessons', Icon: BookOpen },
  { href: '/characters', label: 'Characters', Icon: Languages },
  { href: '/practice', label: 'Practice', Icon: Pencil },
  { href: '/sensei', label: 'Sakura Sensei', Icon: MessageCircle },
  { href: '/profile', label: 'Profile', Icon: UserRound },
];

function NavigationItems({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return navigation.map(({ href, label, Icon }) => {
    const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
    return (
      <Link
        aria-current={active ? 'page' : undefined}
        className={mobile ? styles.mobileLink : styles.navLink}
        href={href}
        key={href}
      >
        <Icon aria-hidden="true" className={styles.navIcon} />
        <span>{label}</span>
      </Link>
    );
  });
}

export function SiteHeader() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link className={styles.brand} href="/" aria-label="KANORA home">
            <Image
              alt="KANORA"
              className={styles.brandLogo}
              height={64}
              priority
              src="/brand/kanora-logo-dark.webp"
              width={128}
            />
          </Link>
          <nav className={styles.desktopNav} aria-label="Main navigation">
            <NavigationItems />
          </nav>
          <span className={styles.headerNote}>A little Japanese, at your pace.</span>
        </div>
      </header>
      <nav className={styles.mobileNav} aria-label="Main navigation">
        <NavigationItems mobile />
      </nav>
    </>
  );
}
