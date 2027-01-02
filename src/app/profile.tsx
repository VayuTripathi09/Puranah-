import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { SacredButton } from '@/components/ui/SacredButton';
import { useAuth } from '@/context/AuthContext';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { getActiveAIProvider } from '@/services/ai/providers';
import { SUPABASE_STATUS_SUMMARY } from '@/services/supabase/client';
import { flushSyncQueue } from '@/services/supabase/sync';
import { useLibraryStore } from '@/store/useLibraryStore';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { BRAND_COLORS, FONT_FAMILIES, type ThemeMode } from '@/theme';

export default function ProfileScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const { user, isConfigured, signInWithEmail, signUpWithEmail, signOut } = useAuth();

  const {
    displayName,
    setDisplayName,
    themeMode,
    setThemeMode,
    alwaysShowIntro,
    setAlwaysShowIntro,
    introSoundEnabled,
    setIntroSoundEnabled,
    audienceMode,
  } = usePreferencesStore();

  const {
    xp,
    streakDays,
    japaTotalBeads,
    bookmarks,
    notes,
    syncQueue,
    lastSyncedAt,
    markQueueFlushed,
  } = useLibraryStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  const aiProvider = getActiveAIProvider();

  const handleSync = async () => {
    setSyncing(true);
    try {
      const res = await flushSyncQueue(syncQueue, user?.id ?? null);
      if (res.syncedIds.length > 0) {
        markQueueFlushed(res.syncedIds);
      }
      setSyncMessage(res.message);
    } finally {
      setSyncing(false);
    }
  };

  const handleAuth = async (mode: 'signin' | 'signup') => {
    setAuthMessage(null);
    if (!email.trim() || !password) {
      setAuthMessage('Enter an email address and password.');
      return;
    }
    const res =
      mode === 'signin'
        ? await signInWithEmail(email.trim(), password)
        : await signUpWithEmail(email.trim(), password, displayName);
    setAuthMessage(res.error ?? (mode === 'signup' ? 'Account created! Check your inbox if verification is enabled.' : 'Signed in.'));
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={22} color={theme.colors.textPrimary} />
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Profile & Settings</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Learner Summary */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <View style={styles.nameRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{(displayName[0] ?? 'S').toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <TextInput
                value={displayName}
                onChangeText={setDisplayName}
                style={[styles.nameInput, { color: theme.colors.textPrimary }]}
                placeholder="Your name"
                placeholderTextColor={theme.colors.textMuted}
              />
              <Text style={[styles.meta, { color: theme.colors.gold }]}>
                Mode: {audienceMode} · {user ? user.email : 'Offline Guest'}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            {[
              { label: 'Wisdom XP', value: xp },
              { label: 'Streak', value: `${streakDays}d` },
              { label: 'Saved', value: bookmarks.length },
              { label: 'Notes', value: notes.length },
              { label: 'Japa', value: japaTotalBeads },
            ].map((s) => (
              <View key={s.label} style={styles.statBox}>
                <Text style={[styles.statVal, { color: theme.colors.textPrimary }]}>{s.value}</Text>
                <Text style={[styles.statLbl, { color: theme.colors.textMuted }]}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Theme Switcher */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>Appearance</Text>
          <View style={styles.themeRow}>
            {(['dark', 'light', 'system'] as ThemeMode[]).map((m) => {
              const active = themeMode === m;
              return (
                <Pressable
                  key={m}
                  onPress={() => setThemeMode(m)}
                  style={[
                    styles.themeChip,
                    {
                      backgroundColor: active ? theme.colors.gold : 'transparent',
                      borderColor: active ? theme.colors.gold : theme.colors.surfaceBorderStrong,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.themeChipText,
                      { color: active ? BRAND_COLORS.maroonObsidian : theme.colors.textPrimary },
                    ]}
                  >
                    {m === 'dark' ? 'Maroon Night' : m === 'light' ? 'Warm Ivory' : 'System'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Cinematic Opening & Audio Preferences */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Cinematic Opening & Audio
          </Text>
          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.switchLabel, { color: theme.colors.textPrimary }]}>
                Play opening intro on every launch
              </Text>
              <Text style={[styles.switchSub, { color: theme.colors.textMuted }]}>
                Turn off to jump straight into Home after first viewing.
              </Text>
            </View>
            <Switch
              value={alwaysShowIntro}
              onValueChange={setAlwaysShowIntro}
              trackColor={{ false: '#66484E', true: BRAND_COLORS.saffron }}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.switchLabel, { color: theme.colors.textPrimary }]}>
                Opening soundscape enabled
              </Text>
              <Text style={[styles.switchSub, { color: theme.colors.textMuted }]}>
                Controls gentle tanpura & temple bell audio. Never forces playback when muted.
              </Text>
            </View>
            <Switch
              value={introSoundEnabled}
              onValueChange={setIntroSoundEnabled}
              trackColor={{ false: '#66484E', true: BRAND_COLORS.saffron }}
            />
          </View>

          <SacredButton
            label="Replay temple tour"
            icon="play-circle"
            variant="vermilion"
            onPress={() => router.push('/intro')}
          />
          <SacredButton
            label="Personalize my journey"
            variant="outline"
            onPress={() => router.push('/onboarding')}
          />
          <SacredButton
            label="Open 3D Emblem & Brand Lab"
            icon="cube"
            variant="outline"
            onPress={() => router.push('/brand-showcase')}
          />
        </View>

        {/* Offline Sync & Supabase Backend Status */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Cloud Sync & AI Architecture
          </Text>
          <Text style={[styles.infoLine, { color: theme.colors.textSecondary }]}>
            Supabase: {SUPABASE_STATUS_SUMMARY}
          </Text>
          <Text style={[styles.infoLine, { color: theme.colors.textSecondary }]}>
            AI Companion: {aiProvider.label}
          </Text>
          <Text style={[styles.infoLine, { color: theme.colors.textMuted }]}>
            Pending local sync queue: {syncQueue.length} item(s)
            {lastSyncedAt ? ` · Last synced: ${new Date(lastSyncedAt).toLocaleTimeString()}` : ''}
          </Text>
          <SacredButton
            label={syncing ? 'Syncing...' : 'Sync Queue Now'}
            icon="sync"
            loading={syncing}
            onPress={handleSync}
            variant="outline"
          />
          {syncMessage && (
            <Text style={[styles.feedback, { color: theme.colors.gold }]}>{syncMessage}</Text>
          )}
        </View>

        <SacredDivider opacity={0.4} />

        {/* Supabase Auth Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Account ({isConfigured ? 'Supabase Auth Ready' : 'Offline Guest Mode'})
          </Text>
          {user ? (
            <>
              <Text style={[styles.infoLine, { color: theme.colors.textSecondary }]}>
                Signed in as {user.email}
              </Text>
              <SacredButton label="Sign Out" variant="outline" onPress={signOut} />
            </>
          ) : (
            <>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email address"
                autoCapitalize="none"
                keyboardType="email-address"
                placeholderTextColor={theme.colors.textMuted}
                style={[
                  styles.authInput,
                  { color: theme.colors.textPrimary, borderColor: theme.colors.surfaceBorder },
                ]}
              />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                secureTextEntry
                placeholderTextColor={theme.colors.textMuted}
                style={[
                  styles.authInput,
                  { color: theme.colors.textPrimary, borderColor: theme.colors.surfaceBorder },
                ]}
              />
              <View style={styles.authBtns}>
                <SacredButton
                  label="Sign In"
                  onPress={() => handleAuth('signin')}
                  style={{ flex: 1 }}
                />
                <SacredButton
                  label="Sign Up"
                  variant="outline"
                  onPress={() => handleAuth('signup')}
                  style={{ flex: 1 }}
                />
              </View>
              {authMessage && (
                <Text style={[styles.feedback, { color: theme.colors.gold }]}>{authMessage}</Text>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 19 },
  scroll: { padding: 16, gap: 14, paddingBottom: 34 },
  card: { borderRadius: 18, padding: 16, borderWidth: 1, gap: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: BRAND_COLORS.vermilion,
    borderWidth: 2,
    borderColor: BRAND_COLORS.templeGold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 22, color: BRAND_COLORS.warmIvory },
  nameInput: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 18, padding: 0 },
  meta: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12, marginTop: 2 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 6 },
  statBox: { alignItems: 'center' },
  statVal: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 16 },
  statLbl: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 10.5 },
  secTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 16 },
  themeRow: { flexDirection: 'row', gap: 8 },
  themeChip: { flex: 1, paddingVertical: 10, borderRadius: 999, borderWidth: 1, alignItems: 'center' },
  themeChipText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12.5 },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  switchLabel: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 13.5 },
  switchSub: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 11.5, marginTop: 2 },
  infoLine: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 12.5, lineHeight: 18 },
  feedback: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12, lineHeight: 17 },
  authInput: {
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 14,
  },
  authBtns: { flexDirection: 'row', gap: 10 },
});
