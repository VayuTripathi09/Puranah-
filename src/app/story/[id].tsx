import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { SacredButton } from '@/components/ui/SacredButton';
import { getCharacterById } from '@/data/characters';
import { getStoryById } from '@/data/stories';
import { useLibraryStore } from '@/store/useLibraryStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import { triggerHaptic } from '@/utils/haptics';

export default function StoryPlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const story = getStoryById(id ?? '');
  const toggleBookmark = useLibraryStore((s) => s.toggleBookmark);
  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const addXp = useLibraryStore((s) => s.addXp);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  if (!story) {
    return (
      <SafeAreaView style={styles.missing}>
        <Text style={styles.missingText}>Story not found</Text>
        <SacredButton label="Back" onPress={() => router.back()} />
      </SafeAreaView>
    );
  }

  const scene = story.scenes[sceneIndex];
  const isLast = sceneIndex === story.scenes.length - 1;
  const isSaved = bookmarks.some((b) => b.id === `story-${story.id}`);

  const goScene = (next: number) => {
    triggerHaptic('light');
    setSceneIndex(next);
    setSelectedChoice(null);
  };

  return (
    <LinearGradient
      colors={[scene.backdropStart, scene.backdropEnd, BRAND_COLORS.maroonObsidian]}
      style={styles.root}
    >
      <SafeAreaView style={styles.safe}>
        {/* Top bar */}
        <View style={styles.top}>
          <Pressable onPress={() => router.back()} style={styles.roundBtn} accessibilityLabel="Close story">
            <Ionicons name="close" size={20} color={BRAND_COLORS.warmIvory} />
          </Pressable>
          <View style={styles.topCenter}>
            <Text style={styles.storyName} numberOfLines={1}>
              {story.title}
            </Text>
            <Text style={styles.sceneCounter}>
              Scene {scene.sceneNumber} of {story.scenes.length}
            </Text>
          </View>
          <Pressable
            onPress={() =>
              toggleBookmark({
                id: `story-${story.id}`,
                kind: 'story',
                refId: story.id,
                title: story.title,
                subtitle: story.sourceLabel,
                snippet: story.summary,
              })
            }
            style={styles.roundBtn}
            accessibilityLabel="Bookmark story"
          >
            <Ionicons
              name={isSaved ? 'bookmark' : 'bookmark-outline'}
              size={18}
              color={BRAND_COLORS.templeGold}
            />
          </Pressable>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressRow}>
          {story.scenes.map((sc, i) => (
            <Pressable
              key={sc.id}
              onPress={() => goScene(i)}
              style={[
                styles.progSeg,
                {
                  backgroundColor:
                    i <= sceneIndex ? scene.accentColor : 'rgba(255,241,214,0.22)',
                },
              ]}
            />
          ))}
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={[styles.medallion, { borderColor: scene.accentColor }]}>
            <Text style={[styles.medallionOm, { color: scene.accentColor }]}>ॐ</Text>
          </View>

          <Text style={[styles.sceneSanskrit, { color: scene.accentColor }]}>
            {story.sanskritTitle}
          </Text>
          <Text style={styles.sceneTitle}>{scene.title}</Text>
          <Text style={styles.narration}>{scene.narration}</Text>

          {scene.sanskritQuote && (
            <View style={[styles.quoteCard, { borderColor: scene.accentColor }]}>
              <Text style={styles.quoteSa}>{scene.sanskritQuote}</Text>
              <Text style={styles.quoteEn}>{scene.quoteMeaning}</Text>
            </View>
          )}

          {scene.choices && (
            <View style={styles.choiceBlock}>
              <Text style={styles.choiceKicker}>CHOOSE YOUR PERSPECTIVE</Text>
              {scene.choices.map((ch, idx) => {
                const active = selectedChoice === idx;
                return (
                  <Pressable
                    key={ch.label}
                    onPress={() => {
                      triggerHaptic('light');
                      setSelectedChoice(idx);
                    }}
                    style={[
                      styles.choiceBtn,
                      active && {
                        borderColor: scene.accentColor,
                        backgroundColor: 'rgba(213,164,65,0.18)',
                      },
                    ]}
                  >
                    <Text style={styles.choiceLabel}>{ch.label}</Text>
                    {active && <Text style={styles.choiceInsight}>{ch.insight}</Text>}
                  </Pressable>
                );
              })}
            </View>
          )}

          {scene.reflectionPrompt && (
            <View style={styles.reflectBox}>
              <Ionicons name="bulb-outline" size={16} color={BRAND_COLORS.templeGold} />
              <Text style={styles.reflectText}>{scene.reflectionPrompt}</Text>
            </View>
          )}

          {scene.characterIds.length > 0 && (
            <>
              <SacredDivider opacity={0.35} />
              <Text style={styles.cameoLabel}>FEATURED CHARACTERS</Text>
              <View style={styles.cameoRow}>
                {scene.characterIds.map((cid) => {
                  const char = getCharacterById(cid);
                  if (!char) return null;
                  return (
                    <Pressable
                      key={cid}
                      onPress={() => router.push(`/character/${char.id}`)}
                      style={styles.cameoChip}
                    >
                      <Text style={styles.cameoGlyph}>{char.iconGlyph}</Text>
                      <Text style={styles.cameoName}>{char.name}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </>
          )}
        </ScrollView>

        <View style={styles.footer}>
          {sceneIndex > 0 && (
            <SacredButton
              label="Previous"
              variant="outline"
              onPress={() => goScene(sceneIndex - 1)}
              style={{ minWidth: 112 }}
            />
          )}
          <SacredButton
            label={isLast ? 'Finish Story (+30 XP)' : 'Next Scene'}
            icon={isLast ? 'sparkles' : 'arrow-forward'}
            onPress={() => {
              if (isLast) {
                addXp(30);
                triggerHaptic('success');
                router.push('/quiz');
              } else {
                goScene(sceneIndex + 1);
              }
            }}
            style={{ flex: 1 }}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 18, paddingVertical: 10 },
  missing: {
    flex: 1,
    backgroundColor: BRAND_COLORS.deepMaroon,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  missingText: { color: BRAND_COLORS.warmIvory, fontFamily: FONT_FAMILIES.sansBold, fontSize: 18 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  roundBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(229,199,125,0.4)',
    backgroundColor: 'rgba(29,8,16,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topCenter: { flex: 1, alignItems: 'center' },
  storyName: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 15, color: BRAND_COLORS.warmIvory },
  sceneCounter: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 11.5, color: BRAND_COLORS.mutedGold },
  progressRow: { flexDirection: 'row', gap: 6, marginTop: 12 },
  progSeg: { flex: 1, height: 4, borderRadius: 2 },
  content: { paddingVertical: 20, gap: 14, alignItems: 'center' },
  medallion: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 2,
    backgroundColor: 'rgba(29,8,16,0.42)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  medallionOm: { fontFamily: FONT_FAMILIES.sanskritBold, fontSize: 34 },
  sceneSanskrit: { fontFamily: FONT_FAMILIES.sanskritSemiBold, fontSize: 14 },
  sceneTitle: {
    fontFamily: FONT_FAMILIES.sansExtraBold,
    fontSize: 26,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  narration: {
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 16,
    lineHeight: 26,
    color: BRAND_COLORS.warmIvory,
    textAlign: 'center',
    paddingHorizontal: 6,
  },
  quoteCard: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    backgroundColor: 'rgba(29,8,16,0.45)',
    alignItems: 'center',
    gap: 6,
  },
  quoteSa: { fontFamily: FONT_FAMILIES.sanskritBold, fontSize: 18, color: BRAND_COLORS.warmIvory, textAlign: 'center' },
  quoteEn: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12.5, color: BRAND_COLORS.mutedGold, textAlign: 'center' },
  choiceBlock: { width: '100%', gap: 10 },
  choiceKicker: {
    fontFamily: FONT_FAMILIES.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.1,
    color: BRAND_COLORS.lightSaffron,
    textAlign: 'center',
  },
  choiceBtn: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,241,214,0.28)',
    backgroundColor: 'rgba(29,8,16,0.38)',
    gap: 6,
  },
  choiceLabel: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 14.5, color: BRAND_COLORS.warmIvory },
  choiceInsight: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 13, lineHeight: 19, color: BRAND_COLORS.lightSaffron },
  reflectBox: {
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    padding: 14,
    borderRadius: 14,
    backgroundColor: 'rgba(213,164,65,0.12)',
    alignItems: 'center',
  },
  reflectText: { flex: 1, fontFamily: FONT_FAMILIES.sansMedium, fontSize: 13, lineHeight: 19, color: BRAND_COLORS.warmIvory },
  cameoLabel: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 10.5, letterSpacing: 1, color: BRAND_COLORS.mutedGold },
  cameoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  cameoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(229,199,125,0.45)',
    backgroundColor: 'rgba(29,8,16,0.45)',
  },
  cameoGlyph: { fontSize: 16, color: BRAND_COLORS.templeGold },
  cameoName: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12.5, color: BRAND_COLORS.warmIvory },
  footer: { flexDirection: 'row', gap: 12, paddingTop: 10 },
});
