import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { AuthBrandLogo } from './AuthBrandLogo';

/** Shared brand row for the welcome, login, and registration screens. */
export function AuthPageHeader({ children }: PropsWithChildren) {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <AuthBrandLogo maxWidth={160} variant="dark" />
      </View>
      <View style={styles.action}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    minHeight: 92,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    backgroundColor: 'rgba(8, 18, 32, 0.42)',
  },
  brand: { width: 160, height: 80, justifyContent: 'center', overflow: 'hidden', borderRadius: 10 },
  action: { minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
});
