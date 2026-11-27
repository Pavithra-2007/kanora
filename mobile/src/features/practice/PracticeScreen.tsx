import { Link } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { hiraganaMicroLessons } from '@/features/kana/micro-lessons';
import { useKanaProgressStore } from '@/store/kana-progress-store';
import { useAppTheme } from '@/theme';

export default function PracticeScreen() {
  const theme = useAppTheme();
  const progress = useKanaProgressStore((state) => state.progress);
  const hasLoaded = useKanaProgressStore((state) => state.hasLoaded);
  const load = useKanaProgressStore((state) => state.load);
  useEffect(() => { void load(); }, [load]);

  const nextUnit = hiraganaMicroLessons.find((unit) => !progress.hiragana.unitProgress[unit.id]?.completed) ?? hiraganaMicroLessons[0];
  const completed = hiraganaMicroLessons.filter((unit) => progress.hiragana.unitProgress[unit.id]?.completed).length;

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppHeader title="Practice center" subtitle="Short, focused activities built from your Japanese learning path." />
      <AppText variant="heading3">Featured chapters</AppText>
      <AppCard style={styles.chapterCard}>
        <View style={[styles.glyph, { backgroundColor: theme.primarySoft }]}><AppText variant="heading2" tone={theme.primaryDark}>自己</AppText></View>
        <View style={styles.copy}>
          <AppText variant="heading3">Self Introduction Practice</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Build, hear, save, and practise a beginner introduction in Japanese.</AppText>
        </View>
        <Link href="/practice/self-introduction" asChild><AppButton label="Open chapter" /></Link>
      </AppCard>
      <AppCard style={styles.chapterCard}>
        <View style={[styles.glyph, { backgroundColor: theme.secondarySoft }]}><AppText variant="heading2" tone={theme.accent}>文法</AppText></View>
        <View style={styles.copy}>
          <AppText variant="heading3">Japanese Grammar</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Learn 18 beginner grammar points with examples, audio, exercises, and saved scores.</AppText>
        </View>
        <Link href="/practice/grammar/index" asChild><AppButton label="Explore grammar" variant="outline" /></Link>
      </AppCard>
      <AppCard style={styles.featureCard}>
        <View style={styles.featureHead}>
          <View style={[styles.glyph, { backgroundColor: theme.primarySoft }]}><AppText variant="heading2" tone={theme.primaryDark}>あ</AppText></View>
          <View style={styles.copy}>
            <AppText variant="caption" tone={theme.primaryDark}>YOUR NEXT REVIEW</AppText>
            <AppText variant="heading3">{hasLoaded ? nextUnit.title : 'Restoring your progress…'}</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{hasLoaded ? `${completed} of ${hiraganaMicroLessons.length} Hiragana groups completed` : 'Saved lessons will appear here.'}</AppText>
          </View>
        </View>
        <Link href={{ pathname: '/kana/[script]/lesson', params: { script: 'hiragana', unitId: nextUnit.id } }} asChild>
          <AppButton label="Study this group" />
        </Link>
        <Link href={{ pathname: '/kana/[script]/quiz', params: { script: 'hiragana' } }} asChild>
          <AppButton label="Take the Hiragana quiz" variant="outline" />
        </Link>
      </AppCard>

      <AppText variant="heading3">Choose a short practice</AppText>
      {hiraganaMicroLessons.map((unit) => {
        const unitProgress = progress.hiragana.unitProgress[unit.id];
        return <AppCard key={unit.id} variant="flat" style={styles.unitCard}>
          <View style={styles.unitCopy}>
            <AppText variant="caption" tone={theme.primaryDark}>GROUP {unit.order} {unitProgress?.completed ? '· COMPLETE' : ''}</AppText>
            <AppText variant="subheading">{unit.title}</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{unit.characters.map((character) => character.character).join('  ')}</AppText>
            {unitProgress?.attempts ? <AppText variant="caption" tone={theme.secondaryText}>{unitProgress.attempts} quiz {unitProgress.attempts === 1 ? 'attempt' : 'attempts'} · best {unitProgress.bestScore}%</AppText> : null}
          </View>
          <Link href={{ pathname: '/kana/[script]/lesson', params: { script: 'hiragana', unitId: unit.id } }} asChild><AppButton label={unitProgress?.completed ? 'Review' : 'Open'} variant="outline" size="small" /></Link>
        </AppCard>;
      })}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { gap: Spacing.md, paddingBottom: Spacing.xxxl },
  featureCard: { gap: Spacing.md },
  chapterCard: { gap: Spacing.md },
  featureHead: { flexDirection: 'row', gap: Spacing.md, alignItems: 'center' },
  glyph: { width: 64, height: 64, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, gap: Spacing.xs },
  unitCard: { flexDirection: 'row', gap: Spacing.md, alignItems: 'center' },
  unitCopy: { flex: 1, gap: Spacing.xs },
});
