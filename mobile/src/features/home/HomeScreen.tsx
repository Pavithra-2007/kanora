import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

import { AppButton } from '@/components/common';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { colors } from '@/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.hero}>
          <ThemedText style={styles.eyebrow}>YOUR JAPANESE JOURNEY</ThemedText>
          <ThemedText type="title" style={styles.title}>
            こんにちは
          </ThemedText>
          <ThemedText type="subtitle" style={styles.brand}>KANORA</ThemedText>
          <ThemedText style={styles.description}>
            Learn Japanese one small step at a time, from your first kana to JLPT N1.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.card}>
          <ThemedText style={styles.cardEyebrow}>A FRIENDLY PLACE TO BEGIN</ThemedText>
          <ThemedText type="subtitle" style={styles.cardTitle}>
            Start with the basics
          </ThemedText>
          <ThemedText style={styles.cardDescription}>
            Kana, useful words, listening, and practice will come together in your learning path.
          </ThemedText>
          <ThemedView style={styles.levelPill}>
            <ThemedText style={styles.levelText}>JLPT N5  <ThemedText style={styles.arrow}>→</ThemedText>  N1</ThemedText>
          </ThemedView>
        </ThemedView>
        <Link href="/profile" asChild>
          <AppButton label="View profile" variant="outline" />
        </Link>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 36,
    gap: 28,
  },
  hero: {
    backgroundColor: 'transparent',
    gap: 12,
    paddingTop: 36,
    paddingBottom: 28,
  },
  eyebrow: { color: colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  title: {
    color: colors.primary,
    fontSize: 58,
    lineHeight: 70,
  },
  brand: { color: colors.text, fontSize: 32, fontWeight: '700', letterSpacing: 4, lineHeight: 40 },
  description: { color: colors.muted, fontSize: 17, lineHeight: 27, maxWidth: 390 },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 28,
    padding: 24,
    gap: 14,
    shadowColor: colors.text,
    shadowOpacity: 0.05,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  cardEyebrow: { color: colors.primary, fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  cardTitle: { color: colors.text, fontSize: 26, lineHeight: 34 },
  cardDescription: { color: colors.muted, fontSize: 15, lineHeight: 24 },
  levelPill: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: '#FFF1F4',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  levelText: { color: colors.text, fontSize: 13, fontWeight: '700', letterSpacing: 0.5 },
  arrow: { color: colors.primary, fontWeight: '700' },
});
