import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthAtmosphere } from './AuthAtmosphere';

export function AuthScreenShell({ children, contentStyle, keyboardAware = false }: PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
  keyboardAware?: boolean;
}>) {
  return (
    <View style={styles.root}>
      <AuthAtmosphere />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={[styles.content, contentStyle]}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets={keyboardAware}>
          {children}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#101820' },
  safeArea: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 22, paddingVertical: 18 },
});
