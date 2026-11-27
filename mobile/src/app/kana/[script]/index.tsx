import { Link, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { AnimatedEntrance } from '@/components/common/AnimatedEntrance';
import { BorderRadius, Spacing } from '@/constants/theme';
import { isKanaScript, kanaCharts, type KanaCell, type KanaRow } from '@/features/kana/kana-data';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { useKanaProgressStore } from '@/store/kana-progress-store';
import { useAppTheme } from '@/theme';

const vowelLabels = ['a', 'i', 'u', 'e', 'o'];

export default function KanaChartScreen() {
  const theme = useAppTheme();
  const [selectedCell, setSelectedCell] = useState<KanaCell | null>(null);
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
  const chartRows = [...chart.basic, ...chart.voiced, ...chart.combos];
  const selectedRow = selectedCell ? chartRows.find((row) => row.cells.some((cell) => cell?.character === selectedCell.character)) : undefined;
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
              Tap a character to select it, hear its pronunciation, and connect it to a word example. Each character represents a sound beat.
          </AppText>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <View style={styles.chartSection}>
          <AppText variant="heading2">Basic 46</AppText>
          <KanaColumnHeadings />
          {chart.basic.map((item) => <KanaChartRow key={item.label} row={item} selected={selectedCell?.character} onSelect={setSelectedCell} />)}
          <AppCard variant="flat" style={styles.chartNote}>
            <AppText variant="bodySmall" tone={theme.secondaryText}>
              {rawScript === 'hiragana'
                ? 'を is usually the object particle and is pronounced “o”. It rarely appears inside everyday words.'
                : 'ヲ is uncommon in modern katakana words; you will most often meet it in older spellings or special writing.'}
            </AppText>
          </AppCard>
        </View>
      </AnimatedEntrance>

      {selectedCell && selectedRow ? <AppCard variant="flat" style={styles.selectedCard}>
        <View style={styles.selectedHead}>
          <View style={[styles.exampleGlyph, { backgroundColor: theme.primarySoft }]}><AppText variant="subheading" tone={theme.primaryDark}>{selectedCell.character}</AppText></View>
          <View style={styles.selectedCopy}><AppText variant="caption" tone={theme.primaryDark}>SELECTED · {selectedCell.romaji.toUpperCase()}</AppText><AppText variant="subheading">{selectedRow.example.word}</AppText><AppText variant="caption" tone={theme.secondaryText}>{selectedRow.example.romaji} · {selectedRow.example.meaning}</AppText></View>
          <SpeakJapaneseButton text={selectedCell.character} label={`${selectedCell.character} (${selectedCell.romaji})`} />
        </View>
        <View style={styles.selectedWord}><AppText variant="caption" tone={theme.secondaryText}>WORD PRONUNCIATION</AppText><SpeakJapaneseButton text={selectedRow.example.word} label={selectedRow.example.word} /></View>
      </AppCard> : null}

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
          {chart.voiced.map((item) => <KanaChartRow key={item.label} row={item} selected={selectedCell?.character} onSelect={setSelectedCell} />)}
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
                {item.cells.map((cell) => <KanaCellView key={cell.character} cell={cell} selected={selectedCell?.character === cell.character} onSelect={setSelectedCell} />)}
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

function KanaChartRow({ row, selected, onSelect }: { row: KanaRow; selected?: string; onSelect: (cell: KanaCell) => void }) {
  const theme = useAppTheme();
  return (
    <View style={styles.chartRow}>
      <AppText variant="caption" tone={theme.secondaryText} style={styles.rowLabel}>{row.label}</AppText>
      <View style={styles.cells}>
        {row.cells.map((cell, index) => cell
          ? <KanaCellView key={cell.character} cell={cell} selected={selected === cell.character} onSelect={onSelect} />
          : <View key={`blank-${row.label}-${index}`} style={styles.emptyCell} />)}
      </View>
    </View>
  );
}

function KanaCellView({ cell, selected, onSelect }: { cell: KanaCell; selected: boolean; onSelect: (cell: KanaCell) => void }) {
  const theme = useAppTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${cell.character}, ${cell.romaji}. Select to view examples and listen.`} accessibilityState={{ selected }} onPress={() => onSelect(cell)} style={[styles.kanaCell, { backgroundColor: selected ? theme.primarySoft : theme.surface, borderColor: selected ? theme.primary : theme.border }]}>
      <AppText variant="subheading" style={styles.kanaCharacter}>{cell.character}</AppText>
      <AppText variant="caption" tone={theme.secondaryText} style={styles.romaji}>{cell.romaji}</AppText>
    </Pressable>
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
  selectedCard: { gap: Spacing.sm },
  selectedHead: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  selectedCopy: { flex: 1, gap: Spacing.xxs },
  selectedWord: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.sm },
  columnHeadingRow: { flexDirection: 'row', gap: Spacing.xs, paddingHorizontal: Spacing.xs },
  rowLabelSpace: { width: 58 },
  columnHeading: { flex: 1, textAlign: 'center', textTransform: 'uppercase' },
  chartRow: { gap: Spacing.xs },
  rowLabel: { fontWeight: '600', paddingLeft: Spacing.xs },
  cells: { flexDirection: 'row', gap: Spacing.xs },
  kanaCell: { flex: 1, minHeight: 62, borderWidth: 1, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center', gap: Spacing.xxs },
  kanaCharacter: { fontSize: 22, lineHeight: 28 },
  romaji: { fontSize: 12, lineHeight: 16 },
  emptyCell: { flex: 1, minHeight: 62 },
  exampleSection: { gap: Spacing.sm },
  exampleCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  exampleGlyph: { width: 42, height: 42, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center' },
  exampleCopy: { flex: 1, gap: 2 },
  comboRow: { gap: Spacing.xs },
  finishCard: { gap: Spacing.md, marginTop: Spacing.sm },
});
