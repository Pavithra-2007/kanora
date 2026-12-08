import { SymbolView } from 'expo-symbols';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppButton, AppText, AuthGlassPanel, AuthPageHeader, AuthScreenShell } from '@/components/common';

export default function WelcomeScreen() {
  const { width } = useWindowDimensions();
  const wideLayout = width >= 900;

  return (
    <AuthScreenShell atmosphere="welcome" contentStyle={styles.content}>
      <StatusBar style="light" />
      <AuthPageHeader>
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
      </AuthPageHeader>

      <View style={[styles.main, wideLayout && styles.mainWide]}>
        <View style={[styles.hero, wideLayout && styles.heroWide]}>
          <AppText variant="heading1" tone="#FFF8F4" style={[styles.heroTitle, wideLayout && styles.heroTitleWide]}>
            Learn Japanese.{'\n'}<AppText variant="heading1" tone="#F49AB5">Live the Language.</AppText>
          </AppText>
          <AppText variant="bodyMedium" tone="#F5E8E8" style={[styles.heroSubtitle, wideLayout && styles.heroSubtitleWide]}>
            Explore Japanese language and culture, one thoughtful step at a time.
          </AppText>
          <AppText variant="bodySmall" tone="#F5D4DE" style={styles.heroKicker}>
            Explore  ·  Learn  ·  Connect
          </AppText>
        </View>
        <AuthGlassPanel style={[styles.panel, wideLayout && styles.panelWide]}>
          <View style={styles.greeting}>
            <AppText variant="heading1" tone="#FFF8F4" style={styles.japanese}>こんにちは</AppText>
            <AppText variant="bodyMedium" tone="#F5E8E8" style={styles.tagline}>Learn Japanese. Live the Language.</AppText>
          </View>
          <View style={styles.actions}>
            <Link href="/login" asChild>
              <AppButton label="LOGIN" labelColor="#192535" style={styles.primaryAction} />
            </Link>
            <Link href="/register" asChild>
              <AppButton label="SIGN UP" variant="outline" labelColor="#FFF8F4" style={styles.secondaryAction} />
            </Link>
          </View>
          <Link href="/explore" asChild>
            <AppButton label="Explore Japan" variant="ghost" labelColor="#F5D4DE" size="small" />
          </Link>
        </AuthGlassPanel>
      </View>
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 1240, alignSelf: 'center', justifyContent: 'space-between', paddingHorizontal: 28, paddingTop: 16, paddingBottom: 24, gap: 24 },
  settingsButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(15, 24, 30, 0.52)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)' },
  settingsSymbol: { width: 20, height: 20 },
  main: { width: '100%', flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: 24 },
  mainWide: { flexDirection: 'row', justifyContent: 'space-between', gap: 64 },
  hero: { width: '100%', maxWidth: 540, alignItems: 'center', gap: 14 },
  heroWide: { flex: 1, alignItems: 'flex-start' },
  heroTitle: { fontSize: 32, lineHeight: 38, textAlign: 'center' },
  heroTitleWide: { fontSize: 42, lineHeight: 50, textAlign: 'left' },
  heroSubtitle: { maxWidth: 460, textAlign: 'center', lineHeight: 26 },
  heroSubtitleWide: { textAlign: 'left' },
  heroKicker: { letterSpacing: 1.5 },
  panel: { width: '100%', maxWidth: 440, alignSelf: 'center', alignItems: 'stretch', gap: 18, padding: 24 },
  panelWide: { flex: 1, maxWidth: 440 },
  greeting: { alignItems: 'center', gap: 4 },
  japanese: { textAlign: 'center', letterSpacing: 1.6 },
  tagline: { textAlign: 'center', fontWeight: '500' },
  actions: { gap: 12 },
  primaryAction: { minHeight: 54, borderRadius: 16, backgroundColor: '#F49AB5', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)' },
  secondaryAction: { minHeight: 54, borderRadius: 16, borderColor: 'rgba(255,255,255,0.52)', backgroundColor: 'rgba(255,255,255,0.07)' },
});
