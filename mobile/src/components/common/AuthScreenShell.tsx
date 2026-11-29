import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthBackdrop } from './AuthAtmosphere';

export function AuthScreenShell({ children, contentStyle, keyboardAware = false, atmosphere = 'auth' }: PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
  keyboardAware?: boolean;
  atmosphere?: 'auth' | 'welcome';
}>) {
  return (
    <AuthBackdrop variant={atmosphere}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={[styles.content, contentStyle]}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets={keyboardAware}>
          {children}
        </ScrollView>
      </SafeAreaView>
    </AuthBackdrop>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 22, paddingVertical: 18 },
});
