'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Languages, LogIn, LogOut, MessageCircle, Pencil, UserRound } from 'lucide-react';

import { useAuth } from '@/features/auth/auth-provider';
import styles from './site-header.module.css';

const navigation = [
  { href: '/home', label: 'Home', Icon: Home },
  { href: '/lessons', label: 'Lessons', Icon: BookOpen },
  { href: '/characters', label: 'Characters', Icon: Languages },
  { href: '/practice', label: 'Practice', Icon: Pencil },
  { href: '/sensei', label: 'Sakura Sensei', Icon: MessageCircle },
  { href: '/profile', label: 'Profile', Icon: UserRound },
];

function NavigationItems({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  const items = mobile ? navigation.slice(0, 3) : navigation;

  return items.map(({ href, label, Icon }) => {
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
  const { logout } = useAuth();

  async function handleLogout() {
    const confirmed = await logout();
    window.location.replace(confirmed ? '/' : '/?logout=unconfirmed');
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link className={styles.brand} href="/home" aria-label="KANORA home">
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
          <div className={styles.headerActions}>
            <button aria-label="Log out" className={styles.accountAction} onClick={() => void handleLogout()} type="button"><LogOut aria-hidden="true" /><span>Log out</span></button>
          </div>
        </div>
      </header>
      <nav className={styles.mobileNav} aria-label="Main navigation">
        <NavigationItems mobile />
      </nav>
    </>
  );
}

export function PublicHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="KANORA home">
          <Image alt="KANORA" className={styles.brandLogo} height={64} priority src="/brand/kanora-logo-dark.webp" width={128} />
        </Link>
        <nav className={styles.publicActions} aria-label="Account">
          <Link className={styles.publicLogin} href="/login"><LogIn aria-hidden="true" />Log in</Link>
          <Link className={styles.publicSignup} href="/register">Sign up</Link>
        </nav>
      </div>
    </header>
  );
}
