import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { useAppTheme } from '@/theme';

type Level = 'Beginner' | 'Intermediate' | 'Advanced';
const practice: Record<Level, { japanese: string; reading: string; meaning: string; reply: string; replyReading: string; replyMeaning: string }> = {
  Beginner: { japanese: 'こんにちは。おなまえは？', reading: 'Konnichiwa. Onamae wa?', meaning: 'Hello. What is your name?', reply: 'パヴィです。よろしくおねがいします。', replyReading: 'Pavi desu. Yoroshiku onegaishimasu.', replyMeaning: 'I’m Pavi. Nice to meet you.' },
  Intermediate: { japanese: 'しゅうまつは何をしましたか。', reading: 'Shuumatsu wa nani o shimashita ka?', meaning: 'What did you do on the weekend?', reply: 'ともだちと映画を見に行きました。', replyReading: 'Tomodachi to eiga o mi ni ikimashita.', replyMeaning: 'I went to see a movie with a friend.' },
  Advanced: { japanese: '日本語を学ぶうえで、いちばん難しいことは何ですか。', reading: 'Nihongo o manabu ue de, ichiban muzukashii koto wa nan desu ka?', meaning: 'What is the most difficult part of learning Japanese?', reply: '自然な表現を身につけることだと思います。', replyReading: 'Shizen na hyougen o mi ni tsukeru koto da to omoimasu.', replyMeaning: 'I think it is learning to use natural expressions.' },
};

export default function SenseiScreen() {
  const theme = useAppTheme();
  const [level, setLevel] = useState<Level>('Beginner');
  const [sessionStarted, setSessionStarted] = useState(false);
  const dialogue = practice[level];

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppHeader title="Sakura Sensei" subtitle="A calm place to listen, practise, and grow your Japanese." />
      <AppCard style={styles.noticeCard}>
        <View style={[styles.noticeMark, { backgroundColor: theme.warning }]}><AppText variant="button" tone={theme.text}>!</AppText></View>
        <View style={styles.noticeCopy}>
          <AppText variant="heading3">Live AI tutoring is not connected yet</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>The current backend has no Sakura chat endpoint or AI provider, and the mobile app has no speech-recognition service. Sakura cannot listen or generate replies yet.</AppText>
        </View>
      </AppCard>

      <AppCard variant="flat" style={styles.sessionCard}>
        <View style={styles.sessionTitle}>
          <View style={[styles.sakuraBadge, { backgroundColor: theme.primarySoft }]}><AppText variant="heading2" tone={theme.primaryDark}>桜</AppText></View>
          <View style={styles.copy}><AppText variant="caption" tone={theme.primaryDark}>GUIDED PHRASE PRACTICE</AppText><AppText variant="heading3">Practise a conversation</AppText></View>
        </View>
        <AppText variant="bodySmall" tone={theme.secondaryText}>This offline sample uses prepared phrases and device Japanese text-to-speech. It is not a live call with Sakura.</AppText>
        <View style={styles.levelRow}>
          {(['Beginner', 'Intermediate', 'Advanced'] as const).map((item) => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: level === item }} onPress={() => { setLevel(item); setSessionStarted(false); }} style={[styles.levelButton, { backgroundColor: level === item ? theme.primarySoft : theme.surface, borderColor: level === item ? theme.primary : theme.border }]}><AppText variant="caption" tone={level === item ? theme.primaryDark : theme.secondaryText}>{item}</AppText></Pressable>)}
        </View>
        {!sessionStarted ? <AppButton label="Begin phrase practice" onPress={() => setSessionStarted(true)} /> : <>
          <View style={[styles.dialogue, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <AppText variant="caption" tone={theme.primaryDark}>SAKURA’S SAMPLE LINE</AppText>
            <View style={styles.phraseRow}><View style={styles.copy}><AppText variant="heading3">{dialogue.japanese}</AppText><AppText variant="caption" tone={theme.secondaryText}>{dialogue.reading} · {dialogue.meaning}</AppText></View><SpeakJapaneseButton text={dialogue.japanese} label="Sakura sample phrase" /></View>
          </View>
          <View style={[styles.dialogue, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <AppText variant="caption" tone={theme.success}>SAMPLE RESPONSE</AppText>
            <View style={styles.phraseRow}><View style={styles.copy}><AppText variant="heading3">{dialogue.reply}</AppText><AppText variant="caption" tone={theme.secondaryText}>{dialogue.replyReading} · {dialogue.replyMeaning}</AppText></View><SpeakJapaneseButton text={dialogue.reply} label="Sample response" /></View>
          </View>
          <AppButton label="Choose another level" variant="outline" onPress={() => setSessionStarted(false)} />
        </>}
      </AppCard>

      <AppCard variant="flat" style={styles.nextCard}>
        <AppText variant="heading3">Keep learning with KANORA</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Review beginner lessons while Sakura’s AI and voice connection are being built.</AppText>
        <Link href="/(tabs)/lessons" asChild><AppButton label="Open your lessons" variant="outline" /></Link>
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { gap: Spacing.md, paddingBottom: Spacing.xxxl },
  noticeCard: { flexDirection: 'row', gap: Spacing.md, backgroundColor: '#FFF6E9' },
  noticeMark: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  noticeCopy: { flex: 1, gap: Spacing.xs },
  sessionCard: { gap: Spacing.md },
  sessionTitle: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  sakuraBadge: { width: 56, height: 56, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, gap: Spacing.xs },
  levelRow: { flexDirection: 'row', gap: Spacing.xs },
  levelButton: { flex: 1, minHeight: 44, borderRadius: BorderRadius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xs },
  dialogue: { borderWidth: 1, borderRadius: BorderRadius.md, padding: Spacing.md, gap: Spacing.sm },
  phraseRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  nextCard: { gap: Spacing.md },
});
