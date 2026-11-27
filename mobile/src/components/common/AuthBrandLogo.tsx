import { Image, StyleSheet } from 'react-native';

export type AuthBrandLogoProps = { maxWidth?: number };

/** Cropped directly from the supplied KANORA brand reference sheet. */
export function AuthBrandLogo({ maxWidth = 360 }: AuthBrandLogoProps) {
  return (
    <Image
      accessible
      accessibilityRole="image"
      accessibilityLabel="KANORA — Learn Japanese. Live the Language."
      source={require('../../../assets/branding/kanora-logo-auth.png')}
      resizeMode="contain"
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
