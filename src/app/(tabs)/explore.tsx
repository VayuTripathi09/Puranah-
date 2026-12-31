import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { CHARACTERS } from '@/data/characters';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import type { CharacterGroup } from '@/types/models';

const GROUPS: ('All' | CharacterGroup)[] = [
  'All',
  'Trimurti',
  'Dashavatara',
  'Devi',
  'Ramayana',
  'Mahabharata',
  'Sages',
];

export default function ExploreScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const [group, setGroup] = useState<'All' | CharacterGroup>('All');

  const filtered = CHARACTERS.filter((c) => group === 'All' || c.group === group);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Explore & Learn</Text>
        <Text style={[styles.sub, { color: theme.colors.textMuted }]}>
          अन्वेषणम् · Characters, Acharya AI, Quizzes & Brand 3D Lab
        </Text>

        {/* Feature Cards Row */}
        <View style={styles.featureRow}>
          <Pressable style={styles.featureFlex} onPress={() => router.push('/companion')}>
            <LinearGradient colors={['#1D4E89', '#14274E']} style={styles.featureCard}>
              <Ionicons name="sparkles" size={24} color={BRAND_COLORS.templeGold} />
              <Text style={styles.featureTitle}>Acharya AI</Text>
              <Text style={styles.featureSub}>Scripture Q&A Companion</Text>
            </LinearGradient>
          </Pressable>
          <Pressable style={styles.featureFlex} onPress={() => router.push('/quiz')}>
            <LinearGradient colors={[BRAND_COLORS.vermilion, BRAND_COLORS.deepMaroon]} style={styles.featureCard}>
              <Ionicons name="trophy" size={24} color={BRAND_COLORS.templeGold} />
              <Text style={styles.featureTitle}>Wisdom Quiz</Text>
              <Text style={styles.featureSub}>Vedas, Puranas & Sanskrit</Text>
            </LinearGradient>
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.push('/brand-showcase')}
          style={[
            styles.brandLabBanner,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorderStrong },
          ]}
        >
          <Ionicons name="cube-outline" size={22} color={theme.colors.gold} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.labTitle, { color: theme.colors.textPrimary }]}>
              PURANAH 3D Emblem & Brand System Lab
            </Text>
            <Text style={[styles.labSub, { color: theme.colors.textMuted }]}>
              Inspect the interactive 3D GLB model, SVG variants, palette tokens & Devanagari typography
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={theme.colors.gold} />
        </Pressable>

        {/* Character Directory */}
        <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
          Deities, Heroes & Sages ({filtered.length})
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {GROUPS.map((g) => {
            const active = group === g;
            return (
              <Pressable
                key={g}
                onPress={() => setGroup(g)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.colors.gold : theme.colors.surface,
                    borderColor: active ? theme.colors.gold : theme.colors.surfaceBorder,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? BRAND_COLORS.maroonObsidian : theme.colors.textSecondary },
                  ]}
                >
                  {g}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.charGrid}>
          {filtered.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => router.push(`/character/${c.id}`)}
              style={[
                styles.charCard,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
                theme.shadows.card,
              ]}
            >
              <LinearGradient
                colors={[c.accentColor, c.secondaryColor]}
                style={styles.avatar}
              >
                <Text style={styles.glyph}>{c.iconGlyph}</Text>
              </LinearGradient>
              <Text style={[styles.charName, { color: theme.colors.textPrimary }]}>{c.name}</Text>
              <Text style={[styles.charSa, { color: theme.colors.gold }]}>{c.sanskritName}</Text>
              <Text style={[styles.charEpithet, { color: theme.colors.textMuted }]} numberOfLines={2}>
                {c.epithet}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 32, gap: 14 },
  title: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 24 },
  sub: { fontFamily: FONT_FAMILIES.devanagariRegular, fontSize: 12.5, marginTop: -8 },
  featureRow: { flexDirection: 'row', gap: 12 },
  featureFlex: { flex: 1 },
  featureCard: {
    borderRadius: 18,
    padding: 16,
    minHeight: 112,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(213,164,65,0.42)',
  },
  featureTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 16, color: '#FFFFFF', marginTop: 8 },
  featureSub: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 11.5, color: BRAND_COLORS.warmIvory },
  brandLabBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  labTitle: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 13.5 },
  labSub: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 11.5, marginTop: 2 },
  secTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 18, marginTop: 4 },
  chips: { gap: 8, paddingVertical: 2 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  charGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  charCard: {
    width: '47.5%',
    flexGrow: 1,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    gap: 4,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: BRAND_COLORS.templeGold,
    marginBottom: 4,
  },
  glyph: { fontSize: 25, color: BRAND_COLORS.warmIvory },
  charName: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 14, textAlign: 'center' },
  charSa: { fontFamily: FONT_FAMILIES.sanskritSemiBold, fontSize: 12.5 },
  charEpithet: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 11, textAlign: 'center' },
});
