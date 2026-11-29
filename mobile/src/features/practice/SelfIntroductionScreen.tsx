import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppInput, AppText, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { usePracticeChapterStore, type SelfIntroDraft } from '@/store/practice-chapter-store';
import { useAppTheme } from '@/theme';
import { kanaToRomaji } from '@/utils/kana-to-romaji';

type IntroductionLine = { japanese: string; romaji: string; meaning: string };

function createIntroduction(draft: SelfIntroDraft): IntroductionLine[] {
  const lines: IntroductionLine[] = [{ japanese: 'こんにちは。', romaji: 'Konnichiwa.', meaning: 'Hello.' }];
  if (draft.name.trim()) lines.push({ japanese: `わたしは ${draft.name.trim()} です。`, romaji: `Watashi wa ${draft.nameReading.trim() || '[name]'} desu.`, meaning: 'I am [name].' });
  if (draft.age.trim()) lines.push({ japanese: `わたしは ${draft.age.trim()}さいです。`, romaji: `Watashi wa ${draft.age.trim()} sai desu.`, meaning: 'I am [age] years old.' });
  if (draft.country.trim()) lines.push({ japanese: `わたしは ${draft.country.trim()}じんです。`, romaji: `Watashi wa ${kanaToRomaji(draft.country.trim())} jin desu.`, meaning: 'I am from [country].' });
  if (draft.city.trim()) lines.push({ japanese: `わたしは ${draft.city.trim()}に すんでいます。`, romaji: `Watashi wa ${kanaToRomaji(draft.city.trim())} ni sunde imasu.`, meaning: 'I live in [city].' });
  if (draft.occupation.trim()) lines.push({ japanese: `わたしは ${draft.occupation.trim()}です。`, romaji: `Watashi wa ${kanaToRomaji(draft.occupation.trim())} desu.`, meaning: 'I am a [student / occupation].' });
  if (draft.hobby.trim()) lines.push({ japanese: `しゅみは ${draft.hobby.trim()}です。`, romaji: `Shumi wa ${kanaToRomaji(draft.hobby.trim())} desu.`, meaning: 'My hobby is [hobby].' });
  if (draft.favorite.trim()) lines.push({ japanese: `すきなものは ${draft.favorite.trim()}です。`, romaji: `Suki na mono wa ${kanaToRomaji(draft.favorite.trim())} desu.`, meaning: 'My favourite thing is [favourite].' });
  if (draft.languages.trim()) lines.push({ japanese: `わたしは ${draft.languages.trim()}を はなします。`, romaji: `Watashi wa ${kanaToRomaji(draft.languages.trim())} o hanashimasu.`, meaning: 'I speak [languages].' });
  lines.push({ japanese: 'よろしくおねがいします。', romaji: 'Yoroshiku onegaishimasu.', meaning: 'It is a pleasure to meet you.' });
  return lines;
}

const challenges = [
  { id: 'intro-greeting', title: 'Say hello', prompt: 'Greet Sakura with こんにちは, then say your name.' },
  { id: 'intro-basics', title: 'Share two details', prompt: 'Introduce your name and one other detail without rushing.' },
  { id: 'intro-no-peeking', title: 'Speak without looking', prompt: 'Hide the written introduction, then give your introduction from memory.' },
];

