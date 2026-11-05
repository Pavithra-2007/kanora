import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { colors } from '@/theme';

const learningAreas = [
  { title: 'Hiragana & Katakana', detail: 'Learn the sounds and shapes of Japanese kana.', tag: 'START HERE' },
  { title: 'Words & Kanji', detail: 'Build a useful vocabulary, one review at a time.', tag: 'COMING NEXT' },
  { title: 'Listen & Speak', detail: 'Practise understanding and saying everyday phrases.', tag: 'COMING NEXT' },
];

export default function LearningPathScreen() {
  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText style={styles.eyebrow}>YOUR LEARNING PATH</ThemedText>
          <ThemedText type="subtitle" style={styles.title}>A little Japanese, every day</ThemedText>
          <ThemedText style={styles.intro}>
            Begin with the writing system, then build towards confident everyday Japanese.
          </ThemedText>

          {learningAreas.map((area, index) => (
            <ThemedView key={area.title} style={styles.card}>
              <ThemedView style={[styles.number, index > 0 && styles.numberLater]}>
                <ThemedText style={[styles.numberText, index > 0 && styles.numberTextLater]}>
                  {String(index + 1).padStart(2, '0')}
                </ThemedText>
              </ThemedView>
              <ThemedView style={styles.cardCopy}>
                <ThemedText style={styles.tag}>{area.tag}</ThemedText>
                <ThemedText type="default" style={styles.cardTitle}>{area.title}</ThemedText>
                <ThemedText style={styles.cardDetail}>{area.detail}</ThemedText>
              </ThemedView>
            </ThemedView>
          ))}

          <ThemedText style={styles.goal}>The long-term goal: JLPT N5 → N1</ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  safeArea: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  content: { padding: 24, paddingTop: 36, gap: 16 },
  eyebrow: { color: colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  title: { color: colors.text, fontSize: 30, lineHeight: 38, marginTop: 2 },
  intro: { color: colors.muted, fontSize: 16, lineHeight: 25, marginBottom: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  number: {
    width: 42,
    height: 42,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1F4',
  },
  numberLater: { backgroundColor: '#F2F7F3' },
  numberText: { color: colors.primary, fontSize: 13, fontWeight: '700' },
  numberTextLater: { color: '#70937D' },
  cardCopy: { flex: 1, gap: 5, backgroundColor: 'transparent' },
  tag: { color: colors.primary, fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
  cardTitle: { color: colors.text, fontSize: 17, fontWeight: '700' },
  cardDetail: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  goal: { color: colors.muted, fontSize: 13, textAlign: 'center', paddingTop: 8 },
});
