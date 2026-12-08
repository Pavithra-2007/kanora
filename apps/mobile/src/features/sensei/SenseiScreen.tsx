import { useMutation } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance, type TextInputKeyPressEvent } from 'react-native';

import { AppButton, AppCard, AppHeader, AppInput, AppText, LoadingIndicator, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { useLearningPreferencesStore, type JlptLevel } from '@/store/learning-preferences-store';
import { useAppTheme } from '@/theme';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { getSenseiErrorMessage, sendSenseiMessage, type SenseiLevel, type SenseiMessage } from '@/services/sensei-api';
import { isSpeechRecognitionAvailable, startSpeechRecognition } from '@/services/speech-recognition';

type ChatMessage = SenseiMessage & { id: string };
type VoiceLanguage = 'en-US' | 'ja-JP';

const greeting: ChatMessage = {
  id: 'sakura-welcome',
  role: 'assistant',
  content: 'こんにちは！ I’m Sakura, your Japanese practice partner. Ask in English or Japanese, and we’ll work through it together.',
};
const levelLabels: Record<JlptLevel, string> = {
  N5: 'Beginner',
  N4: 'Elementary',
  N3: 'Intermediate',
  N2: 'Upper-intermediate',
  N1: 'Advanced',
};
const suggestedPrompts = [
  'Explain は and が with simple examples.',
  'How do I say “I’m learning Japanese”?',
  'Correct this: わたしは学生です。',
  'Practise ordering tea with me.',
];

function japaneseSpeechText(content: string) {
  const match = content.match(/^(?:Japanese|日本語)\s*[:：]\s*(.+)$/mi);
  return match?.[1]?.trim() || null;
}

export default function SenseiScreen() {
  const theme = useAppTheme();
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const messageId = useRef(0);
  const jlptGoal = useLearningPreferencesStore((state) => state.jlptGoal);
  const loadPreferences = useLearningPreferencesStore((state) => state.load);
  const setJlptGoal = useLearningPreferencesStore((state) => state.setJlptGoal);
  const level: SenseiLevel = jlptGoal ?? 'N5';
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [draft, setDraft] = useState('');
  const [failed, setFailed] = useState(false);
  const [dictating, setDictating] = useState(false);
  const [voiceLanguage, setVoiceLanguage] = useState<VoiceLanguage>('en-US');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognition = useRef<{ stop: () => void } | null>(null);
  const mutation = useMutation({ mutationFn: sendSenseiMessage });
  const canDictate = isSpeechRecognitionAvailable();

  useEffect(() => { void loadPreferences(); }, [loadPreferences]);
  useEffect(() => () => recognition.current?.stop(), []);

  async function requestReply(history: ChatMessage[]) {
    setFailed(false);
    mutation.reset();
    try {
      const reply = await mutation.mutateAsync({
        level,
        messages: history.filter((message) => message.id !== greeting.id).slice(-12).map(({ role, content }) => ({ role, content })),
      });
      setMessages((current) => [...current, { id: `sakura-${++messageId.current}`, role: 'assistant', content: reply }]);
    } catch {
      setFailed(true);
    }
  }

  function sendMessage() {
    const content = draft.trim();
    if (!content || mutation.isPending) return;
    const next = [...messages, { id: `learner-${++messageId.current}`, role: 'user' as const, content }];
    setMessages(next);
    setDraft('');
    setVoiceError(null);
    void requestReply(next);
  }

  function handleMessageKeyPress(event: TextInputKeyPressEvent) {
    if (Platform.OS !== 'web') return;
    // React Native Web forwards the browser keyboard event to TextInput's onKeyPress.
    const keyboardEvent = event as unknown as { key?: string; shiftKey?: boolean; preventDefault?: () => void; nativeEvent?: { key?: string; shiftKey?: boolean } };
    const key = keyboardEvent.key ?? keyboardEvent.nativeEvent?.key;
    const shiftKey = keyboardEvent.shiftKey ?? keyboardEvent.nativeEvent?.shiftKey ?? false;
    if (key === 'Enter' && !shiftKey) {
      keyboardEvent.preventDefault?.();
      sendMessage();
    }
  }

  function retryLastMessage() {
    if (mutation.isPending) return;
    void requestReply(messages);
  }

  function startDictation() {
    setVoiceError(null);
    setDictating(true);
    recognition.current = startSpeechRecognition({
      onTranscript: (transcript) => setDraft((current) => `${current.trim()}${current.trim() ? ' ' : ''}${transcript}`),
      onError: setVoiceError,
      onEnd: () => { setDictating(false); recognition.current = null; },
    }, voiceLanguage);
  }

  const errorMessage = mutation.error ? getSenseiErrorMessage(mutation.error) : null;
  return (
    <ScreenContainer contentContainerStyle={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : Platform.OS === 'android' ? 'height' : undefined}>
        <View style={styles.page}>
          <View style={styles.headerRow}>
            <View style={styles.headerCopy}>
              <AppHeader title="Sakura Sensei" subtitle="Ask, practise, and learn at your pace." />
            </View>
            <AppButton label="New chat" variant="ghost" size="small" onPress={() => { setMessages([greeting]); setDraft(''); setFailed(false); mutation.reset(); }} />
          </View>

          <View style={styles.levelArea}>
            <AppText variant="caption" tone={theme.secondaryText}>YOUR JLPT LEVEL · {levelLabels[level]}</AppText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.levelRow}>
              {(['N5', 'N4', 'N3', 'N2', 'N1'] as const).map((item) => <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: level === item }}
                onPress={() => setJlptGoal(item)}
                style={[styles.levelChip, { backgroundColor: level === item ? theme.primarySoft : theme.surface, borderColor: level === item ? theme.primary : theme.border }]}>
                <AppText variant="caption" tone={level === item ? theme.primaryDark : theme.secondaryText}>{item}</AppText>
              </Pressable>)}
            </ScrollView>
          </View>

          <ScrollView
            ref={scrollRef}
            style={styles.messagesScroll}
            contentContainerStyle={styles.messagesContent}
            keyboardShouldPersistTaps="handled"
            onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
            {messages.map((message) => {
              const isUser = message.role === 'user';
              const speechText = !isUser && message.id !== greeting.id ? japaneseSpeechText(message.content) : null;
              return <View key={message.id} style={[styles.messageRow, isUser && styles.userMessageRow]}>
                <AppCard variant="flat" style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble, { backgroundColor: isUser ? theme.primarySoft : theme.surface, borderColor: isUser ? theme.primarySoft : theme.border }]}>
                  {!isUser ? <AppText variant="caption" tone={theme.primaryDark} style={styles.sakuraLabel}>SAKURA</AppText> : null}
                  <AppText variant="bodySmall" tone={theme.text} selectable>{message.content}</AppText>
                  {speechText ? <View style={styles.audioRow}><SpeakJapaneseButton text={speechText} label="Sakura’s Japanese example" /><AppText variant="caption" tone={theme.secondaryText}>Listen to the Japanese example</AppText></View> : null}
                </AppCard>
              </View>;
            })}
            {mutation.isPending ? <View style={styles.loadingCard}><LoadingIndicator size="small" label="Sakura is thinking…" /></View> : null}
          </ScrollView>

          {messages.length === 1 && !mutation.isPending ? <View style={styles.suggestions}>
            <AppText variant="caption" tone={theme.secondaryText}>TRY ASKING</AppText>
            <View style={styles.suggestionList}>{suggestedPrompts.map((prompt) => <Pressable key={prompt} onPress={() => setDraft(prompt)} style={[styles.suggestion, { borderColor: theme.border, backgroundColor: theme.surface }]}>
              <AppText variant="caption" tone={theme.primaryDark}>{prompt}</AppText>
            </Pressable>)}</View>
          </View> : null}

          {failed && errorMessage ? <AppCard variant="flat" style={[styles.errorCard, { backgroundColor: theme.errorSoft, borderColor: theme.error }]}>
            <View style={styles.errorCopy}><AppText variant="bodySmall" tone={theme.error} accessibilityRole="alert">{errorMessage}</AppText><AppText variant="caption" tone={theme.secondaryText}>Your chat stays on this screen and wasn’t saved by KANORA.</AppText></View>
            <AppButton label="Retry" variant="outline" size="small" disabled={mutation.isPending} onPress={retryLastMessage} />
          </AppCard> : null}

          <View style={styles.composer}>
            <View style={styles.inputRow}>
              <AppInput
                label="Message Sakura"
                accessibilityHint="Ask a Japanese question in English or Japanese."
                placeholder="Ask in English or Japanese…"
                value={draft}
                onChangeText={setDraft}
                onSubmitEditing={sendMessage}
                onKeyPress={handleMessageKeyPress}
                returnKeyType="send"
                blurOnSubmit={false}
                multiline
                maxLength={1_200}
                editable={!mutation.isPending}
                containerStyle={styles.inputContainer}
                style={styles.messageInput}
              />
              <AppButton label="Send" accessibilityLabel="Send message to Sakura Sensei" size="small" disabled={!draft.trim() || mutation.isPending} loading={mutation.isPending} onPress={sendMessage} style={styles.sendButton} />
            </View>
            <View style={styles.composerBottom}>
              {canDictate ? <View style={styles.voiceControls}>
                <AppText variant="caption" tone={theme.secondaryText}>Voice input:</AppText>
                {(['en-US', 'ja-JP'] as const).map((item) => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: voiceLanguage === item }} onPress={() => setVoiceLanguage(item)} style={[styles.voiceChip, { backgroundColor: voiceLanguage === item ? theme.primarySoft : 'transparent', borderColor: voiceLanguage === item ? theme.primary : theme.border }]}>
                  <AppText variant="caption" tone={voiceLanguage === item ? theme.primaryDark : theme.secondaryText}>{item === 'en-US' ? 'English' : '日本語'}</AppText>
                </Pressable>)}
                <Pressable accessibilityRole="button" accessibilityLabel={dictating ? 'Stop voice input' : 'Start voice input'} accessibilityState={{ busy: dictating }} onPress={() => dictating ? recognition.current?.stop() : startDictation()} style={[styles.micButton, { backgroundColor: dictating ? theme.primarySoft : theme.surface, borderColor: theme.border }]}>
                  <AppText variant="bodyMedium" tone={theme.primaryDark}>{dictating ? '■' : '🎙'}</AppText>
                </Pressable>
              </View> : <AppText variant="caption" tone={theme.secondaryText}>Voice dictation isn’t supported on this device. Type your question; Japanese reply audio is available below Sakura’s examples.</AppText>}
            </View>
            {voiceError ? <AppText variant="caption" tone={theme.error} accessibilityRole="alert">{voiceError}</AppText> : null}
            <AppText variant="caption" tone={theme.secondaryText}>Chat text is sent to the AI service to answer. KANORA does not save chat history; avoid sharing private details.</AppText>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, width: '100%' },
  screen: { flex: 1, padding: Spacing.md },
  page: { flex: 1, gap: Spacing.sm },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  headerCopy: { flex: 1 },
  levelArea: { gap: Spacing.xs },
  levelRow: { flexDirection: 'row', gap: Spacing.xs, paddingVertical: Spacing.xxs },
  levelChip: { minWidth: 54, minHeight: 44, borderWidth: 1, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.sm },
  messagesScroll: { flex: 1, minHeight: 140 },
  messagesContent: { gap: Spacing.sm, paddingVertical: Spacing.sm, flexGrow: 1, justifyContent: 'flex-end' },
  messageRow: { width: '100%', alignItems: 'flex-start' },
  userMessageRow: { alignItems: 'flex-end' },
  bubble: { maxWidth: '90%', gap: Spacing.xs, padding: Spacing.md },
  assistantBubble: { borderTopLeftRadius: Spacing.xs },
  userBubble: { borderTopRightRadius: Spacing.xs },
  sakuraLabel: { letterSpacing: 1, fontWeight: '700' },
  audioRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginTop: Spacing.xxs },
  loadingCard: { alignSelf: 'flex-start', paddingVertical: Spacing.xs },
  suggestions: { gap: Spacing.xs, maxHeight: 120 },
  suggestionList: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  suggestion: { maxWidth: '49%', minHeight: 44, borderWidth: 1, borderRadius: BorderRadius.md, paddingVertical: Spacing.xs, paddingHorizontal: Spacing.sm, justifyContent: 'center' },
  errorCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderWidth: 1, padding: Spacing.sm },
  errorCopy: { flex: 1, gap: Spacing.xxs },
  composer: { gap: Spacing.xs },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.xs },
  inputContainer: { flex: 1 },
  messageInput: { minHeight: 54, maxHeight: 112, paddingTop: Spacing.sm },
  sendButton: { minWidth: 72, marginBottom: 0 },
  composerBottom: { minHeight: 36, justifyContent: 'center' },
  voiceControls: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, flexWrap: 'wrap' },
  voiceChip: { minHeight: 44, borderWidth: 1, borderRadius: BorderRadius.pill, paddingHorizontal: Spacing.sm, justifyContent: 'center' },
  micButton: { width: 44, height: 44, borderWidth: 1, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center' },
});
