import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AudienceMode } from '@/types/models';
import type { ThemeMode } from '@/theme';

interface PreferencesState {
  themeMode: ThemeMode;
  hasSeenIntro: boolean;
  alwaysShowIntro: boolean;
  introSoundEnabled: boolean;
  hasCompletedOnboarding: boolean;
  audienceMode: AudienceMode;
  interests: string[];
  displayName: string;

  // Reader settings
  showSanskrit: boolean;
  showTransliteration: boolean;
  showEnglish: boolean;
  showHindi: boolean;
  readerFontScale: number; // 0.85 to 1.45
  readerIvoryPaper: boolean; // warm ivory manuscript paper even in dark mode

  // Actions
  setThemeMode: (mode: ThemeMode) => void;
  markIntroSeen: () => void;
  setAlwaysShowIntro: (value: boolean) => void;
  setIntroSoundEnabled: (value: boolean) => void;
  completeOnboarding: () => void;
  setAudienceMode: (mode: AudienceMode) => void;
  toggleInterest: (topic: string) => void;
  setDisplayName: (name: string) => void;
  toggleReaderLayer: (layer: 'showSanskrit' | 'showTransliteration' | 'showEnglish' | 'showHindi') => void;
  setReaderFontScale: (scale: number) => void;
  setReaderIvoryPaper: (val: boolean) => void;
  resetOnboarding: () => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      themeMode: 'dark',
      hasSeenIntro: false,
      alwaysShowIntro: false,
      introSoundEnabled: true,
      hasCompletedOnboarding: false,
      audienceMode: 'student',
      interests: ['Gita & Philosophy', 'Mythology Stories', 'Daily Mantras'],
      displayName: 'Seeker',

      showSanskrit: true,
      showTransliteration: true,
      showEnglish: true,
      showHindi: true,
      readerFontScale: 1.0,
      readerIvoryPaper: true,

      setThemeMode: (themeMode) => set({ themeMode }),
      markIntroSeen: () => set({ hasSeenIntro: true }),
      setAlwaysShowIntro: (alwaysShowIntro) => set({ alwaysShowIntro }),
      setIntroSoundEnabled: (introSoundEnabled) => set({ introSoundEnabled }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      setAudienceMode: (audienceMode) => set({ audienceMode }),
      toggleInterest: (topic) =>
        set((state) => {
          const exists = state.interests.includes(topic);
          return {
            interests: exists
              ? state.interests.filter((t) => t !== topic)
              : [...state.interests, topic],
          };
        }),
      setDisplayName: (displayName) => set({ displayName }),
      toggleReaderLayer: (layer) =>
        set((state) => ({ [layer]: !state[layer] } as Partial<PreferencesState>)),
      setReaderFontScale: (readerFontScale) =>
        set({ readerFontScale: Math.min(1.45, Math.max(0.85, readerFontScale)) }),
      setReaderIvoryPaper: (readerIvoryPaper) => set({ readerIvoryPaper }),
      resetOnboarding: () => set({ hasCompletedOnboarding: false, hasSeenIntro: false }),
    }),
    {
      name: 'puranah-preferences-v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
