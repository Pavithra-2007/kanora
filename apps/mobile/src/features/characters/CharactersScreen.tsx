import { useCallback, useEffect, useMemo, useState } from 'react';
import { PanResponder, Pressable, ScrollView, StyleSheet, View, type GestureResponderEvent } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, EmptyState, ErrorState, LoadingIndicator, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { kanaCharts, type KanaScript } from '@/features/kana/kana-data';
import { hiraganaMicroLessons } from '@/features/kana/micro-lessons';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { useCharacterProgressStore } from '@/store/character-progress-store';
import { useAppTheme } from '@/theme';

type WritingEntry = { id: string; character: string; reading: string; hint: string; example: string; exampleReading: string; meaning: string; exampleLabel: string };
type ScriptTab = 'hiragana' | 'katakana' | 'kanji';
type CharacterGroup = { label: string; characters: string[] };
type Point = { x: number; y: number };

const kanjiEntries: WritingEntry[] = [
  { id: 'kanji-日', character: '日', reading: 'ひ · にち', hint: 'sun; day', example: '日本', exampleReading: 'にほん', meaning: 'Japan', exampleLabel: 'WORD EXAMPLE' },
  { id: 'kanji-月', character: '月', reading: 'つき · げつ', hint: 'moon; month', example: '月曜日', exampleReading: 'げつようび', meaning: 'Monday', exampleLabel: 'WORD EXAMPLE' },
  { id: 'kanji-人', character: '人', reading: 'ひと · じん · にん', hint: 'person', example: '日本人', exampleReading: 'にほんじん', meaning: 'Japanese person', exampleLabel: 'WORD EXAMPLE' },
  { id: 'kanji-山', character: '山', reading: 'やま · さん', hint: 'mountain', example: '山', exampleReading: 'やま', meaning: 'mountain', exampleLabel: 'WORD EXAMPLE' },
  { id: 'kanji-水', character: '水', reading: 'みず · すい', hint: 'water', example: '水曜日', exampleReading: 'すいようび', meaning: 'Wednesday', exampleLabel: 'WORD EXAMPLE' },
];

const guidedStrokes: Record<string, string[]> = {
  あ: ['Begin with the short horizontal stroke.', 'Add the longer crossing stroke and curve it down.', 'Finish with the small curved stroke on the right.'],
  い: ['Draw the left stroke downward with a gentle curve.', 'Draw the right stroke downward, ending with a small turn.'],
  う: ['Make the short mark at the top.', 'Draw the main curve from left to right.'],
  え: ['Start with the short top stroke.', 'Draw the longer lower stroke with its small turn.'],
  お: ['Draw the short horizontal stroke.', 'Add the long crossing stroke and curve.', 'Finish with the small mark on the right.'],
  ア: ['Draw the short upper stroke from left to right.', 'Draw the longer diagonal stroke down and left.'],
  イ: ['Draw the short upper stroke.', 'Draw the long stroke down and left.'],
  ウ: ['Make the small top mark.', 'Draw the short top line.', 'Finish with the wide curved stroke.'],
  エ: ['Draw the top horizontal stroke.', 'Draw the center vertical stroke.', 'Draw the bottom horizontal stroke.'],
  オ: ['Draw the top horizontal stroke.', 'Draw the vertical stroke through it.', 'Finish with the lower diagonal stroke.'],
  日: ['Draw the left vertical stroke.', 'Add the top line and right side in one stroke.', 'Draw the inner horizontal line.', 'Close with the bottom horizontal stroke.'],
  月: ['Draw the left side and lower curve.', 'Draw the top and right side.', 'Add the upper inner line.', 'Add the lower inner line.'],
  人: ['Draw the left-falling stroke.', 'Draw the right-falling stroke.'],
  山: ['Draw the left vertical stroke.', 'Draw the center vertical stroke and turn across the bottom.', 'Draw the right vertical stroke.'],
  水: ['Draw the center vertical stroke and hook.', 'Add the left-falling stroke.', 'Add the right-falling stroke.', 'Finish with the lower right-falling stroke.'],
};

