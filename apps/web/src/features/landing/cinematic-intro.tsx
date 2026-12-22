'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import styles from './cinematic-intro.module.css';

const SESSION_KEY = 'kanora-cinematic-intro-seen';
const MAX_PLAY_MS = 15_000;
const EXIT_MS = 650;

export function CinematicIntro() {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const started = useRef(false);
  const exiting = useRef(false);
  const exitTimer = useRef<number | null>(null);
  const skipButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!started.current) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      try {
        if (window.sessionStorage.getItem(SESSION_KEY)) return;
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // If storage is unavailable, leave the landing page immediately usable.
        return;
      }
      started.current = true;
    }
    document.documentElement.dataset.kanoraIntro = 'active';
    setActive(true);
    return () => { delete document.documentElement.dataset.kanoraIntro; };
  }, []);

  const finish = useCallback(() => {
    if (exiting.current) return;
    exiting.current = true;
    setLeaving(true);
    exitTimer.current = window.setTimeout(() => {
      delete document.documentElement.dataset.kanoraIntro;
      setActive(false);
    }, EXIT_MS);
  }, []);

  useEffect(() => {
    if (!active) return;
    skipButton.current?.focus({ preventScroll: true });
    const timeout = window.setTimeout(finish, MAX_PLAY_MS);
    return () => {
      window.clearTimeout(timeout);
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
    };
  }, [active, finish]);

  if (!active) return null;

  return (
    <div aria-label="KANORA cinematic introduction" aria-modal="true" className={`${styles.intro} ${leaving ? styles.leaving : ''}`} onKeyDown={(event) => {
      if (event.key === 'Tab') {
        event.preventDefault();
        skipButton.current?.focus({ preventScroll: true });
      }
    }} role="dialog">
      <div aria-hidden="true" className={styles.scenery}>
        <video autoPlay className={styles.video} muted onEnded={finish} onError={finish} playsInline poster="/intro/moonlit-sakura.webp" preload="auto" src="/intro/moonlit-sakura-intro.mp4" />
      </div>
      <div aria-hidden="true" className={styles.vignette} />
      <div aria-hidden="true" className={styles.petals}>
        {Array.from({ length: 14 }, (_, index) => <span key={index} />)}
      </div>
      <div className={styles.reveal}>
        <Image alt="KANORA" height={161} priority src="/brand/kanora-logo-dark.webp" width={320} />
      </div>
      <button className={styles.skip} onClick={finish} ref={skipButton} type="button">Skip intro <span aria-hidden="true">→</span></button>
    </div>
  );
}
