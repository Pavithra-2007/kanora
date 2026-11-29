import { SymbolView } from 'expo-symbols';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppText, AuthGlassPanel, AuthScreenShell, AuthBrandLogo } from '@/components/common';

export default function WelcomeScreen() {
  return (
    <AuthScreenShell atmosphere="welcome" contentStyle={styles.content}>
      <StatusBar style="light" />
      <View style={styles.topBar}>
        <View style={styles.logoWrap}><AuthBrandLogo maxWidth={138} /></View>
        <Link href="/profile" asChild>
          <Pressable accessibilityRole="link" accessibilityLabel="Settings" style={styles.settingsButton}>
            <SymbolView
              name={{ ios: 'gearshape', android: 'settings', web: 'settings' }}
              size={19}
              weight="regular"
              tintColor="#FFF8F4"
              style={styles.settingsSymbol}
            />
          </Pressable>
        </Link>
      </View>

      <AuthGlassPanel style={styles.panel}>
        <View style={styles.greeting}>
          <AppText variant="heading1" tone="#FFF8F4" style={styles.japanese}>こんにちは</AppText>
          <AppText variant="bodyMedium" tone="#F5E8E8" style={styles.tagline}>Learn Japanese. Live the Language.</AppText>
        </View>
        <View style={styles.actions}>
          <Link href="/login" asChild>
            <AppButton label="LOGIN" labelColor="#23382E" style={styles.primaryAction} />
          </Link>
          <Link href="/register" asChild>
            <AppButton label="SIGN UP" variant="outline" labelColor="#FFF8F4" style={styles.secondaryAction} />
          </Link>
        </View>
        <Link href="/explore" asChild>
          <AppButton label="Explore Japan" variant="ghost" labelColor="#F5D4DE" size="small" />
        </Link>
      </AuthGlassPanel>
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: 'space-between', paddingTop: 6, paddingBottom: 22, gap: 18 },
  topBar: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48 },
  logoWrap: { width: 138, height: 70, justifyContent: 'center', overflow: 'hidden', borderRadius: 10 },
  settingsButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(15, 24, 30, 0.52)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)' },
  settingsSymbol: { width: 20, height: 20 },
  panel: { maxWidth: 480, alignSelf: 'center', alignItems: 'stretch', gap: 18, padding: 20 },
  greeting: { alignItems: 'center', gap: 4 },
  japanese: { textAlign: 'center', letterSpacing: 1.6 },
  tagline: { textAlign: 'center', fontWeight: '500' },
  actions: { gap: 12 },
  primaryAction: { minHeight: 54, borderRadius: 16, backgroundColor: '#E096A8', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)' },
  secondaryAction: { minHeight: 54, borderRadius: 16, borderColor: 'rgba(255,255,255,0.52)', backgroundColor: 'rgba(255,255,255,0.07)' },
});
