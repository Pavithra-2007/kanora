import { Text, type ColorValue, type TextProps, type TextStyle, type StyleProp } from 'react-native';

import { Typography } from '@/constants/theme';
import { useAppTheme } from '@/theme';

type AppTextVariant = keyof typeof Typography;

export type AppTextProps = TextProps & {
  variant?: AppTextVariant;
  tone?: ColorValue;
};

export function AppText({
  variant = 'body',
  tone,
  style,
  ...props
}: AppTextProps) {
  const theme = useAppTheme();
  return (
    <Text
      accessibilityRole={props.accessibilityRole ?? 'text'}
      {...props}
      style={[Typography[variant] as StyleProp<TextStyle>, { color: tone ?? theme.text }, style]}
    />
  );
}
