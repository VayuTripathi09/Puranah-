import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export function triggerHaptic(style: 'light' | 'medium' | 'success' = 'light'): void {
  if (Platform.OS === 'web') return;
  try {
    if (style === 'success') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (style === 'medium') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  } catch {
    // Ignore unsupported haptic engines
  }
}
