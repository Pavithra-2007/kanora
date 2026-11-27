import { Image, type ImageSource } from 'expo-image';
import type { ImageStyle, StyleProp } from 'react-native';

export type AppIconProps = {
  source: ImageSource;
  size?: number;
  tintColor?: string;
  label: string;
  style?: StyleProp<ImageStyle>;
};

/** Consistent, accessible image-icon wrapper using the image package already in Expo. */
export function AppIcon({ source, size = 24, tintColor, label, style }: AppIconProps) {
  return (
    <Image
      source={source}
      contentFit="contain"
      tintColor={tintColor}
      accessibilityRole="image"
      accessibilityLabel={label}
      style={[{ width: size, height: size }, style]}
    />
  );
}
