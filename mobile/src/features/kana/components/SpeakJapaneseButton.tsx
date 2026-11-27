import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/common/AppText';
import { Spacing } from '@/constants/theme';
import { speakJapanese, stopJapaneseSpeech } from '@/services/japanese-speech';
import { useAppTheme } from '@/theme';

export function SpeakJapaneseButton({ text, label }: { text: string; label: string }) {
  const theme = useAppTheme();
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function toggleSpeech() {
    setError(null);
    if (speaking) {
      await stopJapaneseSpeech();
      setSpeaking(false);
      return;
    }

    setSpeaking(true);
    try {
      await speakJapanese(text, {
        onStart: () => setSpeaking(true),
        onFinish: () => setSpeaking(false),
      });
    } catch (speechError) {
      setSpeaking(false);
      setError(speechError instanceof Error ? speechError.message : 'Japanese audio could not be played.');
    }
  }

  return (
    <View style={styles.wrapper}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${speaking ? 'Stop' : 'Listen to'} ${label} pronunciation`}
        accessibilityState={{ busy: speaking }}
        onPress={() => void toggleSpeech()}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: speaking ? theme.primarySoft : theme.surfaceSecondary, borderColor: theme.border },
          pressed && styles.pressed,
        ]}>
        <SymbolView
          name={{ ios: speaking ? 'speaker.wave.2.fill' : 'speaker.wave.2', android: 'volume_up', web: 'volume_up' }}
          size={20}
          tintColor={speaking ? theme.primaryDark : theme.text}
          fallback={<AppText variant="bodySmall">🔊</AppText>}
        />
      </Pressable>
      {error ? <AppText variant="caption" tone={theme.error} accessibilityRole="alert" style={styles.error}>{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', gap: Spacing.xxs },
  button: { width: 42, height: 42, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.78, transform: [{ scale: 0.97 }] },
  error: { maxWidth: 220, textAlign: 'center' },
});
