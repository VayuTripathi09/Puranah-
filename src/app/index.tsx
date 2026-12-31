import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Redirect } from 'expo-router';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { BRAND_COLORS } from '@/theme';

export default function EntryGate() {
  const hasSeenIntro = usePreferencesStore((s) => s.hasSeenIntro);
  const alwaysShowIntro = usePreferencesStore((s) => s.alwaysShowIntro);
  const hasCompletedOnboarding = usePreferencesStore((s) => s.hasCompletedOnboarding);
  const [hydrated, setHydrated] = useState(
    usePreferencesStore.persist?.hasHydrated?.() ?? true
  );

  useEffect(() => {
    const unsub = usePreferencesStore.persist?.onFinishHydration?.(() => {
      setHydrated(true);
    });
    const fallbackTimer = setTimeout(() => setHydrated(true), 250);
    return () => {
      unsub?.();
      clearTimeout(fallbackTimer);
    };
  }, []);

  if (!hydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={BRAND_COLORS.templeGold} size="large" />
      </View>
    );
  }

  if (!hasSeenIntro || alwaysShowIntro) {
    return <Redirect href="/intro" />;
  }

  if (!hasCompletedOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: BRAND_COLORS.deepMaroon,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
