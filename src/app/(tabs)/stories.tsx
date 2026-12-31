import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { STORIES } from '@/data/stories';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

const AGE_FILTERS = ['All', 'All Ages', 'Young Explorers', 'Students & Families'];

export default function StoriesScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const [ageFilter, setAgeFilter] = useState('All');

  const filtered = STORIES.filter((s) => ageFilter === 'All' || s.ageGroup === ageFilter);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Mythology Stories</Text>
        <Text style={[styles.sub, { color: theme.colors.textMuted }]}>
          कथा · Interactive cinematic chapters with choices & reflections
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={styles.filterContent}
      >
        {AGE_FILTERS.map((f) => {
          const active = ageFilter === f;
          return (
            <Pressable
              key={f}
              onPress={() => setAgeFilter(f)}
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
                {f}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((story) => (
          <Pressable key={story.id} onPress={() => router.push(`/story/${story.id}`)}>
            <LinearGradient
              colors={[story.coverStart, story.coverEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.card, theme.shadows.card]}
            >
              <View style={styles.cardTop}>
                <View style={styles.pill}>
                  <Text style={styles.pillText}>{story.ageGroup}</Text>
                </View>
                <View style={styles.metaBadge}>
                  <Ionicons name="time-outline" size={12} color={BRAND_COLORS.lightSaffron} />
                  <Text style={styles.metaText}>
                    {story.durationMinutes} min · {story.scenes.length} scenes
                  </Text>
                </View>
              </View>

              <Text style={styles.sanskrit}>{story.sanskritTitle}</Text>
              <Text style={styles.storyTitle}>{story.title}</Text>
              <Text style={styles.source}>{story.sourceLabel}</Text>
              <Text style={styles.summary}>{story.summary}</Text>

              <View style={styles.playRow}>
                <View style={[styles.playBtn, { backgroundColor: story.accentColor }]}>
                  <Ionicons name="play" size={14} color={BRAND_COLORS.maroonObsidian} />
                  <Text style={styles.playText}>Start Interactive Story</Text>
                </View>
              </View>
            </LinearGradient>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 6 },
  title: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 24 },
  sub: { fontFamily: FONT_FAMILIES.devanagariRegular, fontSize: 12.5, marginTop: 2 },
  filterRow: { maxHeight: 46, marginTop: 4 },
  filterContent: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  list: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 28, gap: 16 },
  card: {
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(213,164,65,0.42)',
    gap: 5,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,241,214,0.16)',
  },
  pillText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 10, color: BRAND_COLORS.lightSaffron },
  metaBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 11.5, color: BRAND_COLORS.lightSaffron },
  sanskrit: { fontFamily: FONT_FAMILIES.sanskritSemiBold, fontSize: 15, color: BRAND_COLORS.templeGold },
  storyTitle: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 22, color: '#FFFFFF' },
  source: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12, color: BRAND_COLORS.mutedGold },
  summary: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: BRAND_COLORS.warmIvory,
    marginTop: 4,
  },
  playRow: { marginTop: 10, flexDirection: 'row' },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  playText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 13,
    color: BRAND_COLORS.maroonObsidian,
  },
});
