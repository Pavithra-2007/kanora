'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, BookOpen, Check, ChevronRight, LockKeyhole, MessageCircle, RotateCcw, Send, Sparkles, UserRound, Languages } from 'lucide-react';

import { apiRequest, ApiRequestError } from '@/services/api-client';
import { useAuth } from '@/features/auth/auth-provider';
import { dailyPhrases, getDailyPhraseIndex, getKanaGridRows, getKanaQuestion, jlptLevels, kanjiCategories, kanaToHepburn } from './content';

const subscribeToDailyPhrase = () => () => undefined;

type PageHeadingProps = { eyebrow?: string; title: string; subtitle: string };

function PageHeading({ eyebrow, title, subtitle }: PageHeadingProps) {
  return <header className="workspace-heading">
    {eyebrow ? <p className="workspace-eyebrow">{eyebrow}</p> : null}
    <h1 className="workspace-title">{title}</h1>
    <p className="workspace-description">{subtitle}</p>
  </header>;
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="workspace-main workspace-content">{children}</main>;
}

function SectionTitle({ title, detail }: { title: string; detail?: string }) {
  return <div className="content-section-heading"><h2>{title}</h2>{detail ? <p>{detail}</p> : null}</div>;
}

function ContentState({ loading, error, onRetry }: { loading?: boolean; error?: string | null; onRetry?: () => void }) {
  if (loading) return <section className="content-state" aria-live="polite"><span className="session-spinner" aria-hidden="true" /><p>Getting things ready…</p></section>;
  if (error) return <section className="content-state content-error" role="alert"><p>We couldn&apos;t load this page. Please try again.</p><button className="workspace-retry" onClick={onRetry} type="button"><RotateCcw aria-hidden="true" />Try again</button></section>;
  return null;
}

function ContentCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <article className={`content-card ${className}`}>{children}</article>;
}

export function HomeScreen() {
  const { user } = useAuth();
  const phraseIndex = useSyncExternalStore(subscribeToDailyPhrase, () => getDailyPhraseIndex(new Date()), () => 0);
  const phrase = dailyPhrases[phraseIndex];
  const greeting = user?.name?.trim() ? `おかえりなさい, ${user.name.trim()}` : 'おかえりなさい';
  const learningCards = [
    { title: 'Characters', text: 'Meet hiragana, katakana and your first kanji.', button: 'View characters', href: '/characters', Icon: Languages },
    { title: 'Practice', text: 'Test what you remember with quick exercises.', button: 'Start practice', href: '/practice', Icon: Sparkles },
    { title: 'Sakura Sensei', text: 'Ask questions and try out simple conversations.', button: 'Chat with Sensei', href: '/sensei', Icon: MessageCircle },
    { title: 'Profile', text: 'View your account and learning details.', button: 'Open profile', href: '/profile', Icon: UserRound },
  ];

  return <PageFrame>
    <PageHeading eyebrow="YOUR LEARNING SPACE" title={greeting} subtitle="Welcome back. One small step today is enough." />
    <section className="home-feature content-card">
      <div className="home-feature-copy">
        <span className="content-pill">JLPT N5 · BEGINNER</span>
        <h2>Start your Japanese journey</h2>
        <p>Learn everyday words, simple sentences and the basics of reading, one short lesson at a time.</p>
        <Link className="auth-primary home-cta" href="/lessons">Explore lessons <ArrowRight aria-hidden="true" /></Link>
      </div>
      <div className="home-feature-art" aria-hidden="true"><span>桜</span><i>🌸</i></div>
    </section>

    <section className="content-section">
      <SectionTitle title="Choose how to learn" />
      <div className="content-grid content-grid-two">
        {learningCards.map(({ title, text, button, href, Icon }) => <ContentCard key={title} className="home-choice-card">
          <span className="content-icon"><Icon aria-hidden="true" /></span>
          <h3>{title}</h3><p>{text}</p>
          <Link href={href} className="content-action">{button}<ChevronRight aria-hidden="true" /></Link>
        </ContentCard>)}
      </div>
    </section>

    <section className="content-section">
      <SectionTitle title="Your JLPT path" detail="Complete each level to unlock the next." />
      <div className="content-card jlpt-path">
        {jlptLevels.map(({ level, label }, index) => index === 0
          ? <Link className="jlpt-level is-open" href="/lessons" key={level}><Check aria-hidden="true" /><strong>{level}</strong><span>{label}</span></Link>
          : <div className="jlpt-level is-locked" key={level}><LockKeyhole aria-hidden="true" /><strong>{level}</strong><span>{label}</span></div>)}
      </div>
    </section>

    <section className="content-section">
      <SectionTitle title="Phrase of the day" />
      <ContentCard className="daily-phrase">
        <span aria-hidden="true" className="phrase-mark">ことば</span>
        <div><p className="phrase-japanese" lang="ja">{phrase.japanese}</p><p className="phrase-romaji">{phrase.romaji}</p></div>
        <p className="phrase-meaning">{phrase.meaning}</p>
      </ContentCard>
    </section>
  </PageFrame>;
}

