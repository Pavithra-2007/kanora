import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AppInput, type AppInputProps } from './AppInput';
import { AuthBrand } from '@/constants/auth-brand';

type PasswordVisibilityInputProps = Omit<AppInputProps, 'secureTextEntry' | 'rightAdornment'>;

/** Password input with a platform-matched, screen-reader friendly visibility control. */
export function PasswordVisibilityInput(props: PasswordVisibilityInputProps) {
  const [visible, setVisible] = useState(false);
  const actionLabel = visible ? 'Hide password' : 'Show password';

  return (
    <AppInput
      {...props}
      secureTextEntry={!visible}
      rightAdornment={(
        <Pressable
          onPress={() => setVisible((wasVisible) => !wasVisible)}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          accessibilityHint="Toggles whether the password is visible"
          accessibilityState={{ selected: visible }}
          hitSlop={8}
          style={styles.toggle}>
          <SymbolView
            name={{ ios: visible ? 'eye.slash' : 'eye', android: visible ? 'visibility_off' : 'visibility', web: visible ? 'visibility_off' : 'visibility' }}
            size={21}
            weight="regular"
            tintColor={AuthBrand.forestGreen}
            style={styles.symbol}
          />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  toggle: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  symbol: { width: 22, height: 22 },
});