export default function SelfIntroductionScreen() {
  const theme = useAppTheme();
  const draft = usePracticeChapterStore((state) => state.introDraft);
  const savedIntro = usePracticeChapterStore((state) => state.savedIntro);
  const loaded = usePracticeChapterStore((state) => state.hasLoaded);
  const load = usePracticeChapterStore((state) => state.load);
  const updateDraft = usePracticeChapterStore((state) => state.updateIntroDraft);
  const saveIntroduction = usePracticeChapterStore((state) => state.saveIntroduction);
  const completedChallenges = usePracticeChapterStore((state) => state.completedChallenges);
  const completeChallenge = usePracticeChapterStore((state) => state.completeChallenge);
  const [showText, setShowText] = useState(true);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [ageError, setAgeError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const lines = useMemo(() => createIntroduction(draft), [draft]);
  const saved = savedIntro !== null && JSON.stringify(savedIntro) === JSON.stringify(draft);

  useEffect(() => { void load(); }, [load]);

  async function save() {
    setSaveError(null);
    setAgeError(null);
    if (!draft.name.trim()) {
      setSaveError('Add your name in Japanese or Katakana before saving.');
      return;
    }
    if (draft.age.trim() && (!/^\d{1,3}$/.test(draft.age.trim()) || Number(draft.age) < 1 || Number(draft.age) > 120)) {
      setAgeError('Enter an age from 1 to 120, or leave this optional field blank.');
      return;
    }
    setSaving(true);
    try {
      await saveIntroduction();
    } catch {
      setSaveError('KANORA could not save this on your device. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  const fields: { key: keyof SelfIntroDraft; label: string; placeholder: string; hint: string; keyboardType?: 'number-pad' }[] = [
    { key: 'name', label: 'Name in Japanese', placeholder: 'e.g. パヴィ', hint: 'Use kana or Katakana for the clearest audio.' },
    { key: 'nameReading', label: 'Name pronunciation (romaji)', placeholder: 'e.g. Pavithra', hint: 'This helps you read your name aloud.' },
    { key: 'age', label: 'Age (optional)', placeholder: 'e.g. 18', hint: 'わたしは 18さいです。', keyboardType: 'number-pad' },
    { key: 'country', label: 'Country / nationality (optional)', placeholder: 'e.g. インド', hint: 'Enter a country in Japanese; じん will be added.' },
    { key: 'city', label: 'City or hometown (optional)', placeholder: 'e.g. チェンナイ', hint: 'Enter your city in Japanese kana.' },
    { key: 'occupation', label: 'Student or occupation (optional)', placeholder: 'e.g. がくせい', hint: 'Example: わたしは がくせいです。' },
    { key: 'hobby', label: 'Hobby (optional)', placeholder: 'e.g. おんがく', hint: 'Add the activity or hobby in Japanese.' },
    { key: 'favorite', label: 'Favourite thing (optional)', placeholder: 'e.g. ねこ', hint: 'A food, place, book, or other favourite.' },
    { key: 'languages', label: 'Languages you speak (optional)', placeholder: 'e.g. えいごと にほんご', hint: 'Use と between two languages.' },
  ];

  return (
    <ScreenContainer scrollable keyboardAware contentContainerStyle={styles.content}>
      <AppHeader title="Self Introduction Practice" subtitle="自己紹介 · Build a friendly introduction one sentence at a time." backFallback="/(tabs)/practice" />
      <AppCard variant="flat" style={styles.infoCard}>
        <AppText variant="heading3">Your own words, your own pace</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Fill only the details you want to share. Japanese text-to-speech can play each sentence; microphone recognition and automatic pronunciation feedback are not connected in this app yet.</AppText>
      </AppCard>

      <AppCard style={styles.formCard}>
        <AppText variant="heading3">Create your introduction</AppText>
        {fields.map((field) => <View key={field.key} style={styles.field}>
          <AppInput
            label={field.label}
            value={draft[field.key]}
            onChangeText={(value) => updateDraft({ [field.key]: value })}
            placeholder={field.placeholder}
            keyboardType={field.keyboardType ?? 'default'}
            maxLength={field.key === 'age' ? 3 : field.key === 'nameReading' ? 40 : 60}
            autoCapitalize="none"
            accessibilityHint={field.hint}
            error={field.key === 'age' ? ageError ?? undefined : undefined}
          />
          <AppText variant="caption" tone={theme.secondaryText}>{field.hint}</AppText>
        </View>)}
        {saveError ? <AppText variant="bodySmall" tone={theme.error} accessibilityRole="alert">{saveError}</AppText> : null}
        {saved ? <AppText variant="bodySmall" tone={theme.success}>Saved on this device. KANORA does not send it to a server.</AppText> : null}
        <AppButton label={saving ? 'Saving…' : 'Save my introduction'} loading={saving} disabled={!loaded} onPress={() => void save()} />
      </AppCard>

      <AppCard style={styles.introCard}>
        <View style={styles.sectionHeading}>
          <View style={styles.copy}><AppText variant="heading3">Your introduction</AppText><AppText variant="bodySmall" tone={theme.secondaryText}>{lines.length} sentences · optional details are left out</AppText></View>
          <SpeakJapaneseButton text={lines.map((line) => line.japanese).join(' ')} label="complete self introduction" />
        </View>
        {!showText ? <View style={[styles.hiddenPrompt, { backgroundColor: theme.surfaceSecondary }]}>
          <AppText variant="heading3">Your text is hidden</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Try your introduction from memory, then reveal it to review.</AppText>
          <AppButton label="Reveal my introduction" variant="outline" onPress={() => setShowText(true)} />
        </View> : lines.map((line, index) => <View key={`${line.japanese}-${index}`} style={[styles.line, { borderBottomColor: theme.border }]}>
          <View style={styles.lineCopy}>
            <AppText variant="heading3">{line.japanese}</AppText>
            <AppText variant="bodySmall" tone={theme.primaryDark}>{line.romaji}</AppText>
            <AppText variant="caption" tone={theme.secondaryText}>{line.meaning}</AppText>
          </View>
          <SpeakJapaneseButton text={line.japanese} label={`sentence ${index + 1}`} />
        </View>)}
        {showText ? <AppButton label="Practise without looking" variant="outline" onPress={() => setShowText(false)} /> : null}
      </AppCard>

      <AppCard variant="flat" style={styles.challengeCard}>
        <AppText variant="heading3">Beginner speaking challenges</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Say each prompt aloud yourself. KANORA can’t listen to or score your speech yet, so completion is self-checked.</AppText>
        {challenges.map((challenge) => {
          const complete = completedChallenges.includes(challenge.id);
          return <View key={challenge.id} style={[styles.challenge, { borderColor: theme.border, backgroundColor: theme.surface }]}>
            <AppText variant="subheading">{challenge.title}{complete ? ' · done' : ''}</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{challenge.prompt}</AppText>
            <AppButton label={complete ? 'Practised ✓' : 'I practised this'} size="small" variant={complete ? 'secondary' : 'outline'} onPress={() => completeChallenge(challenge.id)} />
          </View>;
        })}
      </AppCard>

      <AppCard style={styles.senseiCard}>
        <AppText variant="heading3">A mock introduction with Sakura</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>This is a prepared practice dialogue, not a live AI conversation. Listen to the prompt, then answer aloud.</AppText>
        {[
          { question: 'おなまえは なんですか。', reading: 'Onamae wa nan desu ka?', meaning: 'What is your name?', answer: draft.name.trim() ? `わたしは ${draft.name.trim()} です。` : 'わたしは ___ です。', answerReading: draft.nameReading.trim() ? `Watashi wa ${draft.nameReading.trim()} desu.` : 'Watashi wa [name] desu.' },
          { question: 'どちらから きましたか。', reading: 'Dochira kara kimashita ka?', meaning: 'Where are you from?', answer: draft.country.trim() ? `${draft.country.trim()}から きました。` : '___から きました。', answerReading: draft.country.trim() ? `${draft.country.trim()} kara kimashita.` : '[country] kara kimashita.' },
          { question: 'しゅみは なんですか。', reading: 'Shumi wa nan desu ka?', meaning: 'What is your hobby?', answer: draft.hobby.trim() ? `しゅみは ${draft.hobby.trim()}です。` : 'しゅみは ___ です。', answerReading: draft.hobby.trim() ? `Shumi wa ${draft.hobby.trim()} desu.` : 'Shumi wa [hobby] desu.' },
        ].map((turn, index) => <View key={turn.question} style={styles.dialogueLine}>
          <View style={styles.lineCopy}>
            <AppText variant="caption" tone={theme.primaryDark}>SAKURA · SAMPLE PROMPT {index + 1}</AppText>
            <AppText variant="heading3">{turn.question}</AppText>
            <AppText variant="caption" tone={theme.secondaryText}>{turn.reading} · {turn.meaning}</AppText>
            <AppText variant="caption" tone={theme.success}>SAMPLE ANSWER</AppText>
            <AppText variant="heading3">{turn.answer}</AppText>
            <AppText variant="caption" tone={theme.secondaryText}>{turn.answerReading}</AppText>
          </View>
          <SpeakJapaneseButton text={`${turn.question} ${turn.answer}`} label={`sample dialogue ${index + 1}`} />
        </View>)}
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { gap: Spacing.md, paddingBottom: Spacing.xxxl },
  infoCard: { gap: Spacing.sm },
  formCard: { gap: Spacing.md },
  field: { gap: Spacing.xs },
  introCard: { gap: Spacing.md },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  copy: { flex: 1, gap: Spacing.xs },
  line: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.md, borderBottomWidth: StyleSheet.hairlineWidth },
  lineCopy: { flex: 1, gap: Spacing.xs },
  hiddenPrompt: { gap: Spacing.md, padding: Spacing.md, borderRadius: BorderRadius.md },
  challengeCard: { gap: Spacing.md },
  challenge: { gap: Spacing.sm, borderWidth: 1, borderRadius: BorderRadius.md, padding: Spacing.md },
  senseiCard: { gap: Spacing.md },
  dialogueLine: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#F0E5E9', paddingVertical: Spacing.md },
});
