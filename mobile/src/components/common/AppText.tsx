import { Text, type TextProps, type TextStyle } from 'react-native';
import type { StyleProp } from 'react-native';

import { Typography, colors } from '@/constants/theme';

type AppTextVariant = keyof typeof Typography;

export type AppTextProps = TextProps & {
  variant?: AppTextVariant;
  tone?: string;
};

export function AppText({
  variant = 'body',
  tone = colors.text,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      accessibilityRole={props.accessibilityRole ?? 'text'}
      {...props}
      style={[Typography[variant] as StyleProp<TextStyle>, { color: tone }, style]}
    />
  );
}