type LessonSummary = { slug: string; title: string; description: string; level: string; orderIndex: number; estimatedMinutes: number };
type LessonDetail = { title: string; content?: { contentType: string; japaneseText: string; reading: string; romaji: string; englishMeaning: string; exampleSentence: string; exampleReading: string; exampleTranslation: string; note: string }[]; exercises?: { question: string; options: string[] }[] };

export function LessonsScreen() {
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [detail, setDetail] = useState<LessonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState(false);
  const [detailError, setDetailError] = useState(false);

  const loadLessons = useCallback(async () => {
    try {
      const response = await apiRequest<{ lessons: LessonSummary[] }>('/lessons?level=N5');
      setLessons(response.lessons);
    } catch { setError(true); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => {
    let active = true;
    apiRequest<{ lessons: LessonSummary[] }>('/lessons?level=N5')
      .then((response) => { if (active) setLessons(response.lessons); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function toggleLesson(slug: string) {
    if (expanded === slug) { setExpanded(null); setDetail(null); return; }
    setExpanded(slug);
    await loadLessonDetail(slug);
  }

  async function loadLessonDetail(slug: string) {
    setDetail(null); setDetailError(false); setDetailLoading(true);
    try {
      const response = await apiRequest<{ lesson: LessonDetail }>(`/lessons/${slug}`);
      setDetail(response.lesson);
    } catch { setDetailError(true); }
    finally { setDetailLoading(false); }
  }

  return <PageFrame>
    <PageHeading eyebrow="JLPT N5" title="Lessons" subtitle="Build your Japanese one short lesson at a time." />
    <section className="content-section">
      <div className="content-level-locks">{jlptLevels.slice(1).map(({ level, label }) => <span className="content-pill content-pill-muted" key={level}><LockKeyhole aria-hidden="true" />{level} · {label}</span>)}</div>
      <ContentState loading={loading} error={error ? 'load' : null} onRetry={() => { setLoading(true); setError(false); void loadLessons(); }} />
      {!loading && !error && lessons.length === 0 ? <ContentCard className="content-empty"><BookOpen aria-hidden="true" /><p>Lessons are being prepared. Please check back soon.</p></ContentCard> : null}
      {!loading && !error && lessons.length > 0 ? <div className="lesson-list">
        {lessons.map((lesson) => <ContentCard className="lesson-card" key={lesson.slug}>
          <div className="lesson-card-top"><span className="content-pill">Lesson {lesson.orderIndex} · N5</span><span className="lesson-duration">{lesson.estimatedMinutes} min</span></div>
          <h2>{lesson.title}</h2><p>{lesson.description}</p>
          <button aria-expanded={expanded === lesson.slug} className="content-action content-button" onClick={() => void toggleLesson(lesson.slug)} type="button">{expanded === lesson.slug ? 'Close lesson' : 'Start'}<ChevronRight aria-hidden="true" /></button>
          {expanded === lesson.slug ? <div className="lesson-detail">
            <ContentState loading={detailLoading} error={detailError ? 'load' : null} onRetry={() => { void loadLessonDetail(lesson.slug); }} />
            {detail ? <>
              <h3>Lesson content</h3>
              {detail.content?.map((item, index) => <div className="lesson-content-item" key={`${lesson.slug}-${index}`}>
                <span className="content-pill content-pill-muted">{item.contentType}</span><p className="lesson-japanese" lang="ja">{item.japaneseText}</p>
                {item.reading ? <p className="lesson-reading" lang="ja">{item.reading}</p> : null}
                {item.romaji ? <p>{item.romaji}</p> : null}<p>{item.englishMeaning}</p>
                {item.exampleSentence ? <blockquote><span lang="ja">{item.exampleSentence}</span><br />{item.exampleReading}<br />{item.exampleTranslation}</blockquote> : null}
                {item.note ? <p className="content-muted">{item.note}</p> : null}
              </div>)}
              {detail.exercises?.length ? <p className="content-muted">This lesson includes {detail.exercises.length} review {detail.exercises.length === 1 ? 'question' : 'questions'}. Interactive lesson quizzes are coming soon.</p> : null}
            </> : null}
          </div> : null}
        </ContentCard>)}
      </div> : null}
    </section>
  </PageFrame>;
}

export function CharactersScreen() {
  const [script, setScript] = useState<'hiragana' | 'katakana' | 'kanji'>('hiragana');
  const [selectedKanji, setSelectedKanji] = useState<string | null>(null);
  const kanaRows = useMemo(() => script === 'kanji' ? [] : getKanaGridRows(script), [script]);
  return <main className="workspace-main workspace-content characters-page">
    <PageHeading title="Characters" subtitle="Learn to recognise and read Japanese writing." />
    <div className="content-tabs characters-tabs" role="tablist" aria-label="Writing systems">
      {(['hiragana', 'katakana', 'kanji'] as const).map((item) => <button aria-selected={script === item} aria-controls="characters-panel" className="content-tab" id={`characters-tab-${item}`} key={item} onClick={() => { setScript(item); if (item !== 'kanji') setSelectedKanji(null); }} role="tab" type="button">{item[0].toUpperCase() + item.slice(1)}</button>)}
    </div>
    <section aria-labelledby={`characters-tab-${script}`} className="content-section characters-panel" id="characters-panel" role="tabpanel" tabIndex={0}>
      {script === 'kanji' ? <>
        <p className="content-intro">Characters that carry meaning.</p>
        <div className="kanji-categories">{kanjiCategories.map(({ category, entries }) => <section aria-labelledby={`kanji-category-${category}`} className="kanji-category" key={category}>
          <h2 id={`kanji-category-${category}`}>{category}</h2>
          <div className="kana-grid kanji-grid" aria-label={`${category} kanji`}>
            {entries.map((entry) => <button aria-controls={selectedKanji === entry.character ? 'kanji-details' : undefined} aria-expanded={selectedKanji === entry.character} aria-pressed={selectedKanji === entry.character} className={`kana-cell kanji-cell${selectedKanji === entry.character ? ' is-selected' : ''}`} key={entry.character} onClick={() => setSelectedKanji((current) => current === entry.character ? null : entry.character)} type="button">
              <span lang="ja">{entry.character}</span><small>{entry.meaning}</small>
            </button>)}
          </div>
          {entries.filter((entry) => entry.character === selectedKanji).map((entry) => <article className="kanji-details" id="kanji-details" key={entry.character}>
            <div className="kanji-details-heading"><span className="kanji-detail-character" lang="ja">{entry.character}</span><div><p className="kanji-category-label">{category}</p><h3>{entry.meaning}</h3></div></div>
            <dl className="kanji-reading-list">
              <div><dt>On</dt><dd>{entry.on.map((reading) => <span key={reading}>{reading} <b>({kanaToHepburn(reading)})</b></span>)}</dd></div>
              <div><dt>Kun</dt><dd>{entry.kun.length ? entry.kun.map((reading) => <span key={reading}>{reading} <b>({kanaToHepburn(reading)})</b></span>) : 'None'}</dd></div>
            </dl>
            <div className="kanji-example"><p>Example</p><strong lang="ja">{entry.example.word}（{entry.example.reading}）</strong><span>{kanaToHepburn(entry.example.reading)}</span><span>{entry.example.meaning}</span></div>
          </article>)}
        </section>)}</div>
      </> : <>
        <p className="content-intro">{script === 'hiragana' ? 'Used for native words and grammar.' : 'Used mostly for borrowed words and foreign names.'}</p>
        <div className="kana-grid kana-grid-five" aria-label={`${script} basic characters`}>
        {kanaRows.flatMap((row, rowIndex) => row.map((item, columnIndex) => item
          ? <article className="kana-cell" key={`${rowIndex}-${columnIndex}-${item.character}`}><span lang="ja">{item.character}</span><small>{item.romaji}</small>{item.note ? <small>{item.note}</small> : null}</article>
          : <span aria-hidden="true" className="kana-grid-gap" key={`${rowIndex}-${columnIndex}`} />))}
        </div>
      </>}
    </section>
  </main>;
}

export function PracticeScreen() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const question = getKanaQuestion(index, 'hiragana');
  const target = question.target;
  const choices = question.options;
  const activities = [
    { title: 'Vocabulary quiz', description: 'Review the words from your N5 lessons.', available: false },
    { title: 'Kana recognition', description: 'Choose the reading that matches a hiragana character.', available: true },
    { title: 'Sentence practice', description: 'Build confidence with short Japanese sentences.', available: false },
  ];
  return <PageFrame>
    <PageHeading title="Practice" subtitle="Check what you remember, without pressure." />
    <div className="content-grid content-grid-two practice-grid">{activities.map((activity) => <ContentCard className="practice-card" key={activity.title}>
      <span className="content-icon"><Sparkles aria-hidden="true" /></span><h2>{activity.title}</h2><p>{activity.description}</p>
      {activity.available ? <Link className="content-action" href="#kana-recognition">Start practice<ChevronRight aria-hidden="true" /></Link> : <button className="content-action disabled-action" disabled type="button">Coming soon</button>}
    </ContentCard>)}</div>
    <section className="content-section practice-activity" id="kana-recognition">
      <SectionTitle title="Kana recognition" detail="Pick the romaji reading for the character shown." />
      <ContentCard className="practice-question">
        <p className="kana-prompt" lang="ja">{target.character}</p>
        <div className="kana-options">{choices.map((option) => <button aria-pressed={answer === option.romaji} className={`kana-option ${answer === option.romaji ? option.romaji === target.romaji ? 'is-correct' : 'is-wrong' : ''}`} key={option.character} onClick={() => { if (!answer) setAnswer(option.romaji); }} type="button">{option.romaji}</button>)}</div>
        {answer ? <div className="kana-feedback" role="status">{answer === target.romaji ? 'Correct! よくできました' : 'Not quite. Try once more.'}{answer !== target.romaji ? <button className="text-button" onClick={() => setAnswer(null)} type="button">Try again</button> : <button className="text-button" onClick={() => { setIndex((value) => value + 1); setAnswer(null); }} type="button">Next character</button>}</div> : null}
      </ContentCard>
    </section>
  </PageFrame>;
}

type ChatMessage = { role: 'user' | 'assistant'; content: string };
const suggestions = ['Teach me a greeting', 'Explain は and が', 'Practise ordering food'];

export function SenseiScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryHistory, setRetryHistory] = useState<ChatMessage[] | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, sending]);

  async function requestReply(history: ChatMessage[]) {
    setError(null); setSending(true);
    try {
      const response = await apiRequest<{ reply: string }>('/sensei/chat', { method: 'POST', body: JSON.stringify({ level: 'N5', messages: history.slice(-12) }) });
      setMessages((current) => [...current, { role: 'assistant', content: response.reply }]);
      setRetryHistory(null);
    } catch (cause) {
      const message = cause instanceof ApiRequestError ? cause.message : 'Sakura could not respond right now. Please try again.';
      setError(message);
      setRetryHistory(history);
    } finally { setSending(false); }
  }

  async function sendMessage(value = input) {
    const content = value.trim();
    if (!content || sending) return;
    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content }];
    setMessages(nextMessages); setInput('');
    await requestReply(nextMessages);
  }

  return <PageFrame>
    <PageHeading title="Sakura Sensei" subtitle="Your patient Japanese study companion." />
    <section aria-label="Sakura Sensei chat" className="sensei-panel content-card">
      <div className="sensei-welcome"><span className="content-icon"><MessageCircle aria-hidden="true" /></span><p>こんにちは! What would you like to learn today?</p></div>
      {messages.length === 0 ? <div className="sensei-suggestions" aria-label="Suggested questions">{suggestions.map((suggestion) => <button className="suggestion-chip" key={suggestion} onClick={() => void sendMessage(suggestion)} type="button">{suggestion}</button>)}</div> : null}
      <div className="sensei-messages" aria-live="polite">{messages.map((message, index) => <p className={`sensei-message ${message.role}`} key={`${message.role}-${index}`}><span>{message.content}</span></p>)}{sending ? <p className="sensei-pending" role="status">Sensei is thinking…</p> : null}<div ref={bottomRef} /></div>
      {error ? <div className="sensei-error" role="alert"><p className="inline-error">{error}</p><button className="text-button" disabled={sending} onClick={() => { if (retryHistory) void requestReply(retryHistory); }} type="button">Try again</button></div> : null}
      <form className="sensei-composer" onSubmit={(event) => { event.preventDefault(); void sendMessage(); }}>
        <label className="visually-hidden" htmlFor="sensei-message">Message Sakura Sensei</label>
        <textarea id="sensei-message" maxLength={1200} onChange={(event) => setInput(event.target.value)} placeholder="Ask a Japanese question…" value={input} />
        <button aria-label="Send message" className="auth-primary send-button" disabled={!input.trim() || sending} type="submit"><Send aria-hidden="true" /><span>Send</span></button>
      </form>
    </section>
  </PageFrame>;
}

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  async function handleLogout() {
    setLoggingOut(true);
    const confirmed = await logout();
    window.location.replace(confirmed ? '/' : '/?logout=unconfirmed');
  }
  return <PageFrame>
    <PageHeading title="Your profile" subtitle="Your account and learning details." />
    <ContentCard className="profile-card">
      <span className="content-icon"><UserRound aria-hidden="true" /></span>
      <div className="profile-details"><div><span className="profile-label">Name</span><p>{user?.name || '—'}</p></div><div><span className="profile-label">Email</span><p>{user?.email || '—'}</p></div><div><span className="profile-label">Current level</span><p><span className="content-pill">N5 · Beginner</span></p></div></div>
      <button className="auth-primary profile-logout" disabled={loggingOut} onClick={() => void handleLogout()} type="button">{loggingOut ? 'Logging out…' : 'Log out'}</button>
    </ContentCard>
  </PageFrame>;
}
