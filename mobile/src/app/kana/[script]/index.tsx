import { Link, router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { AnimatedEntrance } from '@/components/common/AnimatedEntrance';
import { Spacing } from '@/constants/theme';
import { isKanaScript, kanaCharts, type KanaCell, type KanaRow } from '@/features/kana/kana-data';
import { useKanaProgressStore } from '@/store/kana-progress-store';
import { useAppTheme } from '@/theme';

const vowelLabels = ['a', 'i', 'u', 'e', 'o'];

export default function KanaChartScreen() {
  const theme = useAppTheme();
  const { script: rawScript } = useLocalSearchParams<{ script: string }>();
  const validScript = isKanaScript(rawScript);
  const progress = useKanaProgressStore((state) => state.progress);
  const hasLoaded = useKanaProgressStore((state) => state.hasLoaded);
  const load = useKanaProgressStore((state) => state.load);

  useEffect(() => {
    void load();
  }, [load]);

  if (!validScript) {
    return <ScreenContainer><AppHeader title="Kana chart not found" subtitle="Choose Hiragana or Katakana from your learning map." /></ScreenContainer>;
  }
  const chart = kanaCharts[rawScript];
  const unlocked = rawScript === 'hiragana' || progress.hiragana.quizPassed;

  if (!hasLoaded) {
    return <ScreenContainer><AppText tone={theme.secondaryText}>Restoring your learning path…</AppText></ScreenContainer>;
  }
  if (!unlocked) {
    return (
      <ScreenContainer scrollable contentContainerStyle={styles.content}>
        <AppHeader title={`${chart.title} is locked`} subtitle="Complete the Hiragana learning path to open this chart." />
        <Link href="/(tabs)/lessons" asChild><AppButton label="Back to the kana map" variant="outline" /></Link>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <Link href="/(tabs)/lessons" asChild><AppButton label="Kana learning map" variant="ghost" size="small" /></Link>
      </AnimatedEntrance>
      <AnimatedEntrance delay={45}>
        <AppHeader title={chart.title} subtitle={`${chart.chartName} · basic sounds, voiced sounds, and combinations`} />
      </AnimatedEntrance>

      <AnimatedEntrance delay={90}>
        <AppCard style={styles.introCard}>
          <AppText variant="heading3">How to read the chart</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>
            Read each row from left to right. Each character represents a sound beat. Say the sound aloud, then use the word examples below to connect it to a real word.
          </AppText>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <View style={styles.chartSection}>
          <AppText variant="heading2">Basic 46</AppText>
          <KanaColumnHeadings />
          {chart.basic.map((item) => <KanaChartRow key={item.label} row={item} />)}
          <AppCard variant="flat" style={styles.chartNote}>
            <AppText variant="bodySmall" tone={theme.secondaryText}>
              {rawScript === 'hiragana'
                ? 'を is usually the object particle and is pronounced “o”. It rarely appears inside everyday words.'
                : 'ヲ is uncommon in modern katakana words; you will most often meet it in older spellings or special writing.'}
            </AppText>
          </AppCard>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={170}>
        <View style={styles.exampleSection}>
          <AppText variant="heading2">Word examples to remember</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Say the kana, read the romaji once, then cover it and try again.</AppText>
          {chart.basic.map((item) => (
            <KanaExampleCard key={item.label} label={item.label} glyph={item.cells.find((cell) => cell !== null)?.character ?? chart.chartName} word={item.example.word} romaji={item.example.romaji} meaning={item.example.meaning} />
          ))}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={220}>
        <View style={styles.chartSection}>
          <AppText variant="heading2">Voiced sounds</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>The small marks ゛and ゜change the consonant sound.</AppText>
          <KanaColumnHeadings />
          {chart.voiced.map((item) => <KanaChartRow key={item.label} row={item} />)}
          <AppText variant="caption" tone={theme.secondaryText}>
            {rawScript === 'hiragana'
              ? 'ぢ and づ are uncommon; in everyday words they often sound like じ (ji) and ず (zu).'
              : 'ヂ and ヅ are uncommon; in everyday words they often sound like ジ (ji) and ズ (zu).'}
          </AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={260}>
        <View style={styles.exampleSection}>
          <AppText variant="heading3">More word anchors</AppText>
          {chart.voiced.map((item) => (
            <KanaExampleCard key={item.label} label={item.label} glyph={item.cells[0]?.character ?? ''} word={item.example.word} romaji={item.example.romaji} meaning={item.example.meaning} />
          ))}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={300}>
        <View style={styles.chartSection}>
          <AppText variant="heading2">Small ゃ・ゅ・ょ combinations</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>A small ゃ, ゅ, or ょ joins the previous kana into one combined sound.</AppText>
          {chart.combos.map((item) => (
            <View key={item.label} style={styles.comboRow}>
              <AppText variant="caption" tone={theme.secondaryText} style={styles.rowLabel}>{item.label}</AppText>
              <View style={styles.cells}>
                {item.cells.map((cell) => <KanaCellView key={cell.character} cell={cell} />)}
              </View>
            </View>
          ))}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={340}>
        <View style={styles.exampleSection}>
          <AppText variant="heading3">Combination examples</AppText>
          {chart.combos.map((item) => (
            <KanaExampleCard key={item.label} label={item.label} glyph={item.cells[0]?.character ?? ''} word={item.example.word} romaji={item.example.romaji} meaning={item.example.meaning} />
          ))}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={380}>
        <AppCard style={styles.finishCard}>
          <AppText variant="heading3">Ready to check your memory?</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Your 10-question quiz is separate from the chart. Score 8 or more to unlock the next map stop.</AppText>
          <AppButton
            label={progress[rawScript].chartCompleted ? 'Review the chart & take the quiz' : 'I’ve reviewed the chart · start quiz'}
            onPress={() => {
              useKanaProgressStore.getState().markChartCompleted(rawScript);
              router.push({ pathname: '/kana/[script]/quiz', params: { script: rawScript } });
            }}
          />
          <Link href="/(tabs)/characters" asChild>
            <AppButton label="Open character writing practice" variant="outline" />
          </Link>
        </AppCard>
      </AnimatedEntrance>
    </ScreenContainer>
  );
}

function KanaColumnHeadings() {
  const theme = useAppTheme();
  return (
    <View style={styles.columnHeadingRow}>
      <View style={styles.rowLabelSpace} />
      <View style={styles.cells}>
        {vowelLabels.map((label) => <AppText key={label} variant="caption" tone={theme.secondaryText} style={styles.columnHeading}>{label}</AppText>)}
      </View>
    </View>
  );
}

function KanaChartRow({ row }: { row: KanaRow }) {
  const theme = useAppTheme();
  return (
    <View style={styles.chartRow}>
      <AppText variant="caption" tone={theme.secondaryText} style={styles.rowLabel}>{row.label}</AppText>
      <View style={styles.cells}>
        {row.cells.map((cell, index) => cell
          ? <KanaCellView key={cell.character} cell={cell} />
          : <View key={`blank-${row.label}-${index}`} style={styles.emptyCell} />)}
      </View>
    </View>
  );
}

function KanaCellView({ cell }: { cell: KanaCell }) {
  const theme = useAppTheme();
  return (
    <View style={[styles.kanaCell, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <AppText variant="subheading" style={styles.kanaCharacter}>{cell.character}</AppText>
      <AppText variant="caption" tone={theme.secondaryText} style={styles.romaji}>{cell.romaji}</AppText>
    </View>
  );
}

function KanaExampleCard({ label, glyph, word, romaji, meaning }: { label: string; glyph: string; word: string; romaji: string; meaning: string }) {
  const theme = useAppTheme();
  return (
    <AppCard variant="flat" style={styles.exampleCard}>
      <View style={[styles.exampleGlyph, { backgroundColor: theme.primarySoft }]}>
        <AppText variant="subheading" tone={theme.primaryDark}>{glyph}</AppText>
      </View>
      <View style={styles.exampleCopy}>
        <AppText variant="caption" tone={theme.primaryDark}>{label}</AppText>
        <AppText variant="subheading">{word}</AppText>
        <AppText variant="caption" tone={theme.secondaryText}>{romaji} · {meaning}</AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.lg },
  introCard: { gap: Spacing.sm },
  chartSection: { gap: Spacing.sm },
  chartNote: { padding: Spacing.md },
  columnHeadingRow: { flexDirection: 'row', gap: Spacing.xs, paddingHorizontal: Spacing.xs },
  rowLabelSpace: { width: 58 },
  columnHeading: { flex: 1, textAlign: 'center', textTransform: 'uppercase' },
  chartRow: { gap: Spacing.xs },
  rowLabel: { fontWeight: '600', paddingLeft: Spacing.xs },
  cells: { flexDirection: 'row', gap: Spacing.xs },
  kanaCell: { flex: 1, minHeight: 58, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 1 },
  kanaCharacter: { fontSize: 22, lineHeight: 28 },
  romaji: { fontSize: 10, lineHeight: 13 },
  emptyCell: { flex: 1, minHeight: 58 },
  exampleSection: { gap: Spacing.sm },
  exampleCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  exampleGlyph: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  exampleCopy: { flex: 1, gap: 2 },
  comboRow: { gap: Spacing.xs },
  finishCard: { gap: Spacing.md, marginTop: Spacing.sm },
});
