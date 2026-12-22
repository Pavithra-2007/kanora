'use client';

import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';

import styles from './interactive-learning.module.css';

export const previewCards = [
  { character: '花', reading: 'はな · hana', meaning: 'flower', example: '花が咲きます。', exampleReading: 'はながさきます。', translation: 'Flowers bloom.' },
  { character: '山', reading: 'やま · yama', meaning: 'mountain', example: '山を見ます。', exampleReading: 'やまをみます。', translation: 'I look at the mountain.' },
  { character: '水', reading: 'みず · mizu', meaning: 'water', example: '水を飲みます。', exampleReading: 'みずをのみます。', translation: 'I drink water.' },
] as const;

const quizOptions = ['flower', 'river', 'mountain', 'book'] as const;

export function InteractiveLearning({ wordIndex }: { wordIndex: number }) {
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [speechAvailable, setSpeechAvailable] = useState(false);
  const card = previewCards[cardIndex];
  const word = previewCards[wordIndex % previewCards.length];
  const correct = answer === 'flower';

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSpeechAvailable('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function changeCard(direction: number) {
    setCardIndex((current) => (current + direction + previewCards.length) % previewCards.length);
    setRevealed(false);
  }

  function speak(text: string) {
    if (!speechAvailable) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    window.speechSynthesis.speak(utterance);
  }

  return <section className={styles.section} aria-labelledby="preview-title">
    <div className={styles.inner}>
      <div className={styles.sectionIntro}>
        <p className={styles.eyebrow}>A little practice, right here</p>
        <h2 id="preview-title">Try a Japanese word.</h2>
        <p>No account needed. Turn a card, listen when your browser supports Japanese speech, and test what you remember.</p>
      </div>
      <div className={styles.learningGrid}>
        <article className={styles.panel}>
          <div className={styles.panelTop}><span>CHARACTER CARD</span><span>{cardIndex + 1} / {previewCards.length}</span></div>
          <button aria-expanded={revealed} aria-label={revealed ? 'Hide character meaning' : 'Reveal character meaning'} className={`${styles.flashcard} ${revealed ? styles.flipped : ''}`} onClick={() => setRevealed((value) => !value)} type="button">
            <span className={styles.cardFace}><span className={styles.glyph} lang="ja">{card.character}</span><span className={styles.cardHint}>Tap to reveal meaning</span></span>
            <span className={styles.cardFaceBack}><span className={styles.reading}>{card.reading}</span><span className={styles.meaning}>{card.meaning}</span><span className={styles.cardHint}>Tap to turn back</span></span>
          </button>
          <div className={styles.cardTools}>
            <button aria-label="Previous character" className={styles.iconButton} onClick={() => changeCard(-1)} type="button"><ArrowLeft aria-hidden="true" /></button>
            <span className={styles.cardDots} aria-label={`Card ${cardIndex + 1} of ${previewCards.length}`}>{previewCards.map((item, index) => <i aria-hidden="true" className={index === cardIndex ? styles.dotActive : ''} key={item.character} />)}</span>
            {speechAvailable ? <button aria-label={`Play Japanese pronunciation for ${card.character}`} className={styles.iconButton} onClick={() => speak(card.character)} type="button"><Volume2 aria-hidden="true" /></button> : <span />}
            <button aria-label="Next character" className={styles.iconButton} onClick={() => changeCard(1)} type="button"><ArrowRight aria-hidden="true" /></button>
          </div>
        </article>
        <article className={styles.panel}>
          <div className={styles.panelTop}><span>QUICK CHECK</span><span>01</span></div>
          <h3 className={styles.quizQuestion}>What does <span lang="ja">花</span> mean?</h3>
          <p className={styles.quizReading}>はな · hana</p>
          <div className={styles.quizChoices}>
            {quizOptions.map((option) => <button aria-pressed={answer === option} className={`${styles.choice} ${answer === option ? (correct ? styles.choiceCorrect : styles.choiceWrong) : ''}`} key={option} onClick={() => setAnswer(option)} type="button">{option}</button>)}
          </div>
          {answer ? <div className={`${styles.feedback} ${correct ? styles.feedbackCorrect : styles.feedbackWrong}`} role="status">{correct ? 'Correct — 花 means flower.' : 'Not quite. 花 means flower.'}</div> : <p className={styles.quizHint}>Choose an answer to check your understanding.</p>}
          {answer ? <button className={styles.tryAgain} onClick={() => setAnswer(null)} type="button">Try again</button> : null}
        </article>
        <article className={styles.wordCard}>
          <div className={styles.wordMeta}><span>JAPANESE WORD OF THE DAY</span><span aria-hidden="true">ことば</span></div>
          <div className={styles.wordHeading}><span className={styles.wordJapanese} lang="ja">{word.character}</span><div><p className={styles.wordReading} lang="ja">{word.reading}</p><h3>{word.meaning[0].toUpperCase() + word.meaning.slice(1)}</h3></div>{speechAvailable ? <button aria-label={`Play ${word.meaning} pronunciation`} className={styles.iconButton} onClick={() => speak(word.character)} type="button"><Volume2 aria-hidden="true" /></button> : null}</div>
          <blockquote><span lang="ja">{word.example}</span><small lang="ja">{word.exampleReading}</small><span>{word.translation}</span></blockquote>
          <p className={styles.wordNote}>A common everyday word, introduced here with a simple example.</p>
        </article>
      </div>
    </div>
  </section>;
}
