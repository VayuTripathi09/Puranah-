import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScriptureCoverCard } from '@/components/ui/ScriptureCoverCard';
import { SCRIPTURES } from '@/data/scriptures';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { useLibraryStore } from '@/store/useLibraryStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import type { ScriptureCategory } from '@/types/models';

const CATEGORIES: ('All' | ScriptureCategory)[] = [
  'All',
  'Vedas',
  'Puranas',
  'Itihasa',
  'Gita & Philosophy',
  'Upanishads',
];

export default function LibraryScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<'All' | ScriptureCategory>('All');
  const [onlyOffline, setOnlyOffline] = useState(false);

  const progressByScripture = useLibraryStore((s) => s.progressByScripture);
  const offlineScriptureIds = useLibraryStore((s) => s.offlineScriptureIds);
  const toggleOfflineScripture = useLibraryStore((s) => s.toggleOfflineScripture);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCRIPTURES.filter((s) => {
      if (selectedCat !== 'All' && s.category !== selectedCat) return false;
      if (onlyOffline && !offlineScriptureIds.includes(s.id)) return false;
      if (!q) return true;
      return `${s.title} ${s.sanskritTitle} ${s.subtitle} ${s.description} ${s.tags.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, selectedCat, onlyOffline, offlineScriptureIds]);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Scripture Library</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          पुस्तकालय · {SCRIPTURES.length} curated texts available offline-first
        </Text>
      </View>

      {/* Search Bar */}
      <View
        style={[
          styles.searchBox,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
        ]}
      >
        <Ionicons name="search" size={18} color={theme.colors.gold} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search Gita, Rigveda, Shiva Purana, dharma..."
          placeholderTextColor={theme.colors.textMuted}
          style={[styles.searchInput, { color: theme.colors.textPrimary }]}
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={theme.colors.textMuted} />
          </Pressable>
        )}
      </View>

      {/* Category Filter Chips */}
      <View style={styles.chipsOuter}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCat(cat)}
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
                  {cat}
                </Text>
              </Pressable>
            );
          })}
          <Pressable
            onPress={() => setOnlyOffline(!onlyOffline)}
            style={[
              styles.chip,
              {
                backgroundColor: onlyOffline ? BRAND_COLORS.vermilion : theme.colors.surface,
                borderColor: onlyOffline ? BRAND_COLORS.vermilion : theme.colors.surfaceBorder,
              },
            ]}
          >
            <Ionicons
              name="cloud-done-outline"
              size={14}
              color={onlyOffline ? BRAND_COLORS.cream : theme.colors.gold}
            />
            <Text
              style={[
                styles.chipText,
                { color: onlyOffline ? BRAND_COLORS.cream : theme.colors.textSecondary },
              ]}
            >
              Offline ({offlineScriptureIds.length})
            </Text>
          </Pressable>
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="book-outline" size={38} color={theme.colors.textMuted} />
            <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
              No scriptures match your filter.
            </Text>
          </View>
        ) : (
          filtered.map((s) => {
            const isOffline = offlineScriptureIds.includes(s.id);
            const prog = progressByScripture[s.id]?.percentComplete ?? 0;
            return (
              <View
                key={s.id}
                style={[
                  styles.rowCard,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.surfaceBorder,
                  },
                  theme.shadows.card,
                ]}
              >
                <ScriptureCoverCard
                  scripture={s}
                  compact
                  width={122}
                  progressPercent={prog}
                  offlineSaved={isOffline}
                  onPress={() => router.push(`/scripture/${s.id}`)}
                />
                <View style={styles.rowInfo}>
                  <Pressable onPress={() => router.push(`/scripture/${s.id}`)}>
                    <Text style={[styles.rowSanskrit, { color: theme.colors.gold }]}>
                      {s.sanskritTitle}
                    </Text>
                    <Text style={[styles.rowTitle, { color: theme.colors.textPrimary }]}>
                      {s.title}
                    </Text>
                    <Text style={[styles.rowSub, { color: theme.colors.textSecondary }]}>
                      {s.subtitle}
                    </Text>
                    <Text
                      style={[styles.rowDesc, { color: theme.colors.textMuted }]}
                      numberOfLines={3}
                    >
                      {s.description}
                    </Text>
                  </Pressable>

                  <View style={styles.rowActions}>
                    <Pressable
                      onPress={() => router.push(`/scripture/${s.id}`)}
                      style={[styles.openPill, { backgroundColor: theme.colors.gold }]}
                    >
                      <Text style={styles.openPillText}>{prog > 0 ? 'Resume' : 'Explore'}</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => toggleOfflineScripture(s.id)}
                      style={[
                        styles.offlineBtn,
                        { borderColor: theme.colors.surfaceBorderStrong },
                      ]}
                      accessibilityLabel={`Toggle offline save for ${s.title}`}
                    >
                      <Ionicons
                        name={isOffline ? 'cloud-done' : 'cloud-download-outline'}
                        size={16}
                        color={isOffline ? BRAND_COLORS.morpankhTurquoise : theme.colors.gold}
                      />
                      <Text style={[styles.offlineText, { color: theme.colors.textSecondary }]}>
                        {isOffline ? 'Saved' : 'Save Offline'}
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 8 },
  title: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 24 },
  subtitle: { fontFamily: FONT_FAMILIES.devanagariRegular, fontSize: 12.5, marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 4,
    paddingHorizontal: 14,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 14,
    paddingVertical: 10,
  },
  chipsOuter: { marginTop: 10, marginBottom: 6 },
  chips: { paddingHorizontal: 16, gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  list: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 28, gap: 14 },
  rowCard: {
    flexDirection: 'row',
    gap: 14,
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
  },
  rowInfo: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 8,
  },
  rowSanskrit: { fontFamily: FONT_FAMILIES.sanskritSemiBold, fontSize: 12.5 },
  rowTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 17, marginTop: 1 },
  rowSub: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12 },
  rowDesc: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 12, lineHeight: 17, marginTop: 4 },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  openPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  openPillText: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 12,
    color: BRAND_COLORS.maroonObsidian,
  },
  offlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  offlineText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 11.5 },
  empty: { alignItems: 'center', paddingVertical: 50, gap: 10 },
  emptyText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 14 },
});
