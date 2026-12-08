import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export type AuthBrandLogoProps = { maxWidth?: number; variant?: 'light' | 'dark' };

const logoAssets = {
  light: require('../../../assets/branding/kanora-logo-auth.png'),
  dark: require('../../../assets/branding/kanora-logo-auth-dark.webp'),
};

/** Keeps the original logo for light surfaces and uses a transparent contrast variant in dark headers. */
export function AuthBrandLogo({ maxWidth = 360, variant = 'light' }: AuthBrandLogoProps) {
  return (
    <Image
      accessible
      accessibilityRole="image"
      accessibilityLabel="KANORA — Learn Japanese. Live the Language."
      source={logoAssets[variant]}
      contentFit="contain"
      style={[styles.logo, { maxWidth }]}
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    width: '100%',
    maxWidth: 360,
    aspectRatio: 1085 / 545,
    alignSelf: 'center',
  },
});
