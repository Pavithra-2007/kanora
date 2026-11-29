import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppText, AuthGlassPanel, AuthScreenShell, AuthBrandLogo } from '@/components/common';

export default function WelcomeScreen() {
  return (
    <AuthScreenShell contentStyle={styles.content}>
      <StatusBar style="light" />
      <View style={styles.brandPlate}><AuthBrandLogo maxWidth={270} /></View>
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
  content: { justifyContent: 'flex-end', paddingBottom: 26, gap: 20 },
  brandPlate: { width: '78%', maxWidth: 300, alignSelf: 'center', borderRadius: 18, overflow: 'hidden', backgroundColor: 'rgba(255, 248, 241, 0.94)', paddingHorizontal: 10 },
  panel: { maxWidth: 480, alignSelf: 'center', alignItems: 'stretch', gap: 20 },
  greeting: { alignItems: 'center', gap: 4 },
  japanese: { textAlign: 'center', letterSpacing: 1.6 },
  tagline: { textAlign: 'center', fontWeight: '500' },
  actions: { gap: 12 },
  primaryAction: { minHeight: 54, borderRadius: 16, backgroundColor: '#E096A8', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)' },
  secondaryAction: { minHeight: 54, borderRadius: 16, borderColor: 'rgba(255,255,255,0.52)', backgroundColor: 'rgba(255,255,255,0.07)' },
});
