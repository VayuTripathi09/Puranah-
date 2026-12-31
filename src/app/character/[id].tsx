import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { SacredButton } from '@/components/ui/SacredButton';
import { getCharacterById } from '@/data/characters';
import { getScriptureById } from '@/data/scriptures';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { useLibraryStore } from '@/store/useLibraryStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = usePuranahTheme();
  const character = getCharacterById(id ?? '');
  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const toggleBookmark = useLibraryStore((s) => s.toggleBookmark);

  if (!character) {
    return (
      <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]}>
        <View style={styles.missing}>
          <Text style={{ color: theme.colors.textPrimary, fontFamily: FONT_FAMILIES.sansBold }}>
            Character not found
          </Text>
          <SacredButton label="Go Back" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const isSaved = bookmarks.some((b) => b.id === `char-${character.id}`);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[character.accentColor, character.secondaryColor]}
          style={styles.hero}
        >
          <View style={styles.heroTop}>
            <Pressable onPress={() => router.back()} style={styles.roundBtn} accessibilityLabel="Back">
              <Ionicons name="arrow-back" size={20} color={BRAND_COLORS.warmIvory} />
            </Pressable>
            <Pressable
              onPress={() =>
                toggleBookmark({
                  id: `char-${character.id}`,
                  kind: 'character',
                  refId: character.id,
                  title: character.name,
                  subtitle: character.epithet,
                  snippet: character.teachings,
                })
              }
              style={styles.roundBtn}
              accessibilityLabel="Bookmark character"
            >
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={19}
                color={BRAND_COLORS.templeGold}
              />
            </Pressable>
          </View>

          <View style={styles.emblemCircle}>
            <Text style={styles.glyph}>{character.iconGlyph}</Text>
          </View>
          <Text style={styles.group}>{character.group}</Text>
          <Text style={styles.sanskrit}>{character.sanskritName}</Text>
          <Text style={styles.name}>{character.name}</Text>
          <Text style={styles.epithet}>{character.epithet}</Text>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={[styles.summary, { color: theme.colors.textSecondary }]}>
            {character.summary}
          </Text>

          <View
            style={[
              styles.teachingBox,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorderStrong },
            ]}
          >
            <Text style={[styles.kicker, { color: theme.colors.gold }]}>CORE TEACHING</Text>
            <Text style={[styles.teachingText, { color: theme.colors.textPrimary }]}>
              “{character.teachings}”
            </Text>
          </View>

          {character.primaryVerseRef && (
            <SacredButton
              label={`Read ${character.primaryVerseRef.label}`}
              icon="book"
              onPress={() =>
                router.push(
                  `/reader/${character.primaryVerseRef!.scriptureId}/${character.primaryVerseRef!.chapterId}`
                )
              }
            />
          )}

          <SacredDivider opacity={0.4} />

          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>Attributes</Text>
          <View style={styles.chipRow}>
            {character.attributes.map((a) => (
              <View key={a} style={[styles.chip, { backgroundColor: theme.colors.badgeBackground }]}>
                <Text style={[styles.chipText, { color: theme.colors.badgeText }]}>{a}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
            Sacred Symbols
          </Text>
          <View style={styles.chipRow}>
            {character.symbols.map((sym) => (
              <View
                key={sym}
                style={[styles.chip, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.surfaceBorder }]}
              >
                <Text style={[styles.chipText, { color: theme.colors.textSecondary }]}>{sym}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>Lineage</Text>
          <View
            style={[
              styles.lineageCard,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
            ]}
          >
            {character.lineage.map((row) => (
              <View key={row.label} style={styles.lineageRow}>
                <Text style={[styles.lineageLabel, { color: theme.colors.gold }]}>{row.label}</Text>
                <Text style={[styles.lineageVal, { color: theme.colors.textPrimary }]}>
                  {row.value}
                </Text>
              </View>
            ))}
          </View>

          {character.scriptureIds.length > 0 && (
            <>
              <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
                Featured Scriptures
              </Text>
              <View style={styles.chipRow}>
                {character.scriptureIds.map((sid) => {
                  const s = getScriptureById(sid);
                  if (!s) return null;
                  return (
                    <Pressable
                      key={sid}
                      onPress={() => router.push(`/scripture/${sid}`)}
                      style={[styles.linkPill, { borderColor: theme.colors.surfaceBorderStrong }]}
                    >
                      <Ionicons name="book-outline" size={14} color={theme.colors.gold} />
                      <Text style={[styles.linkPillText, { color: theme.colors.textPrimary }]}>
                        {s.title}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </>
          )}

          {character.relatedCharacterIds.length > 0 && (
            <>
              <Text style={[styles.secTitle, { color: theme.colors.textPrimary }]}>
                Related Figures
              </Text>
              <View style={styles.chipRow}>
                {character.relatedCharacterIds.map((rid) => {
                  const rel = getCharacterById(rid);
                  if (!rel) return null;
                  return (
                    <Pressable
                      key={rid}
                      onPress={() => router.push(`/character/${rid}`)}
                      style={[styles.linkPill, { borderColor: theme.colors.surfaceBorder }]}
                    >
                      <Text style={{ fontSize: 15, color: theme.colors.gold }}>{rel.iconGlyph}</Text>
                      <Text style={[styles.linkPillText, { color: theme.colors.textPrimary }]}>
                        {rel.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  scroll: { paddingBottom: 34 },
  hero: {
    padding: 20,
    paddingBottom: 26,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroTop: { width: '100%', flexDirection: 'row', justifyContent: 'space-between' },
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
  emblemCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(29,8,16,0.38)',
    borderWidth: 2,
    borderColor: BRAND_COLORS.templeGold,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  glyph: { fontSize: 38, color: BRAND_COLORS.warmIvory },
  group: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: BRAND_COLORS.lightSaffron,
    marginTop: 10,
  },
  sanskrit: { fontFamily: FONT_FAMILIES.sanskritBold, fontSize: 19, color: BRAND_COLORS.templeGold, marginTop: 2 },
  name: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 28, color: '#FFFFFF' },
  epithet: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 13.5, color: BRAND_COLORS.warmIvory, textAlign: 'center', marginTop: 4 },
  body: { padding: 16, gap: 12 },
  summary: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 14.5, lineHeight: 22 },
  teachingBox: { borderRadius: 16, padding: 16, borderWidth: 1, gap: 6 },
  kicker: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 10, letterSpacing: 1 },
  teachingText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 15, lineHeight: 22, fontStyle: 'italic' },
  secTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 17, marginTop: 4 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999 },
  chipText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12.5 },
  lineageCard: { borderRadius: 16, padding: 14, borderWidth: 1, gap: 10 },
  lineageRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  lineageLabel: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12.5 },
  lineageVal: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 13, flex: 1, textAlign: 'right' },
  linkPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  linkPillText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12.5 },
});
