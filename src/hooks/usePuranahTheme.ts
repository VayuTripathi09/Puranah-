import { useColorScheme } from 'react-native';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { DARK_THEME, LIGHT_THEME, type PuranahTheme } from '@/theme';

export function usePuranahTheme(): PuranahTheme {
  const mode = usePreferencesStore((s) => s.themeMode);
  const system = useColorScheme();
  if (mode === 'system') {
    return system === 'light' ? LIGHT_THEME : DARK_THEME;
  }
  return mode === 'light' ? LIGHT_THEME : DARK_THEME;
}