function getKanaEntries(script: KanaScript): WritingEntry[] {
  const chart = kanaCharts[script];
  const lessonCharacters = script === 'hiragana' ? hiraganaMicroLessons.flatMap((unit) => unit.characters) : [];
  return [...chart.basic, ...chart.voiced, ...chart.combos].flatMap((row) => row.cells.flatMap((cell) => {
    if (!cell) return [];
    const lookupCharacter = script === 'katakana' ? String.fromCodePoint(cell.character.codePointAt(0)! - 0x60) : cell.character;
    const lesson = lessonCharacters.find((item) => item.character === lookupCharacter);
    const groupWord = script === 'katakana'
      ? row.example.word.replace(/[\u3041-\u3096]/g, (character) => String.fromCodePoint(character.codePointAt(0)! + 0x60))
      : row.example.word;
    return [{
      id: `${script}-${cell.character}`,
      character: cell.character,
      reading: cell.romaji,
      hint: lesson?.pronunciationHint ?? `Say “${cell.romaji}” clearly as one Japanese sound.`,
      example: lesson ? (script === 'katakana' ? lesson.example.text.replace(/[\u3041-\u3096]/g, (character) => String.fromCodePoint(character.codePointAt(0)! + 0x60)) : lesson.example.text) : groupWord,
      exampleReading: lesson?.example.romaji ?? row.example.romaji,
      meaning: lesson?.example.meaning ?? row.example.meaning,
      exampleLabel: lesson ? 'WORD EXAMPLE' : 'GROUP WORD EXAMPLE',
    }];
  }));
}

function getCharacterGroups(script: ScriptTab): CharacterGroup[] {
  if (script === 'kanji') return [{ label: 'Everyday basics', characters: kanjiEntries.map((entry) => entry.character) }];
  const chart = kanaCharts[script];
  return [
    ...chart.basic.map((row) => ({ label: row.label, characters: row.cells.flatMap((cell) => cell ? [cell.character] : []) })),
    ...chart.voiced.map((row) => ({ label: row.label, characters: row.cells.flatMap((cell) => cell ? [cell.character] : []) })),
    ...chart.combos.map((row) => ({ label: row.label, characters: row.cells.map((cell) => cell.character) })),
  ];
}

