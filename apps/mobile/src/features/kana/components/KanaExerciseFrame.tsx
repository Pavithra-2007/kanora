import { router, Stack } from 'expo-router';
import { useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { BackHandler, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton, AppText } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

type Props = PropsWithChildren<{
  title: string;
  question: number;
  total: number;
  actionLabel?: string;
  actionDisabled?: boolean;
  onAction?: () => void;
}>;

export function KanaExerciseFrame({ children, title, question, total, actionLabel, actionDisabled, onAction }: Props) {
  const theme = useAppTheme();
  const [confirmingQuit, setConfirmingQuit] = useState(false);
  const allowBack = useRef(false);
  const progress = Math.max(0, Math.min(1, question / total));

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (allowBack.current) return false;
      setConfirmingQuit(true);
      return true;
    });
    return () => subscription.remove();
  }, []);

  function leaveExercise() {
    allowBack.current = true;
    setConfirmingQuit(false);
    router.back();
  }

  return <>
    <Stack.Screen options={{ gestureEnabled: false }} />
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
    <KeyboardAvoidingView style={[styles.keyboard, { backgroundColor: theme.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close exercise" onPress={() => setConfirmingQuit(true)} style={[styles.closeButton, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <AppText variant="heading3" tone={theme.primaryDark}>×</AppText>
        </Pressable>
        <View style={styles.headerCopy}>
          <AppText variant="bodySmall" style={styles.title} numberOfLines={1}>{title}</AppText>
          <View style={styles.progressRow}>
            <View accessibilityRole="progressbar" accessibilityLabel="Exercise progress" accessibilityValue={{ min: 0, max: total, now: question }} style={[styles.progressTrack, { backgroundColor: theme.surfaceSecondary }]}>
              <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: theme.accent }]} />
            </View>
            <AppText variant="caption" tone={theme.secondaryText}>{question}/{total}</AppText>
          </View>
        </View>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        {children}
      </ScrollView>
      {actionLabel && onAction ? <View style={[styles.footer, { borderTopColor: theme.border, backgroundColor: theme.background }]}>
        <AppButton label={actionLabel} disabled={actionDisabled} onPress={onAction} style={styles.action} />
      </View> : null}
    </KeyboardAvoidingView>
    </SafeAreaView>
    <Modal transparent visible={confirmingQuit} animationType="fade" onRequestClose={() => setConfirmingQuit(false)}>
      <View style={styles.scrim}>
        <View style={[styles.dialog, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <AppText variant="heading3">Leave this lesson?</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Your current answers won’t be saved.</AppText>
          <View style={styles.dialogActions}>
            <AppButton label="Keep learning" variant="outline" onPress={() => setConfirmingQuit(false)} style={styles.dialogButton} />
            <AppButton label="Leave" onPress={leaveExercise} style={styles.dialogButton} />
          </View>
        </View>
      </View>
    </Modal>
  </>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, alignItems: 'center' },
  keyboard: { flex: 1, width: '100%', maxWidth: 800, alignSelf: 'center' },
  header: { minHeight: 82, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderBottomWidth: StyleSheet.hairlineWidth },
  closeButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderRadius: BorderRadius.pill },
  headerCopy: { flex: 1, gap: Spacing.xs },
  title: { fontWeight: '700' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  progressTrack: { flex: 1, height: 8, overflow: 'hidden', borderRadius: BorderRadius.pill },
  progressFill: { height: '100%', borderRadius: BorderRadius.pill },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: Spacing.lg, gap: Spacing.md },
  footer: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm, paddingBottom: Spacing.md, borderTopWidth: StyleSheet.hairlineWidth },
  action: { width: '100%', minHeight: 52 },
  scrim: { flex: 1, backgroundColor: 'rgba(24, 15, 21, 0.52)', alignItems: 'center', justifyContent: 'center', padding: Spacing.lg },
  dialog: { width: '100%', maxWidth: 420, padding: Spacing.lg, borderWidth: 1, borderRadius: BorderRadius.lg, gap: Spacing.md },
  dialogActions: { flexDirection: 'row', gap: Spacing.sm },
  dialogButton: { flex: 1 },
});
