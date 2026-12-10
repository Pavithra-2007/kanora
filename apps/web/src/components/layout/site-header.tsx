'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { BookOpen, Home, Languages, LogOut, MessageCircle, Pencil, UserRound } from 'lucide-react';

import { useAuth } from '@/features/auth/auth-provider';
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
  const { user, status, logout } = useAuth();
  const router = useRouter();
  const [logoutUnconfirmed, setLogoutUnconfirmed] = useState(false);

  async function handleLogout() {
    const confirmed = await logout();
    setLogoutUnconfirmed(!confirmed);
    router.push('/');
  }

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
          <div className={styles.headerActions}>
            {user ? <button className={styles.accountAction} onClick={() => void handleLogout()} type="button"><LogOut aria-hidden="true" />Sign out</button>
              : status === 'signed-out' || status === 'retry' ? <Link className={styles.accountAction} href="/login">Sign in</Link> : <span className={styles.headerNote}>A little Japanese, at your pace.</span>}
          </div>
        </div>
        {logoutUnconfirmed ? <p className={styles.logoutNotice} role="status">You are signed out here, but the server-side logout could not be confirmed.</p> : null}
      </header>
      <nav className={styles.mobileNav} aria-label="Main navigation">
        <NavigationItems mobile />
      </nav>
    </>
  );
}
