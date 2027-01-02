import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { PuranahLogo } from '@/components/brand/PuranahLogo';
import { SacredDivider, TempleCornerPattern } from '@/components/brand/SacredOrnament';
import { ScriptureCoverCard } from '@/components/ui/ScriptureCoverCard';
import { CHARACTERS } from '@/data/characters';
import { DAILY_SHLOKA, SCRIPTURES, getScriptureById } from '@/data/scriptures';
import { STORIES } from '@/data/stories';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { playTempleBellChime } from '@/services/audio/engine';
import { useLibraryStore } from '@/store/useLibraryStore';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import { triggerHaptic } from '@/utils/haptics';

export default function HomeScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const displayName = usePreferencesStore((s) => s.displayName);
  const progressByScripture = useLibraryStore((s) => s.progressByScripture);
  const offlineScriptureIds = useLibraryStore((s) => s.offlineScriptureIds);
  const toggleBookmark = useLibraryStore((s) => s.toggleBookmark);
  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const xp = useLibraryStore((s) => s.xp);
  const streakDays = useLibraryStore((s) => s.streakDays);

  const dailyScripture = useMemo(() => getScriptureById(DAILY_SHLOKA.scriptureId), []);
  const dailyChapter = dailyScripture?.chapters.find((c) => c.id === DAILY_SHLOKA.chapterId);
  const dailyVerse = dailyChapter?.verses.find((v) => v.id === DAILY_SHLOKA.verseId);
  const isDailyBookmarked = bookmarks.some((b) => b.id === `verse-${DAILY_SHLOKA.verseId}`);

  const featuredStory = STORIES[0];
  const continueProg = progressByScripture['bhagavad-gita'];
  const continueScripture = continueProg ? getScriptureById(continueProg.scriptureId) : SCRIPTURES[0];

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      {/* Top Brand Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.brandRow}
          onPress={() => router.push('/brand-showcase')}
          accessibilityLabel="Inspect PURANAH Brand and 3D Emblem Lab"
        >
          <PuranahLogo size={38} variant="icon" />
          <View>
            <Text style={[styles.brandEn, { color: theme.colors.gold }]}>PURANAH</Text>
            <Text style={[styles.brandHi, { color: theme.colors.textMuted }]}>पुराण · {displayName}</Text>
          </View>
        </Pressable>

        <View style={styles.headerActions}>
          <Pressable
            onPress={() => router.push('/companion')}
            style={[styles.iconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder }]}
            accessibilityLabel="Open Acharya AI Companion"
          >
            <Ionicons name="sparkles" size={18} color={theme.colors.gold} />
          </Pressable>
          <Pressable
            onPress={() => router.push('/bookmarks')}
            style={[styles.iconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder }]}
            accessibilityLabel="Open Bookmarks"
          >
            <Ionicons name="bookmark" size={18} color={theme.colors.gold} />
          </Pressable>
          <Pressable
            onPress={() => router.push('/profile')}
            style={[styles.iconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder }]}
            accessibilityLabel="Open Profile and Settings"
          >
            <Ionicons name="person-circle-outline" size={20} color={theme.colors.gold} />
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Streak & Wisdom XP Bar */}
        <View style={styles.statsRow}>
          <View style={[styles.statPill, { backgroundColor: theme.colors.badgeBackground }]}>
            <Ionicons name="flame" size={14} color={BRAND_COLORS.saffron} />
            <Text style={[styles.statText, { color: theme.colors.badgeText }]}>
              {streakDays}-Day Streak
            </Text>
          </View>
          <View style={[styles.statPill, { backgroundColor: theme.colors.badgeBackground }]}>
            <Ionicons name="star" size={14} color={theme.colors.gold} />
            <Text style={[styles.statText, { color: theme.colors.badgeText }]}>{xp} Wisdom XP</Text>
          </View>
          <Pressable
            onPress={() => router.push('/intro')}
            style={[styles.statPill, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.surfaceBorder }]}
          >
            <Ionicons name="play" size={12} color={theme.colors.gold} />
            <Text style={[styles.statText, { color: theme.colors.textSecondary }]}>Temple tour</Text>
          </Pressable>
        </View>

        {/* Daily Sacred Shloka Hero Card */}
        {dailyVerse && dailyScripture && (
          <LinearGradient
            colors={[BRAND_COLORS.deepMaroon, '#4B1926', BRAND_COLORS.vermilionDeep]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.shlokaCard, theme.shadows.card]}
          >
            <View style={styles.cornerDecor}>
              <TempleCornerPattern size={108} opacity={0.22} />
            </View>
            <View style={styles.shlokaTop}>
              <Text style={styles.shlokaLabel}>DAILY SHLOKA · {DAILY_SHLOKA.sourceLabel}</Text>
              <View style={styles.shlokaBtns}>
                <Pressable
                  hitSlop={10}
                  onPress={() => {
                    triggerHaptic('light');
                    playTempleBellChime(true);
                  }}
                  accessibilityLabel="Ring temple bell"
                >
                  <Ionicons name="notifications-outline" size={19} color={BRAND_COLORS.templeGold} />
                </Pressable>
                <Pressable
                  hitSlop={10}
                  onPress={() => {
                    triggerHaptic('light');
                    toggleBookmark({
                      id: `verse-${dailyVerse.id}`,
                      kind: 'verse',
                      refId: dailyVerse.id,
                      scriptureId: dailyScripture.id,
                      chapterId: DAILY_SHLOKA.chapterId,
                      title: DAILY_SHLOKA.sourceLabel,
                      subtitle: dailyChapter?.title ?? '',
                      snippet: dailyVerse.sanskrit.split('\n')[0],
                    });
                  }}
                  accessibilityLabel="Bookmark daily shloka"
                >
                  <Ionicons
                    name={isDailyBookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={19}
                    color={BRAND_COLORS.templeGold}
                  />
                </Pressable>
              </View>
            </View>

            <Text style={styles.shlokaSanskrit}>{dailyVerse.sanskrit}</Text>
            <Text style={styles.shlokaIast}>{dailyVerse.transliteration}</Text>
            <SacredDivider color={BRAND_COLORS.templeGold} opacity={0.5} />
            <Text style={styles.shlokaEnglish}>{dailyVerse.english}</Text>
            <Text style={styles.shlokaHindi}>{dailyVerse.hindi}</Text>

            <Pressable
              onPress={() =>
                router.push(`/reader/${dailyScripture.id}/${DAILY_SHLOKA.chapterId}`)
              }
              style={styles.shlokaCta}
            >
              <Text style={styles.shlokaCtaText}>Read Commentary & Word Glossary</Text>
              <Ionicons name="arrow-forward" size={16} color={BRAND_COLORS.maroonObsidian} />
            </Pressable>
          </LinearGradient>
        )}

        {/* Continue Reading */}
        {continueScripture && (
          <Pressable
            onPress={() =>
              router.push(
                `/reader/${continueScripture.id}/${continueProg?.chapterId ?? continueScripture.chapters[0].id}`
              )
            }
            style={[
              styles.continueCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.surfaceBorder,
              },
              theme.shadows.card,
            ]}
          >
            <View style={[styles.continueIcon, { backgroundColor: continueScripture.accentColor }]}>
              <Text style={styles.continueOm}>ॐ</Text>
            </View>
            <View style={styles.continueMeta}>
              <Text style={[styles.kicker, { color: theme.colors.secondary }]}>CONTINUE READING</Text>
              <Text style={[styles.continueTitle, { color: theme.colors.textPrimary }]}>
                {continueScripture.title}
              </Text>
              <Text style={[styles.continueSub, { color: theme.colors.textMuted }]}>
                {continueScripture.sanskritTitle} · {continueProg?.percentComplete ?? 0}% complete
              </Text>
              <View style={styles.progTrack}>
                <View
                  style={[
                    styles.progFill,
                    { width: `${continueProg?.percentComplete ?? 10}%` },
                  ]}
                />
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.gold} />
          </Pressable>
        )}

        {/* Quick Spiritual Actions */}
        <View style={styles.quickGrid}>
          {[
            {
              label: 'Ask Acharya AI',
              sub: 'Scripture Q&A',
              icon: 'sparkles' as const,
              color: '#1D4E89',
              route: '/companion',
            },
            {
              label: '108 Japa Mala',
              sub: 'Mindful Counter',
              icon: 'radio-button-on' as const,
              color: '#A83216',
              route: '/(tabs)/devotional',
            },
            {
              label: 'Wisdom Quiz',
              sub: 'Earn XP',
              icon: 'trophy' as const,
              color: '#B88636',
              route: '/quiz',
            },
            {
              label: '3D Brand Lab',
              sub: 'GLB & SVGs',
              icon: 'cube' as const,
              color: '#0E7C66',
              route: '/brand-showcase',
            },
          ].map((item) => (
            <Pressable
              key={item.label}
              onPress={() => router.push(item.route as '/companion')}
              style={[
                styles.quickTile,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.surfaceBorder,
                },
              ]}
            >
              <View style={[styles.quickIcon, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={18} color="#FFF9EE" />
              </View>
              <Text style={[styles.quickLabel, { color: theme.colors.textPrimary }]}>
                {item.label}
              </Text>
              <Text style={[styles.quickSub, { color: theme.colors.textMuted }]}>{item.sub}</Text>
            </Pressable>
          ))}
        </View>

        {/* Sacred Library Shelf */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>
              Sacred Scripture Library
            </Text>
            <Text style={[styles.sectionSub, { color: theme.colors.textMuted }]}>
              Vedas, Puranas, Epics & Upanishads
            </Text>
          </View>
          <Pressable onPress={() => router.push('/(tabs)/library')}>
            <Text style={[styles.seeAll, { color: theme.colors.gold }]}>View All</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shelf}
        >
          {SCRIPTURES.map((s) => (
            <ScriptureCoverCard
              key={s.id}
              scripture={s}
              progressPercent={progressByScripture[s.id]?.percentComplete ?? 0}
              offlineSaved={offlineScriptureIds.includes(s.id)}
              onPress={() => router.push(`/scripture/${s.id}`)}
            />
          ))}
        </ScrollView>

        {/* Featured Cinematic Story */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>
            Featured Mythology Story
          </Text>
          <Pressable onPress={() => router.push('/(tabs)/stories')}>
            <Text style={[styles.seeAll, { color: theme.colors.gold }]}>More Stories</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => router.push(`/story/${featuredStory.id}`)}>
          <LinearGradient
            colors={[featuredStory.coverStart, featuredStory.coverEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.storyBanner, theme.shadows.card]}
          >
            <View style={styles.storyBadge}>
              <Text style={styles.storyBadgeText}>
                INTERACTIVE · {featuredStory.scenes.length} SCENES · {featuredStory.durationMinutes} MIN
              </Text>
            </View>
            <Text style={styles.storySanskrit}>{featuredStory.sanskritTitle}</Text>
            <Text style={styles.storyTitle}>{featuredStory.title}</Text>
            <Text style={styles.storySummary}>{featuredStory.summary}</Text>
            <View style={styles.storyPlayRow}>
              <Ionicons name="play-circle" size={22} color={BRAND_COLORS.templeGold} />
              <Text style={styles.storyPlayText}>Begin Story Experience</Text>
            </View>
          </LinearGradient>
        </Pressable>

        {/* Characters Spotlight */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>
            Deities, Heroes & Sages
          </Text>
          <Pressable onPress={() => router.push('/(tabs)/explore')}>
            <Text style={[styles.seeAll, { color: theme.colors.gold }]}>Explore All</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shelf}
        >
          {CHARACTERS.slice(0, 6).map((c) => (
            <Pressable
              key={c.id}
              onPress={() => router.push(`/character/${c.id}`)}
              style={[
                styles.charCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.surfaceBorder,
                },
              ]}
            >
              <LinearGradient
                colors={[c.accentColor, c.secondaryColor]}
                style={styles.charAvatar}
              >
                <Text style={styles.charGlyph}>{c.iconGlyph}</Text>
              </LinearGradient>
              <Text style={[styles.charName, { color: theme.colors.textPrimary }]} numberOfLines={1}>
                {c.name}
              </Text>
              <Text style={[styles.charSanskrit, { color: theme.colors.gold }]} numberOfLines={1}>
                {c.sanskritName}
              </Text>
              <Text style={[styles.charGroup, { color: theme.colors.textMuted }]}>{c.group}</Text>
            </Pressable>
          ))}
        </ScrollView>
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
    paddingVertical: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandEn: {
    fontFamily: FONT_FAMILIES.sansExtraBold,
    fontSize: 16,
    letterSpacing: 2.2,
  },
  brandHi: {
    fontFamily: FONT_FAMILIES.devanagariMedium,
    fontSize: 11.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 28,
    gap: 16,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 11.5,
  },
  shlokaCard: {
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 65, 0.48)',
    overflow: 'hidden',
    position: 'relative',
  },
  cornerDecor: {
    position: 'absolute',
    right: -8,
    top: -8,
  },
  shlokaTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  shlokaLabel: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.1,
    color: BRAND_COLORS.lightSaffron,
  },
  shlokaBtns: {
    flexDirection: 'row',
    gap: 14,
  },
  shlokaSanskrit: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 20,
    lineHeight: 33,
    color: BRAND_COLORS.warmIvory,
  },
  shlokaIast: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 12.5,
    lineHeight: 19,
    color: BRAND_COLORS.mutedGold,
    fontStyle: 'italic',
    marginTop: 6,
  },
  shlokaEnglish: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: '#FFF9EE',
  },
  shlokaHindi: {
    fontFamily: FONT_FAMILIES.devanagariRegular,
    fontSize: 13,
    lineHeight: 21,
    color: BRAND_COLORS.lightSaffron,
    marginTop: 6,
    opacity: 0.92,
  },
  shlokaCta: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: BRAND_COLORS.templeGold,
    paddingVertical: 11,
    borderRadius: 999,
  },
  shlokaCtaText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 13,
    color: BRAND_COLORS.maroonObsidian,
  },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  continueIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueOm: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 22,
    color: BRAND_COLORS.templeGold,
  },
  continueMeta: { flex: 1 },
  kicker: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 10,
    letterSpacing: 0.9,
  },
  continueTitle: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 16,
  },
  continueSub: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 12,
  },
  progTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(213, 164, 65, 0.2)',
    overflow: 'hidden',
    marginTop: 6,
  },
  progFill: {
    height: '100%',
    backgroundColor: BRAND_COLORS.saffron,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickTile: {
    width: '48%',
    flexGrow: 1,
    padding: 13,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
  },
  quickIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  quickLabel: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 13.5,
  },
  quickSub: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 11.5,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: {
    fontFamily: FONT_FAMILIES.sansBold,
    fontSize: 18,
  },
  sectionSub: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 12,
  },
  seeAll: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 13,
  },
  shelf: {
    gap: 12,
    paddingVertical: 4,
  },
  storyBanner: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 65, 0.42)',
    gap: 6,
  },
  storyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,241,214,0.16)',
  },
  storyBadgeText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 9.5,
    letterSpacing: 0.9,
    color: BRAND_COLORS.lightSaffron,
  },
  storySanskrit: {
    fontFamily: FONT_FAMILIES.sanskritSemiBold,
    fontSize: 15,
    color: BRAND_COLORS.templeGold,
    marginTop: 4,
  },
  storyTitle: {
    fontFamily: FONT_FAMILIES.sansExtraBold,
    fontSize: 22,
    color: BRAND_COLORS.cream,
  },
  storySummary: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: BRAND_COLORS.warmIvory,
    opacity: 0.92,
  },
  storyPlayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  storyPlayText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 13.5,
    color: BRAND_COLORS.templeGold,
  },
  charCard: {
    width: 126,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    gap: 4,
  },
  charAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    borderWidth: 1.5,
    borderColor: BRAND_COLORS.templeGold,
  },
  charGlyph: {
    fontSize: 24,
    color: BRAND_COLORS.warmIvory,
  },
  charName: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 12.5,
  },
  charSanskrit: {
    fontFamily: FONT_FAMILIES.devanagariMedium,
    fontSize: 11.5,
  },
  charGroup: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 10.5,
  },
});
