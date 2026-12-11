import { Image } from 'expo-image';
import { StyleSheet, type ImageStyle, type StyleProp } from 'react-native';

export function TransparentBrandLogo({ maxWidth = 160, style }: { maxWidth?: number; style?: StyleProp<ImageStyle> }) {
  return (
    <Image
      accessible
      accessibilityRole="image"
      accessibilityLabel="KANORA — Learn Japanese. Live the Language."
      source={require('../../../assets/branding/kanora-logo-auth-transparent.png')}
      contentFit="contain"
      style={[styles.logo, { maxWidth }, style]}
    />
  );
}

const styles = StyleSheet.create({
  logo: { width: '100%', aspectRatio: 1085 / 545, alignSelf: 'center' },
});
