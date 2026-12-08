import { useColorScheme } from 'react-native';

import { themes } from './colors';

/** Resolves the centralized semantic palette for the active device appearance. */
export function useAppTheme() {
  return themes[useColorScheme() === 'dark' ? 'dark' : 'light'];
}
