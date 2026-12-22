'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Languages, LogIn, LogOut, Menu, MessageCircle, Pencil, UserRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const sectionIds = ['top', 'learning-path', 'approach'];
    const updateActive = () => {
      let active = 'top';
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 140) active = id;
      }
      setActiveSection(active);
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const sectionLink = (id: string, label: string) => <a
    aria-current={activeSection === id ? 'location' : undefined}
    className={styles.publicNavLink}
    href={`#${id}`}
    key={id}
    onClick={() => setMenuOpen(false)}><SakuraMark />{label}</a>;

  return (
    <header className={`${styles.header} ${styles.publicHeader}`}>
      <div aria-hidden="true" className={styles.headerPetals}>
        {Array.from({ length: 5 }, (_, index) => <span key={index} />)}
      </div>
      <div className={styles.inner}>
        <Link className={`${styles.brand} ${styles.publicBrand}`} href="/" aria-label="KANORA home">
          <Image alt="KANORA" className={styles.lightBrand} height={75} priority src="/brand/kanora-logo-light.png" width={150} />
          <Image alt="" className={styles.darkBrand} height={75} src="/brand/kanora-logo-dark.webp" width={150} />
        </Link>
        <nav className={`${styles.publicNav} ${styles.sakuraNavigation}`} aria-label="Main navigation">
          <SakuraBranch />
          {sectionLink('top', 'Home')}
          {sectionLink('learning-path', 'Learning')}
          {sectionLink('approach', 'About')}
        </nav>
        <div className={styles.publicActions}>
          <Link className={styles.publicLogin} href="/login"><LogIn aria-hidden="true" />Log in</Link>
          <Link className={styles.publicSignup} href="/register">Sign up</Link>
        </div>
        <button aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="public-mobile-menu" className={styles.menuToggle} onClick={() => setMenuOpen((open) => !open)} type="button">
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav aria-label="Mobile navigation" className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`} id="public-mobile-menu" inert={!menuOpen}>
        {sectionLink('top', 'Home')}
        {sectionLink('learning-path', 'Learning')}
        {sectionLink('approach', 'About')}
        <Link className={styles.mobileMenuLogin} href="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
        <Link className={styles.mobileMenuSignup} href="/register" onClick={() => setMenuOpen(false)}>Sign up</Link>
      </nav>
    </header>
  );
}

function SakuraMark() {
  return <svg aria-hidden="true" className={styles.sakuraMark} viewBox="-12 -12 24 24">
    {[0, 72, 144, 216, 288].map((angle) => <path key={angle} transform={`rotate(${angle})`} d="M0 1C-6 -2 -7 -8 -3 -10C-1 -11 0 -9 0 -8C1 -10 4 -11 6 -8C8 -4 4 0 0 1Z" />)}
    <circle r="2" />
  </svg>;
}

function SakuraBranch() {
  return (
    <svg aria-hidden="true" className={styles.sakuraBranch} viewBox="0 0 210 55" fill="none">
      <g className={styles.branchLines} strokeLinecap="round" strokeLinejoin="round">
        <path d="M208 13C175 18 155 24 134 32C109 41 83 39 56 47" />
        <path d="M159 23C148 17 142 11 138 4M128 34C117 27 109 21 101 13M93 40C82 35 76 29 70 21M180 19C173 29 166 35 154 40" />
      </g>
      {[[138, 5, 0.8], [101, 13, 0.9], [70, 21, 0.7], [154, 40, 0.65], [181, 18, 0.8]].map(([x, y, scale]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          {[0, 72, 144, 216, 288].map((angle) => <path className={styles.blossomPetal} key={angle} transform={`rotate(${angle})`} d="M0 1C-6 -2 -7 -8 -3 -10C-1 -11 0 -9 0 -8C1 -10 4 -11 6 -8C8 -4 4 0 0 1Z" />)}
          <circle className={styles.blossomCenter} r="2.1" />
        </g>
      ))}
    </svg>
  );
}
