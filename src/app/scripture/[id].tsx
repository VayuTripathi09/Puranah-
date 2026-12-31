import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { SacredButton } from '@/components/ui/SacredButton';
import { getScriptureById } from '@/data/scriptures';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { useLibraryStore } from '@/store/useLibraryStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

export default function ScriptureDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = usePuranahTheme();

  const scripture = getScriptureById(id ?? '');
  const offlineIds = useLibraryStore((s) => s.offlineScriptureIds);
  const toggleOffline = useLibraryStore((s) => s.toggleOfflineScripture);
  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const toggleBookmark = useLibraryStore((s) => s.toggleBookmark);
  const progress = useLibraryStore((s) => s.progressByScripture[id ?? '']);

  if (!scripture) {
    return (
      <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]}>
        <View style={styles.missing}>
          <Text style={[styles.missingTitle, { color: theme.colors.textPrimary }]}>
            Scripture not found
          </Text>
          <SacredButton label="Go Back" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const isOffline = offlineIds.includes(scripture.id);
  const isSaved = bookmarks.some((b) => b.id === `scripture-${scripture.id}`);
  const firstCh = scripture.chapters[0];

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[scripture.accentColor, scripture.coverSecondary]}
          style={styles.hero}
        >
          <View style={styles.heroTop}>
            <Pressable onPress={() => router.back()} style={styles.roundBtn} accessibilityLabel="Back">
              <Ionicons name="arrow-back" size={20} color={BRAND_COLORS.warmIvory} />
            </Pressable>
            <View style={styles.heroActions}>
              <Pressable
                onPress={() => toggleOffline(scripture.id)}
                style={styles.roundBtn}
                accessibilityLabel="Toggle offline storage"
              >
                <Ionicons
                  name={isOffline ? 'cloud-done' : 'cloud-download-outline'}
                  size={19}
                  color={isOffline ? BRAND_COLORS.morpankhTurquoise : BRAND_COLORS.warmIvory}
                />
              </Pressable>
              <Pressable
                onPress={() =>
                  toggleBookmark({
                    id: `scripture-${scripture.id}`,
                    kind: 'scripture',
                    refId: scripture.id,
                    scriptureId: scripture.id,
                    title: scripture.title,
                    subtitle: scripture.sanskritTitle,
                    snippet: scripture.subtitle,
                  })
                }
                style={styles.roundBtn}
                accessibilityLabel="Bookmark scripture"
              >
                <Ionicons
                  name={isSaved ? 'bookmark' : 'bookmark-outline'}
                  size={19}
                  color={BRAND_COLORS.templeGold}
                />
              </Pressable>
            </View>
          </View>

          <Text style={styles.cat}>{scripture.category} · {scripture.tradition}</Text>
          <Text style={styles.om}>ॐ</Text>
          <Text style={styles.sanskritTitle}>{scripture.sanskritTitle}</Text>
          <Text style={styles.title}>{scripture.title}</Text>
          <Text style={styles.subtitle}>{scripture.subtitle}</Text>
          <Text style={styles.meta}>
            {scripture.totalChaptersCount} traditional chapters · {scripture.chapters.length} curated chapter(s) included offline
          </Text>

          <View style={styles.ctaRow}>
            <SacredButton
              label={progress ? 'Resume Reading' : 'Start Reading'}
              icon="book"
              onPress={() =>
                router.push(
                  `/reader/${scripture.id}/${progress?.chapterId ?? firstCh.id}`
                )
              }
              style={{ flex: 1 }}
            />
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={[styles.desc, { color: theme.colors.textSecondary }]}>
            {scripture.description}
          </Text>

          <View style={styles.tagRow}>
            {scripture.tags.map((t) => (
              <View
                key={t}
                style={[styles.tag, { backgroundColor: theme.colors.badgeBackground }]}
              >
                <Text style={[styles.tagText, { color: theme.colors.badgeText }]}>{t}</Text>
              </View>
            ))}
          </View>

          <SacredDivider opacity={0.45} />

          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Available Chapters
          </Text>

          {scripture.chapters.map((ch) => (
            <Pressable
              key={ch.id}
              onPress={() => router.push(`/reader/${scripture.id}/${ch.id}`)}
              style={[
                styles.chCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.surfaceBorder,
                },
              ]}
            >
              <View style={styles.chNum}>
                <Text style={styles.chNumText}>{ch.number}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.chSa, { color: theme.colors.gold }]}>
                  {ch.sanskritTitle}
                </Text>
                <Text style={[styles.chTitle, { color: theme.colors.textPrimary }]}>
                  {ch.title}
                </Text>
                <Text style={[styles.chSummary, { color: theme.colors.textMuted }]}>
                  {ch.summary}
                </Text>
                <Text style={[styles.chMeta, { color: theme.colors.textSecondary }]}>
                  {ch.verses.length} featured verses · ~{ch.readingMinutes} min read
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.gold} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingBottom: 32 },
  hero: { padding: 20, paddingBottom: 26, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroActions: { flexDirection: 'row', gap: 10 },
  roundBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(29,8,16,0.45)',
    borderWidth: 1,
    borderColor: 'rgba(229,199,125,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cat: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.9,
    color: BRAND_COLORS.lightSaffron,
    textAlign: 'center',
    marginTop: 14,
    textTransform: 'uppercase',
  },
  om: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 34,
    color: BRAND_COLORS.templeGold,
    textAlign: 'center',
    marginTop: 6,
  },
  sanskritTitle: {
    fontFamily: FONT_FAMILIES.sanskritBold,
    fontSize: 22,
    color: BRAND_COLORS.warmIvory,
    textAlign: 'center',
  },
  title: {
    fontFamily: FONT_FAMILIES.sansExtraBold,
    fontSize: 30,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 2,
  },
  subtitle: {
    fontFamily: FONT_FAMILIES.sansMedium,
    fontSize: 14,
    color: BRAND_COLORS.mutedGold,
    textAlign: 'center',
    marginTop: 4,
  },
  meta: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 12,
    color: BRAND_COLORS.lightSaffron,
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.88,
  },
  ctaRow: { flexDirection: 'row', marginTop: 18 },
  body: { padding: 16, gap: 14 },
  desc: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 14.5, lineHeight: 22 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  tagText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  secTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 18 },
  chCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  chNum: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: BRAND_COLORS.vermilion,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chNumText: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 16, color: BRAND_COLORS.warmIvory },
  chSa: { fontFamily: FONT_FAMILIES.sanskritSemiBold, fontSize: 12.5 },
  chTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 15.5 },
  chSummary: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 12.5, lineHeight: 17, marginTop: 2 },
  chMeta: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 11, marginTop: 4 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  missingTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 20 },
});