export default function CharactersScreen() {
  const theme = useAppTheme();
  const learned = useCharacterProgressStore((state) => state.learned);
  const progressLoaded = useCharacterProgressStore((state) => state.hasLoaded);
  const loadProgress = useCharacterProgressStore((state) => state.load);
  const toggleLearned = useCharacterProgressStore((state) => state.toggleLearned);
  const [script, setScript] = useState<ScriptTab>('hiragana');
  const [groupLabel, setGroupLabel] = useState('Vowels');
  const [selectedId, setSelectedId] = useState('hiragana-あ');
  const [step, setStep] = useState(0);
  const [points, setPoints] = useState<Point[]>([]);
  const [strokeBreaks, setStrokeBreaks] = useState<number[]>([]);
  const [loadError, setLoadError] = useState(false);
  const entries = useMemo(() => script === 'kanji' ? kanjiEntries : getKanaEntries(script), [script]);
  const groups = useMemo(() => getCharacterGroups(script), [script]);
  const selectedGroup = groups.find((group) => group.label === groupLabel) ?? groups[0];
  const visibleEntries = entries.filter((entry) => selectedGroup?.characters.includes(entry.character));
  const selected = entries.find((entry) => entry.id === selectedId) ?? entries[0];
  const guide = guidedStrokes[selected.character] ?? [];
  const characterLearned = learned.includes(selected.id);

  const retryProgress = useCallback(() => {
    setLoadError(false);
    void loadProgress().catch(() => setLoadError(true));
  }, [loadProgress]);
  useEffect(() => { void loadProgress().catch(() => setLoadError(true)); }, [loadProgress]);
  const pushPoint = useCallback((event: GestureResponderEvent) => {
    const { locationX, locationY } = event.nativeEvent;
    setPoints((current) => [...current, { x: locationX, y: locationY }]);
  }, []);
  const panResponder = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (event) => { setStrokeBreaks((current) => [...current, points.length]); pushPoint(event); },
    onPanResponderMove: pushPoint,
  }), [points.length, pushPoint]);

  if (!selected) return <ScreenContainer><EmptyState title="No characters in this set" description="Choose another script or group to continue practising." /></ScreenContainer>;
  if (loadError) return <ScreenContainer><ErrorState description="Your saved character progress could not be loaded." onRetry={retryProgress} /></ScreenContainer>;
  if (!progressLoaded) return <ScreenContainer><LoadingIndicator label="Loading your character practice…" /></ScreenContainer>;
  const strokeSegments = strokeBreaks.flatMap((start, index) => {
    const end = strokeBreaks[index + 1] ?? points.length;
    return points.slice(start, end).slice(1).map((point, offset) => ({ from: points[start + offset], to: point, key: `${start}-${offset}` })).filter((segment) => Boolean(segment.from));
  });

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppHeader title="Japanese characters" subtitle="Meet each character, hear its sound, then practise at your own pace." />
      <View style={styles.tabs}>
        {(['hiragana', 'katakana', 'kanji'] as const).map((item) => (
          <Pressable key={item} accessibilityRole="tab" accessibilityState={{ selected: script === item }} onPress={() => {
            setScript(item);
            setGroupLabel(item === 'kanji' ? 'Everyday basics' : 'Vowels');
            setSelectedId(item === 'kanji' ? kanjiEntries[0].id : `${item}-${item === 'hiragana' ? 'あ' : 'ア'}`);
            setStep(0); setPoints([]); setStrokeBreaks([]);
          }} style={[styles.tab, { backgroundColor: script === item ? theme.primarySoft : theme.surface, borderColor: script === item ? theme.primary : theme.border }]}>
            <AppText variant="button" tone={script === item ? theme.primaryDark : theme.secondaryText}>{item === 'hiragana' ? 'Hiragana' : item === 'katakana' ? 'Katakana' : 'Kanji'}</AppText>
          </Pressable>
        ))}
      </View>
      <AppCard variant="flat" style={styles.groupCard}>
        <View style={styles.groupHead}>
          <AppText variant="heading3">{selectedGroup?.label ?? 'Starter set'}</AppText>
          <AppText variant="caption" tone={theme.secondaryText}>{progressLoaded ? `${learned.length} learned` : 'Loading progress…'}</AppText>
        </View>
        {groups.length > 1 ? <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.groupChips}>
          {groups.map((item) => <Pressable key={item.label} accessibilityRole="button" accessibilityState={{ selected: groupLabel === item.label }} onPress={() => {
            setGroupLabel(item.label);
            const firstCharacter = item.characters[0];
            const firstEntry = entries.find((entry) => entry.character === firstCharacter);
            if (firstEntry) { setSelectedId(firstEntry.id); setStep(0); setPoints([]); setStrokeBreaks([]); }
          }} style={[styles.groupChip, { backgroundColor: groupLabel === item.label ? theme.primarySoft : theme.surface, borderColor: groupLabel === item.label ? theme.primary : theme.border }]}>
            <AppText variant="caption" tone={groupLabel === item.label ? theme.primaryDark : theme.secondaryText}>{item.label}</AppText>
          </Pressable>)}
        </ScrollView> : null}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.characterGrid}>
          {visibleEntries.map((entry) => {
            const active = selected.id === entry.id;
            return <Pressable key={entry.id} accessibilityRole="button" accessibilityLabel={`${entry.character}, ${entry.reading}${learned.includes(entry.id) ? ', learned' : ''}`} accessibilityState={{ selected: active }} onPress={() => { setSelectedId(entry.id); setStep(0); setPoints([]); setStrokeBreaks([]); }} style={[styles.characterTile, { backgroundColor: active ? theme.primarySoft : theme.surface, borderColor: active ? theme.primary : theme.border }]}>
              <AppText variant="heading3" tone={active ? theme.primaryDark : theme.text}>{entry.character}</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>{entry.reading.split(' · ')[0]}</AppText>
              {learned.includes(entry.id) ? <AppText variant="caption" tone={theme.success}>✓</AppText> : null}
            </Pressable>;
          })}
        </ScrollView>
      </AppCard>

      <AppCard style={styles.detailCard}>
        <View style={styles.detailTop}>
          <View style={[styles.glyphPanel, { backgroundColor: theme.surfaceSecondary }]}><AppText variant="display" tone={theme.primaryDark}>{selected.character}</AppText></View>
          <View style={styles.detailCopy}>
            <AppText variant="caption" tone={theme.primaryDark}>{script === 'kanji' ? 'KANJI' : script.toUpperCase()}</AppText>
            <AppText variant="heading2">{selected.reading}</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{selected.hint}</AppText>
          </View>
          <SpeakJapaneseButton text={selected.character} label={selected.character} />
        </View>
        <View style={[styles.exampleBox, { backgroundColor: theme.surfaceSecondary }]}>
          <AppText variant="caption" tone={theme.primaryDark}>{selected.exampleLabel}</AppText>
          <AppText variant="heading3">{selected.example}</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>{selected.exampleReading} · {selected.meaning}</AppText>
          <SpeakJapaneseButton text={selected.example} label={selected.example} />
        </View>
      </AppCard>

      <AppCard variant="flat" style={styles.guideCard}>
        <View style={styles.groupHead}>
          <View style={styles.detailCopy}><AppText variant="heading3">Writing guide</AppText><AppText variant="caption" tone={theme.secondaryText}>{guide.length ? `${guide.length} strokes · step by step` : 'Trace practice available'}</AppText></View>
          {guide.length ? <AppText variant="caption" tone={theme.primaryDark}>STEP {Math.min(step + 1, guide.length)} / {guide.length}</AppText> : null}
        </View>
        {guide.length ? <>
          <View style={[styles.stepPreview, { borderColor: theme.border, backgroundColor: theme.surface }]}>
            <AppText variant="display" tone={theme.primarySoft} style={styles.ghostGlyph}>{selected.character}</AppText>
            <View style={[styles.stepBadge, { backgroundColor: theme.primarySoft }]}><AppText variant="button" tone={theme.primaryDark}>{step + 1}</AppText></View>
            <AppText variant="bodyMedium" style={styles.stepText}>{guide[step]}</AppText>
          </View>
          <View style={styles.stepActions}>
            <AppButton label="Previous" variant="outline" size="small" disabled={step === 0} onPress={() => setStep((value) => Math.max(0, value - 1))} />
            <AppButton label={step === guide.length - 1 ? 'Start again' : 'Next stroke'} size="small" onPress={() => setStep((value) => value === guide.length - 1 ? 0 : value + 1)} />
          </View>
        </> : <AppText variant="bodySmall" tone={theme.secondaryText}>A step-by-step guide for this character is still being prepared. You can use the tracing pad below.</AppText>}
        <AppText variant="caption" tone={theme.secondaryText}>Follow the numbered stroke directions in order. Guides cover the starter set; more are being prepared.</AppText>
      </AppCard>

      <AppCard style={styles.practiceCard}>
        <View style={styles.groupHead}>
          <View style={styles.detailCopy}><AppText variant="heading3">Your tracing pad</AppText><AppText variant="caption" tone={theme.secondaryText}>Draw with a finger or stylus</AppText></View>
          <Pressable accessibilityRole="button" accessibilityLabel="Clear drawing and retry" onPress={() => { setPoints([]); setStrokeBreaks([]); }} style={styles.clearButton}><AppText variant="button" tone={theme.primaryDark}>Clear</AppText></Pressable>
        </View>
        <View {...panResponder.panHandlers} style={[styles.drawArea, { borderColor: theme.border, backgroundColor: theme.surfaceSecondary }]}>
          <AppText variant="display" tone={theme.border} style={styles.traceGuide}>{selected.character}</AppText>
          {strokeSegments.map(({ from, to, key }) => {
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx);
            return <View key={key} pointerEvents="none" style={[styles.inkStroke, { backgroundColor: theme.primaryDark, left: (from.x + to.x - length) / 2, top: (from.y + to.y - 5) / 2, width: length, transform: [{ rotate: `${angle}rad` }] }]} />;
          })}
          {!points.length ? <AppText variant="caption" tone={theme.secondaryText} style={styles.drawPrompt}>Trace over the guide character</AppText> : null}
        </View>
        <AppText variant="caption" tone={theme.secondaryText}>This pad lets you practise the shape; it does not grade stroke accuracy yet.</AppText>
        <AppButton label={characterLearned ? 'Learned · tap to undo' : 'Mark as learned'} variant={characterLearned ? 'secondary' : 'primary'} disabled={!progressLoaded} onPress={() => toggleLearned(selected.id)} />
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { gap: Spacing.md, paddingBottom: Spacing.xxxl },
  tabs: { flexDirection: 'row', gap: Spacing.xs },
  tab: { flex: 1, minHeight: 48, borderRadius: BorderRadius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xs },
  groupCard: { gap: Spacing.sm },
  groupChips: { gap: Spacing.xs },
  groupChip: { minHeight: 44, borderWidth: 1, borderRadius: BorderRadius.pill, paddingHorizontal: Spacing.md, alignItems: 'center', justifyContent: 'center' },
  groupHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.sm },
  characterGrid: { gap: Spacing.xs, paddingVertical: Spacing.xs },
  characterTile: { width: 64, minHeight: 78, borderWidth: 1, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center', gap: 2 },
  detailCard: { gap: Spacing.md },
  detailTop: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  detailCopy: { flex: 1, gap: Spacing.xs },
  glyphPanel: { width: 96, height: 96, borderRadius: BorderRadius.lg, alignItems: 'center', justifyContent: 'center' },
  exampleBox: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: Spacing.xs, padding: Spacing.md, borderRadius: BorderRadius.md },
  guideCard: { gap: Spacing.md },
  stepPreview: { minHeight: 128, borderWidth: 1, borderRadius: BorderRadius.md, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, overflow: 'hidden' },
  ghostGlyph: { position: 'absolute', right: Spacing.sm, opacity: 0.3 },
  stepBadge: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  stepText: { flex: 1 },
  stepActions: { flexDirection: 'row', gap: Spacing.sm },
  practiceCard: { gap: Spacing.md },
  clearButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  drawArea: { height: 210, borderWidth: 1, borderRadius: BorderRadius.md, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  traceGuide: { position: 'absolute', opacity: 0.25 },
  drawPrompt: { position: 'absolute', bottom: Spacing.sm },
  inkStroke: { position: 'absolute', height: 5, borderRadius: 3 },
});
